from django.urls import path
from .views import BlogPostListView, BlogPostDetailView, AdminBlogListCreateView, AdminBlogDetailView

urlpatterns = [
    path('', BlogPostListView.as_view(), name='blog-list'),
    path('<int:pk>/', BlogPostDetailView.as_view(), name='blog-detail'),
    path('admin/', AdminBlogListCreateView.as_view(), name='admin-blog-list'),
    path('admin/<int:pk>/', AdminBlogDetailView.as_view(), name='admin-blog-detail'),
]
