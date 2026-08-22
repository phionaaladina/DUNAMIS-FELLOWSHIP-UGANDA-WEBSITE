from rest_framework import serializers
from .models import BlogPost


class BlogPostSerializer(serializers.ModelSerializer):
    image_file_url = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'category', 'excerpt', 'content', 'author',
                  'date', 'read_time', 'image', 'image_file', 'image_file_url',
                  'is_featured', 'is_downloadable', 'pdf_url',
                  'price', 'purchase_url']

    def get_image_file_url(self, obj):
        if not obj.image_file:
            return None
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(obj.image_file.url)
        return obj.image_file.url
