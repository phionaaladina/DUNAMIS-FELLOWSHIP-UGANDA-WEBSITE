from django.contrib import admin
from .models import BlogPost


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'author', 'date', 'is_featured', 'is_downloadable']
    list_filter = ['category', 'is_featured', 'is_downloadable']
    search_fields = ['title', 'author']

#admin