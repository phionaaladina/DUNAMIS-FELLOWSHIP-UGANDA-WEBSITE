from rest_framework import serializers
from .models import SermonSeries, Sermon


class SermonSerializer(serializers.ModelSerializer):
    series_title = serializers.SerializerMethodField()
    file_url = serializers.SerializerMethodField()
    clear_media_file = serializers.BooleanField(write_only=True, required=False, default=False)

    class Meta:
        model = Sermon
        fields = [
            'id', 'series', 'series_title', 'type', 'title', 'speaker',
            'date', 'image', 'media_url', 'media_file', 'file_url', 'clear_media_file',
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

    def validate(self, attrs):
        media_type = attrs.get('type', getattr(self.instance, 'type', None))
        media_url = attrs.get('media_url', getattr(self.instance, 'media_url', '') if self.instance else '')
        media_file = attrs.get('media_file', None)
        clearing = attrs.get('clear_media_file', False)
        has_existing_file = bool(self.instance and self.instance.media_file) and not clearing
        has_file = bool(media_file) or has_existing_file

        if media_type == 'video' and not media_url and not has_file:
            raise serializers.ValidationError(
                'Provide a YouTube URL or upload a video file before saving.'
            )
        if media_type == 'audio' and not has_file:
            raise serializers.ValidationError(
                'Please upload an audio file before saving.'
            )
        return attrs

    def create(self, validated_data):
        validated_data.pop('clear_media_file', None)
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if validated_data.pop('clear_media_file', False):
            instance.media_file.delete(save=False)
            instance.media_file = None
        return super().update(instance, validated_data)


class SermonSeriesSerializer(serializers.ModelSerializer):
    sermons = SermonSerializer(many=True, read_only=True)

    class Meta:
        model = SermonSeries
        fields = ['id', 'title', 'description', 'order', 'sermons']
