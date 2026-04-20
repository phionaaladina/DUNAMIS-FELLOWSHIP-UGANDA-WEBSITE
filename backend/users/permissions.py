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
