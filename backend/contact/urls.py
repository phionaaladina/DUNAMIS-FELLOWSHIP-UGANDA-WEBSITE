from django.urls import path
from .views import ContactCreateView, AdminContactListView, AdminContactDetailView, AdminContactMarkReadView

urlpatterns = [
    path('', ContactCreateView.as_view(), name='contact-create'),
    path('admin/', AdminContactListView.as_view(), name='admin-contact-list'),
    path('admin/<int:pk>/', AdminContactDetailView.as_view(), name='admin-contact-detail'),
    path('admin/<int:pk>/read/', AdminContactMarkReadView.as_view(), name='admin-contact-read'),
]
