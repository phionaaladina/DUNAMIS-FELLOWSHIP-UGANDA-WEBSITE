from rest_framework import serializers
from .models import SermonSeries, Sermon


class SermonSerializer(serializers.ModelSerializer):
    series_title = serializers.SerializerMethodField()
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = Sermon
        fields = [
            'id', 'series', 'series_title', 'type', 'title', 'speaker',
            'date', 'image', 'media_url', 'media_file', 'file_url',
        ]

    def get_series_title(self, obj):
        return obj.series.title if obj.series else None

    def get_file_url(self, obj):
        if not obj.media_file:
            return None
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(obj.media_file.url)
        return obj.media_file.url


class SermonSeriesSerializer(serializers.ModelSerializer):
    sermons = SermonSerializer(many=True, read_only=True)

    class Meta:
        model = SermonSeries
        fields = ['id', 'title', 'description', 'order', 'sermons']
