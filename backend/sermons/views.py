import os
from django.http import FileResponse
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import SermonSeries, Sermon
from .serializers import SermonSeriesSerializer, SermonSerializer
from users.permissions import HasModulePermission
from users.activity import LogActivityMixin


def _with_request(view, serializer_class):
    """Pass request into serializer context so file_url builds absolute URLs."""
    return {'request': view.request}


# --- Public ---

class SermonSeriesListView(generics.ListAPIView):
    queryset = SermonSeries.objects.prefetch_related('sermons').all()
    serializer_class = SermonSeriesSerializer

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}


class SermonListView(generics.ListAPIView):
    serializer_class = SermonSerializer

    def get_queryset(self):
        qs = Sermon.objects.select_related('series').all()
        media_type = self.request.query_params.get('type')
        if media_type in ('video', 'audio'):
            qs = qs.filter(type=media_type)
        return qs

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}


class SermonDownloadView(APIView):
    def get(self, request, pk):
        try:
            sermon = Sermon.objects.get(pk=pk)
        except Sermon.DoesNotExist:
            return Response({'detail': 'Not found'}, status=status.HTTP_404_NOT_FOUND)

        if not sermon.media_file:
            return Response({'detail': 'No audio file available for download'}, status=status.HTTP_404_NOT_FOUND)

        file_path = sermon.media_file.path
        filename = os.path.basename(file_path)
        return FileResponse(open(file_path, 'rb'), as_attachment=True, filename=filename)


# --- Admin CRUD ---

class AdminSermonSeriesListCreateView(LogActivityMixin, generics.ListCreateAPIView):
    queryset = SermonSeries.objects.prefetch_related('sermons').all()
    serializer_class = SermonSeriesSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'sermons'

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}


class AdminSermonSeriesDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = SermonSeries.objects.all()
    serializer_class = SermonSeriesSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'sermons'

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}


class AdminSermonListCreateView(LogActivityMixin, generics.ListCreateAPIView):
    queryset = Sermon.objects.select_related('series').all()
    serializer_class = SermonSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'sermons'

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}


class AdminSermonDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Sermon.objects.all()
    serializer_class = SermonSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'sermons'

    def get_serializer_context(self):
        return {**super().get_serializer_context(), 'request': self.request}
