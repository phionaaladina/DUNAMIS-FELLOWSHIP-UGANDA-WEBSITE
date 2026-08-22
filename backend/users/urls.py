from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    LoginView, MeView,
    UserListView, UserCreateView, UserUpdateRoleView, UserDeleteView,
    DashboardStatsView,
    PasswordResetRequestView, PasswordResetConfirmView,
)

urlpatterns = [
    path('login/', LoginView.as_view(), name='login'),
    path('refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('me/', MeView.as_view(), name='me'),
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('users/', UserListView.as_view(), name='user-list'),
    path('users/create/', UserCreateView.as_view(), name='user-create'),
    path('users/<int:pk>/role/', UserUpdateRoleView.as_view(), name='user-role'),
    path('users/<int:pk>/delete/', UserDeleteView.as_view(), name='user-delete'),
    # Password reset
    path('password-reset/', PasswordResetRequestView.as_view(), name='password-reset-request'),
    path('password-reset/confirm/', PasswordResetConfirmView.as_view(), name='password-reset-confirm'),
]
