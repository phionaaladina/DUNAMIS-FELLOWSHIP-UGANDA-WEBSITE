from django.urls import path
from .views import (
    GalleryCollectionListView,
    AdminCollectionListCreateView, AdminCollectionDetailView,
    AdminPhotoListCreateView, AdminPhotoDetailView
)

urlpatterns = [
    path('', GalleryCollectionListView.as_view(), name='gallery-list'),
    
    # ADMIN
    path('admin/collections/', AdminCollectionListCreateView.as_view()),
    path('admin/collections/<int:pk>/', AdminCollectionDetailView.as_view()),
    path('admin/photos/', AdminPhotoListCreateView.as_view()),
    path('admin/photos/<int:pk>/', AdminPhotoDetailView.as_view()),
]
