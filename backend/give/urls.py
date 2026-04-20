from django.urls import path
from .views import DonationCreateView, AdminDonationListView, AdminDonationDetailView

urlpatterns = [
    path('', DonationCreateView.as_view(), name='donation-create'),
    path('admin/', AdminDonationListView.as_view(), name='admin-donation-list'),
    path('admin/<int:pk>/', AdminDonationDetailView.as_view(), name='admin-donation-detail'),
]
