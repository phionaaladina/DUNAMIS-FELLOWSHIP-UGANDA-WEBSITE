from django.urls import path
from .views import GalleryCollectionListView

urlpatterns = [
    path('', GalleryCollectionListView.as_view(), name='gallery-list'),
]
