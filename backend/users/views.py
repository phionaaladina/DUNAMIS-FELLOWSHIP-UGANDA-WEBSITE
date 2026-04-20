from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.core.mail import send_mail
from django.conf import settings

from .models import UserProfile
from .serializers import UserSerializer, CreateUserSerializer, UpdateUserRoleSerializer
from .permissions import IsAdminOrAbove, IsSuperAdmin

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
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'full_name': user.get_full_name() or user.username,
                'role': role,
            }
        })


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


# -------------------------------------------------------------------
# User management (superadmin only)
# -------------------------------------------------------------------

class UserListView(generics.ListAPIView):
    queryset = User.objects.select_related('profile').all().order_by('id')
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin]


class UserCreateView(generics.CreateAPIView):
    serializer_class = CreateUserSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        role = getattr(getattr(user, 'profile', None), 'role', 'admin')
        try:
            # Notify admin
            send_mail(
                subject='[Dunamis] New Dashboard User Created',
                message=(
                    f'A new admin user account has been created.\n\n'
                    f'Username: {user.username}\n'
                    f'Name:     {user.get_full_name()}\n'
                    f'Email:    {user.email}\n'
                    f'Role:     {role}\n\n'
                    f'Manage users: https://admin.dunamisfellowshiparua-ug.org/dashboard/users'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.ADMIN_EMAIL],
                fail_silently=True,
            )
            # Notify the new user (if they have an email)
            if user.email:
                send_mail(
                    subject='Your Dunamis Fellowship Dashboard Account',
                    message=(
                        f'Hello {user.get_full_name() or user.username},\n\n'
                        f'An admin account has been created for you on the Dunamis Fellowship Arua dashboard.\n\n'
                        f'Username: {user.username}\n'
                        f'Role:     {role}\n\n'
                        f'Login at: https://admin.dunamisfellowshiparua-ug.org/dashboard/login\n\n'
                        f'Please change your password after your first login.\n\n'
                        f'God bless you!\n'
                        f'Dunamis Fellowship Arua'
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[user.email],
                    fail_silently=True,
                )
        except Exception:
            pass
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


class UserUpdateRoleView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin]

    def patch(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        serializer = UpdateUserRoleSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user.profile.role = serializer.validated_data['role']
        user.profile.save()
        return Response(UserSerializer(user).data)


class UserDeleteView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin]

    def delete(self, request, pk):
        if request.user.pk == int(pk):
            return Response({'error': 'Cannot delete yourself'}, status=400)
        try:
            User.objects.get(pk=pk).delete()
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        return Response(status=status.HTTP_204_NO_CONTENT)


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
