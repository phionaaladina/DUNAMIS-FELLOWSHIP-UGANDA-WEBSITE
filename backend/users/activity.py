from .models import ActivityLog


def log_activity(request, action, module, description):
    user = request.user if request.user.is_authenticated else None
    ActivityLog.objects.create(
        user=user,
        username=getattr(user, 'username', 'system'),
        action=action,
        module=module,
        description=description,
        ip_address=request.META.get('REMOTE_ADDR'),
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
