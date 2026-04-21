from rest_framework import serializers
from .models import GalleryCollection, GalleryPhoto


class GalleryPhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryPhoto
        fields = ['id', 'collection', 'image', 'caption', 'order']


class GalleryCollectionSerializer(serializers.ModelSerializer):
    photos = GalleryPhotoSerializer(many=True, read_only=True)

    class Meta:
        model = GalleryCollection
        fields = ['id', 'name', 'date', 'category', 'cover_image', 'order', 'photos']
