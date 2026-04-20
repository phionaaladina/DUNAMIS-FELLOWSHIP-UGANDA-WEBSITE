from rest_framework import serializers
from .models import Testimony


class TestimonySerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimony
        fields = ['id', 'name', 'date', 'title', 'text', 'category', 'avatar', 'photo']
        read_only_fields = ['id']


class TestimonyAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimony
        fields = ['id', 'name', 'date', 'title', 'text', 'category', 'avatar', 'photo', 'is_approved', 'created_at']
        read_only_fields = ['id', 'created_at']
