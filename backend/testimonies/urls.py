from django.urls import path
from .views import (
    TestimonyListView, TestimonyCreateView,
    AdminTestimonyListView, AdminTestimonyDetailView, AdminTestimonyApproveView,
)

urlpatterns = [
    path('', TestimonyListView.as_view(), name='testimony-list'),
    path('submit/', TestimonyCreateView.as_view(), name='testimony-create'),
    path('admin/', AdminTestimonyListView.as_view(), name='admin-testimony-list'),
    path('admin/<int:pk>/', AdminTestimonyDetailView.as_view(), name='admin-testimony-detail'),
    path('admin/<int:pk>/approve/', AdminTestimonyApproveView.as_view(), name='admin-testimony-approve'),
]
