from django.urls import path
from .views import EventListView, AdminEventListCreateView, AdminEventDetailView

urlpatterns = [
    path('', EventListView.as_view(), name='event-list'),
    path('admin/', AdminEventListCreateView.as_view(), name='admin-event-list'),
    path('admin/<int:pk>/', AdminEventDetailView.as_view(), name='admin-event-detail'),
]
