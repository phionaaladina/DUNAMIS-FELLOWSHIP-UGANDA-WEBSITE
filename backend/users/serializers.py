import secrets
import string

from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile, RolePermission, ActivityLog


def generate_temp_password(length=16):
    """A random temporary password, emailed directly to the account holder
    (on creation, resend, or self-service reset) rather than a reset link —
    they log in with it and change it afterward from Settings."""
    alphabet = string.ascii_letters + string.digits + '!@#$%^&*'
    return ''.join(secrets.choice(alphabet) for _ in range(length))


def _actor_role(context):
    request = context.get('request')
    user = getattr(request, 'user', None)
    return getattr(getattr(user, 'profile', None), 'role', None)


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['role']


class UserSerializer(serializers.ModelSerializer):
    role = serializers.CharField(source='profile.role', read_only=True)
    full_name = serializers.SerializerMethodField()
    avatar = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'full_name',
                  'is_active', 'role', 'date_joined', 'avatar']

    def get_full_name(self, obj):
        return obj.get_full_name() or obj.username

    def get_avatar(self, obj):
        profile = getattr(obj, 'profile', None)
        if not profile or not profile.avatar:
            return None
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(profile.avatar.url)
        return profile.avatar.url


class MeUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email']


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True, min_length=8)

    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        return data


class RolePermissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = RolePermission
        fields = ['id', 'role', 'module', 'can_view', 'can_add', 'can_edit', 'can_delete']
        read_only_fields = ['id', 'role', 'module']


class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = ['id', 'username', 'action', 'module', 'description', 'ip_address', 'user_agent', 'created_at']


class CreateUserSerializer(serializers.ModelSerializer):
    role = serializers.ChoiceField(choices=UserProfile.ROLES, default='admin', write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name', 'role']

    def validate_role(self, value):
        if value == 'superadmin' and _actor_role(self.context) != 'superadmin':
            raise serializers.ValidationError('Only a Super Admin can assign the Super Admin role.')
        return value

    def create(self, validated_data):
        role = validated_data.pop('role', 'admin')
        user = User(**validated_data)
        temp_password = generate_temp_password()
        user.set_password(temp_password)
        user.save()
        user.profile.role = role
        user.profile.save()
        # Transient, in-memory only — not a model field. Lets the view email
        # the temporary password without generating it a second time.
        user.temp_password = temp_password
        return user


class UpdateUserDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email']


class UpdateUserRoleSerializer(serializers.Serializer):
    role = serializers.ChoiceField(choices=UserProfile.ROLES)

    def validate_role(self, value):
        if value == 'superadmin' and _actor_role(self.context) != 'superadmin':
            raise serializers.ValidationError('Only a Super Admin can assign the Super Admin role.')
        return value


class PasswordResetRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate_email(self, value):
        # Always return without revealing whether the email exists
        return value.lower().strip()


