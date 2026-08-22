from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import BlogPost
from .serializers import BlogPostSerializer
from users.permissions import HasModulePermission
from users.activity import LogActivityMixin


class BlogPostListView(generics.ListAPIView):
    serializer_class = BlogPostSerializer

    def get_queryset(self):
        qs = BlogPost.objects.all()
        category = self.request.query_params.get('category')
        if category and category != 'All':
            qs = qs.filter(category=category)
        return qs


class BlogPostDetailView(generics.RetrieveAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer


class AdminBlogListCreateView(LogActivityMixin, generics.ListCreateAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'blog'


class AdminBlogDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'blog'
