from rest_framework import serializers
from .models import BlogPost


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'category', 'excerpt', 'content', 'author',
                  'date', 'read_time', 'image', 'is_featured', 'is_downloadable', 'pdf_url',
                  'price', 'purchase_url']
