from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Testimony
from .serializers import TestimonySerializer, TestimonyAdminSerializer
from users.permissions import IsAdminOrAbove, HasModulePermission
from users.activity import LogActivityMixin, log_activity


class TestimonyListView(generics.ListAPIView):
    queryset = Testimony.objects.filter(is_approved=True)
    serializer_class = TestimonySerializer


class TestimonyCreateView(generics.CreateAPIView):
    serializer_class = TestimonySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(is_approved=False)
        return Response(
            {'message': 'Thank you! Your testimony has been submitted for review.'},
            status=status.HTTP_201_CREATED,
        )


class AdminTestimonyListView(generics.ListAPIView):
    """Admin sees all testimonies (approved + pending)."""
    queryset = Testimony.objects.all()
    serializer_class = TestimonyAdminSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'testimonies'

    def get_queryset(self):
        qs = Testimony.objects.all()
        approved = self.request.query_params.get('approved')
        if approved == 'true':
            qs = qs.filter(is_approved=True)
        elif approved == 'false':
            qs = qs.filter(is_approved=False)
        return qs


class AdminTestimonyDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Testimony.objects.all()
    serializer_class = TestimonyAdminSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'testimonies'


class AdminTestimonyApproveView(APIView):
    permission_classes = [IsAuthenticated, IsAdminOrAbove]

    def patch(self, request, pk):
        try:
            t = Testimony.objects.get(pk=pk)
        except Testimony.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
        t.is_approved = not t.is_approved
        t.save()
        log_activity(request, 'update', 'testimonies', f'{"Approved" if t.is_approved else "Unapproved"} testimony from {t}')
        return Response(TestimonyAdminSerializer(t).data)
