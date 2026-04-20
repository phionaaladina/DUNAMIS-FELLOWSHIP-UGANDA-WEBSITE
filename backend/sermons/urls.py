from django.urls import path
from .views import (
    SermonSeriesListView, SermonListView,
    AdminSermonSeriesListCreateView, AdminSermonSeriesDetailView,
    AdminSermonListCreateView, AdminSermonDetailView,
)

urlpatterns = [
    # Public
    path('series/', SermonSeriesListView.as_view(), name='sermon-series-list'),
    path('', SermonListView.as_view(), name='sermon-list'),
    # Admin CRUD
    path('admin/series/', AdminSermonSeriesListCreateView.as_view(), name='admin-sermon-series'),
    path('admin/series/<int:pk>/', AdminSermonSeriesDetailView.as_view(), name='admin-sermon-series-detail'),
    path('admin/sermons/', AdminSermonListCreateView.as_view(), name='admin-sermon-list'),
    path('admin/sermons/<int:pk>/', AdminSermonDetailView.as_view(), name='admin-sermon-detail'),
]
