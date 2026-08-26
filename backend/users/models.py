from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver


class UserProfile(models.Model):
    ROLES = [
        ('superadmin', 'Super Admin'),
        ('admin', 'Admin'),
        ('editor', 'Editor'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=ROLES, default='admin')
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} ({self.role})"


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        role = 'superadmin' if instance.is_superuser else 'admin'
        UserProfile.objects.get_or_create(user=instance, defaults={'role': role})


MODULES = [
    ('sermons', 'Sermons'),
    ('gallery', 'Gallery'),
    ('events', 'Events'),
    ('blog', 'Blog'),
    ('testimonies', 'Testimonies'),
    ('messages', 'Messages'),
    ('donations', 'Partnerships/Donations'),
    ('subscribers', 'Subscribers'),
    ('users', 'Users'),
    ('logs', 'Activity Logs'),
]


class RolePermission(models.Model):
    """Per-role CRUD permissions for a dashboard module.

    Superadmin is intentionally never stored here — it always has full
    access (enforced in users.permissions.HasModulePermission) so the
    matrix can never lock out the superadmin account.
    """
    ROLES = [c for c in UserProfile.ROLES if c[0] != 'superadmin']

    role = models.CharField(max_length=20, choices=ROLES)
    module = models.CharField(max_length=20, choices=MODULES)
    can_view = models.BooleanField(default=True)
    can_add = models.BooleanField(default=False)
    can_edit = models.BooleanField(default=False)
    can_delete = models.BooleanField(default=False)

    class Meta:
        unique_together = ('role', 'module')
        ordering = ['module', 'role']

    def __str__(self):
        return f"{self.role} / {self.module}"


class ActivityLog(models.Model):
    ACTIONS = [
        ('create', 'Create'),
        ('update', 'Update'),
        ('delete', 'Delete'),
        ('login', 'Login'),
        ('failed_login', 'Failed Login'),
    ]

    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='activity_logs')
    username = models.CharField(max_length=150)
    action = models.CharField(max_length=20, choices=ACTIONS)
    module = models.CharField(max_length=20)
    description = models.CharField(max_length=300)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.username} {self.action} {self.module}"
