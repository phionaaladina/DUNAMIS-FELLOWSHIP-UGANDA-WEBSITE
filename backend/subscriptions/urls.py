from django.urls import path
from .views import SubscribeView, AdminSubscriberListView, AdminSubscriberDeleteView

urlpatterns = [
    path('', SubscribeView.as_view(), name='subscribe'),
    path('admin/', AdminSubscriberListView.as_view(), name='admin-subscriber-list'),
    path('admin/<int:pk>/', AdminSubscriberDeleteView.as_view(), name='admin-subscriber-delete'),
]
