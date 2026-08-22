from rest_framework.permissions import BasePermission


def get_role(user):
    if not user or not user.is_authenticated:
        return None
    try:
        return user.profile.role
    except Exception:
        return 'admin' if user.is_staff else None


class IsAdminOrAbove(BasePermission):
    """Admin and superadmin can access."""
    def has_permission(self, request, view):
        return get_role(request.user) in ('admin', 'superadmin')


class IsSuperAdmin(BasePermission):
    """Only superadmin can access."""
    def has_permission(self, request, view):
        return get_role(request.user) == 'superadmin'


ACTION_MAP = {
    'GET': 'can_view', 'HEAD': 'can_view', 'OPTIONS': 'can_view',
    'POST': 'can_add', 'PUT': 'can_edit', 'PATCH': 'can_edit', 'DELETE': 'can_delete',
}


class HasModulePermission(BasePermission):
    """Checks the per-role RolePermission matrix for view.activity_module.

    Superadmin always passes. Admin/editor are checked against the stored
    matrix; missing rows deny access rather than silently allowing it.
    """
    def has_permission(self, request, view):
        role = get_role(request.user)
        if role is None:
            return False
        if role == 'superadmin':
            return True
        module = getattr(view, 'activity_module', None)
        field = ACTION_MAP.get(request.method)
        if not module or not field:
            return False
        from .models import RolePermission
        return RolePermission.objects.filter(role=role, module=module, **{field: True}).exists()
