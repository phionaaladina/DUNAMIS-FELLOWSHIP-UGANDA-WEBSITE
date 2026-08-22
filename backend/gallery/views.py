from rest_framework import generics, permissions
from .models import GalleryCollection, GalleryPhoto
from .serializers import GalleryCollectionSerializer, GalleryPhotoSerializer
from users.permissions import HasModulePermission
from users.activity import LogActivityMixin


class GalleryCollectionListView(generics.ListAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer


# ADMIN VIEWS
class AdminCollectionListCreateView(LogActivityMixin, generics.ListCreateAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer
    permission_classes = [permissions.IsAuthenticated, HasModulePermission]
    activity_module = 'gallery'


class AdminCollectionDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer
    permission_classes = [permissions.IsAuthenticated, HasModulePermission]
    activity_module = 'gallery'


class AdminPhotoListCreateView(LogActivityMixin, generics.ListCreateAPIView):
    queryset = GalleryPhoto.objects.all()
    serializer_class = GalleryPhotoSerializer
    permission_classes = [permissions.IsAuthenticated, HasModulePermission]
    activity_module = 'gallery'


class AdminPhotoDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = GalleryPhoto.objects.all()
    serializer_class = GalleryPhotoSerializer
    permission_classes = [permissions.IsAuthenticated, HasModulePermission]
    activity_module = 'gallery'
