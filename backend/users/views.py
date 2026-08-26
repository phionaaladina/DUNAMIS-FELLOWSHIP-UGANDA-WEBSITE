from urllib.parse import quote

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.core.mail import send_mail
from django.conf import settings

from .models import UserProfile, RolePermission, ActivityLog
from .serializers import (
    UserSerializer, CreateUserSerializer, UpdateUserRoleSerializer,
    UpdateUserDetailsSerializer,
    PasswordResetRequestSerializer, PasswordResetConfirmSerializer,
    MeUpdateSerializer, ChangePasswordSerializer,
    RolePermissionSerializer, ActivityLogSerializer,
)
from .permissions import IsAdminOrAbove, IsSuperAdmin, HasModulePermission, get_role, user_has_module_permission
from .activity import log_activity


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


def _send_account_email(user, role, subject, intro):
    token = PasswordResetTokenGenerator().make_token(user)
    frontend_url = getattr(settings, 'FRONTEND_URL', 'https://admin.dunamisfa.org')
    set_password_url = f'{frontend_url}/dashboard/login?email={quote(user.email)}&token={quote(token)}'
    send_mail(
        subject=subject,
        message=(
            f'Hello {user.get_full_name() or user.username},\n\n'
            f'{intro}\n\n'
            f'Username: {user.username}\n'
            f'Role:     {role}\n\n'
            f'Set your password and log in here (link valid for 3 days):\n'
            f'{set_password_url}\n\n'
            f'Or go to {frontend_url}/dashboard/login , click "Forgot Password?", '
            f'enter your email, and use this token:\n{token}\n\n'
            f'God bless you!\n'
            f'Dunamis Fellowship Arua'
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=True,
    )

# -------------------------------------------------------------------
# Auth
# -------------------------------------------------------------------

class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username', '').strip()
        password = request.data.get('password', '')
        user = authenticate(username=username, password=password)
        if not user:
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
                fail_silently=True,
            )
            if user.email:
                _send_account_email(
                    user, role,
                    subject='Your Dunamis Fellowship Dashboard Account',
                    intro='An account has been created for you on the Dunamis Fellowship Arua dashboard.',
                )
        except Exception:
            pass
        log_activity(request, 'create', 'users', f'Created user {user.username} (role: {role})')
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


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

        role = getattr(getattr(user, 'profile', None), 'role', 'admin')
        _send_account_email(
            user, role,
            subject='[Dunamis] Your Dashboard Login Details',
            intro='Here are your Dunamis Fellowship Arua dashboard login details.',
        )
        log_activity(request, 'update', 'users', f'Resent login credentials to {user.username}')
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

    Sends a password-reset email if the address matches a registered user.
    Always returns 200 to avoid leaking which emails are registered.
    """

    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']

        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            # Return success regardless so we don't reveal registered emails
            return Response({'detail': 'If that email is registered, a reset link has been sent.'})

        token_generator = PasswordResetTokenGenerator()
        token = token_generator.make_token(user)

        frontend_url = getattr(settings, 'FRONTEND_URL', 'https://admin.dunamisfa.org')
        reset_url = f'{frontend_url}/dashboard/login'

        # Always log the token so it's visible in the server console during dev
        import logging
        logger = logging.getLogger(__name__)
        logger.warning(f'[PASSWORD RESET] User: {user.username} | Email: {user.email} | Token: {token}')

        send_mail(
            subject='[Dunamis] Password Reset Request',
            message=(
                f'Hello {user.get_full_name() or user.username},\n\n'
                f'We received a request to reset your Dunamis Fellowship dashboard password.\n\n'
                f'Your reset token (valid for 24 hours):\n\n'
                f'{token}\n\n'
                f'Go to the login page and click "Forgot Password?", then enter your email '
                f'and paste the token above:\n'
                f'{reset_url}\n\n'
                f'If you did not request this, you can safely ignore this email.\n\n'
                f'God bless you!\n'
                f'Dunamis Fellowship Arua'
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False,
        )

        return Response({'detail': 'If that email is registered, a reset link has been sent.'})


class PasswordResetConfirmView(APIView):
    """
    POST /api/auth/password-reset/confirm/
    Body: { "email": "...", "token": "...", "new_password": "...", "confirm_password": "..." }
    """

    def post(self, request):
        import logging
        logger = logging.getLogger(__name__)

        email = request.data.get('email', '').strip().lower()
        token = request.data.get('token', '').strip()
        new_password = request.data.get('new_password', '')

        logger.warning(f'[RESET CONFIRM] email={email!r} token={token!r} pw_len={len(new_password)}')

        # --- basic validation ---
        if not email or not token or not new_password:
            return Response({'detail': 'email, token and new_password are all required.'}, status=400)

        if len(new_password) < 8:
            return Response({'detail': 'Password must be at least 8 characters.'}, status=400)

        # --- look up user ---
        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            logger.warning(f'[RESET CONFIRM] No user found for email={email!r}')
            return Response({'detail': 'Invalid email or token.'}, status=400)

        logger.warning(f'[RESET CONFIRM] Found user: {user.username} (id={user.id})')

        # --- validate token ---
        token_generator = PasswordResetTokenGenerator()
        valid = token_generator.check_token(user, token)
        logger.warning(f'[RESET CONFIRM] Token valid: {valid}')

        if not valid:
            return Response({'detail': 'Reset token is invalid or has expired. Please request a new one.'}, status=400)

        # --- save new password ---
        user.set_password(new_password)
        user.save()
        logger.warning(f'[RESET CONFIRM] Password updated for user: {user.username}')

        return Response({'detail': 'Password has been reset successfully. You can now log in.'})
