from rest_framework import generics
from .models import GalleryCollection
from .serializers import GalleryCollectionSerializer


class GalleryCollectionListView(generics.ListAPIView):
    queryset = GalleryCollection.objects.prefetch_related('photos').all()
    serializer_class = GalleryCollectionSerializer
