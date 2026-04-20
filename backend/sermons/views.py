from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import SermonSeries, Sermon
from .serializers import SermonSeriesSerializer, SermonSerializer
from users.permissions import IsAdminOrAbove


# --- Public ---

class SermonSeriesListView(generics.ListAPIView):
    queryset = SermonSeries.objects.prefetch_related('sermons').all()
    serializer_class = SermonSeriesSerializer


class SermonListView(generics.ListAPIView):
    serializer_class = SermonSerializer

    def get_queryset(self):
        qs = Sermon.objects.select_related('series').all()
        media_type = self.request.query_params.get('type')
        if media_type in ('video', 'audio'):
            qs = qs.filter(type=media_type)
        return qs


# --- Admin CRUD ---

class AdminSermonSeriesListCreateView(generics.ListCreateAPIView):
    queryset = SermonSeries.objects.prefetch_related('sermons').all()
    serializer_class = SermonSeriesSerializer
    permission_classes = [IsAuthenticated, IsAdminOrAbove]


class AdminSermonSeriesDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = SermonSeries.objects.all()
    serializer_class = SermonSeriesSerializer
    permission_classes = [IsAuthenticated, IsAdminOrAbove]


class AdminSermonListCreateView(generics.ListCreateAPIView):
    queryset = Sermon.objects.select_related('series').all()
    serializer_class = SermonSerializer
    permission_classes = [IsAuthenticated, IsAdminOrAbove]


class AdminSermonDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Sermon.objects.all()
    serializer_class = SermonSerializer
    permission_classes = [IsAuthenticated, IsAdminOrAbove]
