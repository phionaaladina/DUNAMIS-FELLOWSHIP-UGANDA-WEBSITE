from .models import ActivityLog


def log_activity(request, action, module, description, actor_username=None):
    """actor_username overrides the recorded name — needed for events where
    request.user isn't authenticated but we still know who it's about, e.g.
    a failed login attempt (bad credentials, so no session) or a self-service
    password reset (public endpoint, no auth required)."""
    user = request.user if request.user.is_authenticated else None
    username = actor_username or getattr(user, 'username', 'system')
    ActivityLog.objects.create(
        user=user,
        username=username,
        action=action,
        module=module,
        description=description,
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')[:255],
    )


class LogActivityMixin:
    """Mix into DRF generic views to record create/update/delete activity.

    Set `activity_module` on the view (matches users.models.MODULES).
    """
    activity_module = None

    def perform_create(self, serializer):
        instance = serializer.save()
        log_activity(self.request, 'create', self.activity_module, f'Created {instance}')

    def perform_update(self, serializer):
        instance = serializer.save()
        log_activity(self.request, 'update', self.activity_module, f'Updated {instance}')

    def perform_destroy(self, instance):
        log_activity(self.request, 'delete', self.activity_module, f'Deleted {instance}')
        instance.delete()
