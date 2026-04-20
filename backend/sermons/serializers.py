from rest_framework import serializers
from .models import SermonSeries, Sermon


class SermonSerializer(serializers.ModelSerializer):
    series_title = serializers.CharField(source='series.title', read_only=True)

    class Meta:
        model = Sermon
        fields = ['id', 'series', 'series_title', 'type', 'title', 'speaker', 'date', 'image', 'media_url']


class SermonSeriesSerializer(serializers.ModelSerializer):
    sermons = SermonSerializer(many=True, read_only=True)

    class Meta:
        model = SermonSeries
        fields = ['id', 'title', 'description', 'order', 'sermons']
