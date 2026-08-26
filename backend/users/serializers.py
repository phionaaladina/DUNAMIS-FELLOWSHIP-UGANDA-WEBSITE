import secrets
import string

from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from .models import UserProfile, RolePermission, ActivityLog


def generate_temp_password(length=16):
    """A random password for a newly-created account. Never surfaced to
    anyone — the account holder always sets their own via the emailed
    password-reset link, so this only needs to satisfy Django's requirement
    that the account have *a* usable password."""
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
        fields = ['id', 'username', 'action', 'module', 'description', 'ip_address', 'created_at']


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
        user.set_password(generate_temp_password())
        user.save()
        user.profile.role = role
        user.profile.save()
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


class PasswordResetConfirmSerializer(serializers.Serializer):
    email = serializers.EmailField()
    token = serializers.CharField()
    new_password = serializers.CharField(min_length=8, write_only=True)
    confirm_password = serializers.CharField(min_length=8, write_only=True)

    def validate_email(self, value):
        return value.lower().strip()

    def validate_token(self, value):
        # Strip any accidental whitespace from copy-pasting
        return value.strip()

    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})

        # Look up user by email
        try:
            user = User.objects.get(email__iexact=data['email'])
        except User.DoesNotExist:
            raise serializers.ValidationError({'email': 'Invalid email or token.'})

        # Validate token
        token_generator = PasswordResetTokenGenerator()
        if not token_generator.check_token(user, data['token']):
            raise serializers.ValidationError({'token': 'Reset token is invalid or has expired.'})

        data['user'] = user
        return data
