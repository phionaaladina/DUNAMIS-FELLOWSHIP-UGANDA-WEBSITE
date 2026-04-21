from rest_framework import generics, permissions
from .models import GalleryCollection, GalleryPhoto
from .serializers import GalleryCollectionSerializer, GalleryPhotoSerializer
from users.permissions import IsAdminOrAbove


class GalleryCollectionListView(generics.ListAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer


# ADMIN VIEWS
class AdminCollectionListCreateView(generics.ListCreateAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrAbove]


class AdminCollectionDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrAbove]


class AdminPhotoListCreateView(generics.ListCreateAPIView):
    queryset = GalleryPhoto.objects.all()
    serializer_class = GalleryPhotoSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrAbove]


class AdminPhotoDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = GalleryPhoto.objects.all()
    serializer_class = GalleryPhotoSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrAbove]
