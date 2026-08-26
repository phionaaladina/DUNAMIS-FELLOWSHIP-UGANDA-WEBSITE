from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    LoginView, MeView, MeChangePasswordView,
    UserListView, UserCreateView, UserUpdateDetailsView, UserUpdateRoleView,
    UserToggleActiveView, UserResendCredentialsView, UserDeleteView,
    DashboardStatsView,
    PasswordResetRequestView, PasswordResetConfirmView,
    RolePermissionListView, RolePermissionUpdateView,
    ActivityLogListView,
)

urlpatterns = [
    path('login/', LoginView.as_view(), name='login'),
    path('refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('me/', MeView.as_view(), name='me'),
    path('me/change-password/', MeChangePasswordView.as_view(), name='me-change-password'),
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('users/', UserListView.as_view(), name='user-list'),
    path('users/create/', UserCreateView.as_view(), name='user-create'),
    path('users/<int:pk>/', UserUpdateDetailsView.as_view(), name='user-update-details'),
    path('users/<int:pk>/role/', UserUpdateRoleView.as_view(), name='user-role'),
    path('users/<int:pk>/active/', UserToggleActiveView.as_view(), name='user-toggle-active'),
    path('users/<int:pk>/resend-credentials/', UserResendCredentialsView.as_view(), name='user-resend-credentials'),
    path('users/<int:pk>/delete/', UserDeleteView.as_view(), name='user-delete'),
    # Role permission matrix
    path('role-permissions/', RolePermissionListView.as_view(), name='role-permission-list'),
    path('role-permissions/<int:pk>/', RolePermissionUpdateView.as_view(), name='role-permission-update'),
    # Activity log
    path('activity-logs/', ActivityLogListView.as_view(), name='activity-log-list'),
    # Password reset
    path('password-reset/', PasswordResetRequestView.as_view(), name='password-reset-request'),
    path('password-reset/confirm/', PasswordResetConfirmView.as_view(), name='password-reset-confirm'),
]
