import logging

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.core.mail import send_mail, EmailMultiAlternatives
from django.conf import settings

from .models import UserProfile, RolePermission, ActivityLog
from .serializers import (
    UserSerializer, CreateUserSerializer, UpdateUserRoleSerializer,
    UpdateUserDetailsSerializer, generate_temp_password,
    PasswordResetRequestSerializer,
    MeUpdateSerializer, ChangePasswordSerializer,
    RolePermissionSerializer, ActivityLogSerializer,
)
from .permissions import IsAdminOrAbove, IsSuperAdmin, HasModulePermission, get_role, user_has_module_permission
from .activity import log_activity
from .emails import render_account_email_html

logger = logging.getLogger(__name__)


def _user_flags(user):
    """Extra UI-facing flags merged into user payloads sent to the frontend."""
    return {
        'can_manage_users': user_has_module_permission(user, 'users', 'can_view'),
        'can_view_logs': user_has_module_permission(user, 'logs', 'can_view'),
    }


def _is_target_protected(request, target_user):
    """A non-superadmin actor (delegated 'users' module access) can never
    modify, deactivate, or delete an actual Super Admin account — closes off
    both privilege escalation and a rogue admin locking out the real owner."""
    target_role = getattr(getattr(target_user, 'profile', None), 'role', None)
    return target_role == 'superadmin' and get_role(request.user) != 'superadmin'


def _send_password_email(user, subject, intro, temp_password, role=None):
    """Returns True on success. Never raises — but never swallows the error
    silently either: a failure is logged AND written to the Activity Log so
    it's visible in the dashboard without needing server/SSH access."""
    if role is None:
        role = getattr(getattr(user, 'profile', None), 'role', 'admin')
    frontend_url = getattr(settings, 'FRONTEND_URL', 'https://dunamisfa.org')
    login_url = f'{frontend_url}/dashboard/login'
    display_name = user.get_full_name() or user.username

    footer_note_text = (
        'Please change your password after logging in (Settings -> Change Password). '
        'If you ever forget it, use "Forgot Password" on the login page to reset it yourself.'
    )
    text_body = (
        f'Hello {display_name},\n\n'
        f'{intro}\n\n'
        f'Username:            {user.username}\n'
        f'Temporary Password:  {temp_password}\n'
        f'Role:                {role}\n\n'
        f'Log in here: {login_url}\n\n'
        f'{footer_note_text}\n\n'
        f'God bless you!\n'
        f'Dunamis Fellowship Arua Uganda'
    )
    html_body = render_account_email_html(
        display_name=display_name,
        intro=intro,
        rows=[('Username', user.username), ('Temporary Password', temp_password), ('Role', role.capitalize())],
        cta_label='Log In to Dashboard',
        cta_url=login_url,
        logo_src=f'{frontend_url}/logo1r.png',
        footer_note=(
            'Please change your password after logging in (Settings &rarr; Change Password). '
            'If you ever forget it, use &ldquo;Forgot Password&rdquo; on the login page to reset it yourself.'
        ),
    )

    try:
        msg = EmailMultiAlternatives(subject, text_body, settings.DEFAULT_FROM_EMAIL, [user.email])
        msg.attach_alternative(html_body, 'text/html')
        msg.send(fail_silently=False)
        return True
    except Exception as e:
        logger.error(f'Failed to email {user.username} <{user.email}>: {e}')
        ActivityLog.objects.create(
            user=None, username='system', action='update', module='users',
            description=f'⚠ Email to {user.username} <{user.email}> FAILED: {e}',
        )
        return False

# -------------------------------------------------------------------
# Auth
# -------------------------------------------------------------------

class LoginView(APIView):
    def post(self, request):
        identifier = request.data.get('username', '').strip()
        password = request.data.get('password', '')

        # The login form accepts username OR email; Django's auth backend
        # only matches the username field, so resolve an email to its
        # username first.
        username = identifier
        if '@' in identifier:
            try:
                username = User.objects.get(email__iexact=identifier).username
            except User.DoesNotExist:
                pass

        user = authenticate(username=username, password=password)
        if not user:
            log_activity(
                request, 'failed_login', 'auth',
                f'Failed login attempt for "{identifier}"',
                actor_username=identifier or 'unknown',
            )
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        try:
            role = user.profile.role
        except Exception:
            role = 'superadmin' if user.is_superuser else 'admin'
        refresh = RefreshToken.for_user(user)
        log_activity(request, 'login', 'auth', f'{user.username} logged in')
        avatar = None
        profile = getattr(user, 'profile', None)
        if profile and profile.avatar:
            avatar = request.build_absolute_uri(profile.avatar.url)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'full_name': user.get_full_name() or user.username,
                'role': role,
                'avatar': avatar,
                **_user_flags(user),
            }
        })


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = UserSerializer(request.user, context={'request': request}).data
        data.update(_user_flags(request.user))
        return Response(data)

    def patch(self, request):
        serializer = MeUpdateSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        avatar = request.FILES.get('avatar')
        if avatar:
            request.user.profile.avatar = avatar
            request.user.profile.save()

        log_activity(request, 'update', 'auth', f'{request.user.username} updated their profile')
        data = UserSerializer(request.user, context={'request': request}).data
        data.update(_user_flags(request.user))
        return Response(data)

    # The Settings page submits the avatar/profile form as a PUT (via
    # apiAuthPutFile) — treat it the same as a partial PATCH rather than
    # requiring every field to be resent.
    put = patch


class MeChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if not request.user.check_password(serializer.validated_data['current_password']):
            return Response({'detail': 'Current password is incorrect.'}, status=400)
        request.user.set_password(serializer.validated_data['new_password'])
        request.user.save()
        log_activity(request, 'update', 'auth', f'{request.user.username} changed their password')
        return Response({'detail': 'Password updated successfully.'})


# -------------------------------------------------------------------
# User management (gated by the 'users' entry in the RolePermission
# matrix — superadmin always has full access; admin/editor only get what's
# checked for them on the Permissions page)
# -------------------------------------------------------------------

class UserListView(generics.ListAPIView):
    queryset = User.objects.select_related('profile').all().order_by('id')
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'


class UserCreateView(generics.CreateAPIView):
    serializer_class = CreateUserSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        role = getattr(getattr(user, 'profile', None), 'role', 'admin')

        try:
            send_mail(
                subject='[Dunamis] New Dashboard User Created',
                message=(
                    f'A new dashboard user account has been created.\n\n'
                    f'Username: {user.username}\n'
                    f'Name:     {user.get_full_name()}\n'
                    f'Email:    {user.email}\n'
                    f'Role:     {role}\n\n'
                    f'Manage users: {getattr(settings, "FRONTEND_URL", "")}/dashboard/users'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.ADMIN_EMAIL],
                fail_silently=False,
            )
        except Exception as e:
            logger.error(f'Failed to send admin notification email: {e}')

        email_sent = False
        if user.email:
            email_sent = _send_password_email(
                user,
                subject='Your Dunamis Fellowship Dashboard Account',
                intro='An account has been created for you on the Dunamis Fellowship Arua Uganda dashboard.',
                temp_password=user.temp_password,
                role=role,
            )

        log_activity(request, 'create', 'users', f'Created user {user.username} (role: {role})')
        data = UserSerializer(user).data
        data['email_sent'] = email_sent
        return Response(data, status=status.HTTP_201_CREATED)


class UserUpdateDetailsView(APIView):
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def patch(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        if _is_target_protected(request, user):
            return Response({'error': 'Only a Super Admin can modify this account.'}, status=403)
        serializer = UpdateUserDetailsSerializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        log_activity(request, 'update', 'users', f'Updated details for {user.username}')
        return Response(UserSerializer(user).data)


class UserUpdateRoleView(APIView):
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def patch(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        if _is_target_protected(request, user):
            return Response({'error': 'Only a Super Admin can modify this account.'}, status=403)
        serializer = UpdateUserRoleSerializer(data=request.data, context={'request': request})
        serializer.is_valid(raise_exception=True)
        user.profile.role = serializer.validated_data['role']
        user.profile.save()
        log_activity(request, 'update', 'users', f'Changed {user.username} role to {user.profile.role}')
        return Response(UserSerializer(user).data)


class UserToggleActiveView(APIView):
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def patch(self, request, pk):
        if request.user.pk == int(pk):
            return Response({'error': 'Cannot deactivate your own account'}, status=400)
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        if _is_target_protected(request, user):
            return Response({'error': 'Only a Super Admin can modify this account.'}, status=403)
        is_active = request.data.get('is_active')
        if is_active is None:
            return Response({'error': 'is_active is required'}, status=400)
        user.is_active = bool(is_active)
        user.save()
        verb = 'Activated' if user.is_active else 'Deactivated'
        log_activity(request, 'update', 'users', f'{verb} {user.username}')
        return Response(UserSerializer(user).data)


class UserResendCredentialsView(APIView):
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def patch(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        if _is_target_protected(request, user):
            return Response({'error': 'Only a Super Admin can modify this account.'}, status=403)
        if not user.email:
            return Response({'error': 'This user has no email on file.'}, status=400)

        temp_password = generate_temp_password()
        user.set_password(temp_password)
        user.save()
        email_sent = _send_password_email(
            user,
            subject='[Dunamis] Your Dashboard Login Details',
            intro='Your Dunamis Fellowship Arua Uganda dashboard password has been reset. Here are your new login details.',
            temp_password=temp_password,
        )
        log_activity(request, 'update', 'users', f'Resent login credentials to {user.username}')
        if not email_sent:
            return Response({'detail': 'Password was reset, but the email failed to send. Check the Activity Log.'}, status=502)
        return Response({'detail': 'Login email sent.'})


class UserDeleteView(APIView):
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'users'

    def delete(self, request, pk):
        if request.user.pk == int(pk):
            return Response({'error': 'Cannot delete yourself'}, status=400)
        try:
            deleted_user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        if _is_target_protected(request, deleted_user):
            return Response({'error': 'Only a Super Admin can delete this account.'}, status=403)
        username = deleted_user.username
        deleted_user.delete()
        log_activity(request, 'delete', 'users', f'Deleted user {username}')
        return Response(status=status.HTTP_204_NO_CONTENT)


# -------------------------------------------------------------------
# Role permission matrix (superadmin only)
# -------------------------------------------------------------------

class RolePermissionListView(generics.ListAPIView):
    queryset = RolePermission.objects.all()
    serializer_class = RolePermissionSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin]


class RolePermissionUpdateView(generics.UpdateAPIView):
    queryset = RolePermission.objects.all()
    serializer_class = RolePermissionSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin]

    def perform_update(self, serializer):
        instance = serializer.save()
        log_activity(
            self.request, 'update', 'users',
            f'Updated {instance.role} permissions for {instance.module}',
        )


# -------------------------------------------------------------------
# Activity log
# -------------------------------------------------------------------

class ActivityLogListView(generics.ListAPIView):
    serializer_class = ActivityLogSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'logs'

    def get_queryset(self):
        return ActivityLog.objects.all()[:200]


# -------------------------------------------------------------------
# Dashboard stats
# -------------------------------------------------------------------

class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated, IsAdminOrAbove]

    def get(self, request):
        from sermons.models import Sermon, SermonSeries
        from events.models import Event
        from blog.models import BlogPost
        from testimonies.models import Testimony
        from contact.models import ContactMessage
        from give.models import DonationRecord
        from subscriptions.models import Subscriber

        return Response({
            'sermons': Sermon.objects.count(),
            'sermon_series': SermonSeries.objects.count(),
            'events': Event.objects.filter(is_active=True).count(),
            'blog_posts': BlogPost.objects.count(),
            'testimonies_pending': Testimony.objects.filter(is_approved=False).count(),
            'testimonies_approved': Testimony.objects.filter(is_approved=True).count(),
            'messages_unread': ContactMessage.objects.filter(is_read=False).count(),
            'messages_total': ContactMessage.objects.count(),
            'donations': DonationRecord.objects.count(),
            'subscribers': Subscriber.objects.filter(is_active=True).count(),
        })


# -------------------------------------------------------------------
# Password reset
# -------------------------------------------------------------------

class PasswordResetRequestView(APIView):
    """
    POST /api/auth/password-reset/
    Body: { "email": "user@example.com" }

    Immediately generates a new temporary password and emails it if the
    address matches a registered user — no token/confirm step. Always
    returns 200 to avoid leaking which emails are registered.
    """

    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']

        generic_response = {'detail': 'If that email is registered, a new password has been sent.'}

        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            return Response(generic_response)

        temp_password = generate_temp_password()
        user.set_password(temp_password)
        user.save()

        _send_password_email(
            user,
            subject='[Dunamis] Your New Dashboard Password',
            intro='We received a request to reset your Dunamis Fellowship Arua Uganda dashboard password. It has been reset.',
            temp_password=temp_password,
        )
        log_activity(
            request, 'update', 'users',
            f'Password reset via "Forgot Password" for {user.username}',
            actor_username=user.username,
        )

        return Response(generic_response)
