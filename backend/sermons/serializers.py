from rest_framework import serializers
from .models import SermonSeries, Sermon


class SermonSerializer(serializers.ModelSerializer):
    series_title = serializers.SerializerMethodField()
    file_url = serializers.SerializerMethodField()
    # 'image' is the computed display URL (prefers an uploaded image_file,
    # falls back to the plain URL string) — read-only. Writing goes through
    # image_url (a plain URL string, e.g. pasted or YouTube-derived) or
    # image_file (an actual uploaded thumbnail, incl. one auto-captured
    # client-side from an uploaded video frame).
    image = serializers.SerializerMethodField()
    image_url = serializers.CharField(source='image', required=False, allow_blank=True)
    image_file = serializers.ImageField(write_only=True, required=False, allow_null=True)
    clear_image_file = serializers.BooleanField(write_only=True, required=False, default=False)
    clear_media_file = serializers.BooleanField(write_only=True, required=False, default=False)

    class Meta:
        model = Sermon
        fields = [
            'id', 'series', 'series_title', 'type', 'title', 'speaker',
            'date', 'image', 'image_url', 'image_file', 'clear_image_file',
            'media_url', 'media_file', 'file_url', 'clear_media_file',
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

    def get_image(self, obj):
        if obj.image_file:
            request = self.context.get('request')
            url = obj.image_file.url
            return request.build_absolute_uri(url) if request else url
        return obj.image or None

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
        validated_data.pop('clear_image_file', None)
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if validated_data.pop('clear_media_file', False):
            instance.media_file.delete(save=False)
            instance.media_file = None
        if validated_data.pop('clear_image_file', False):
            instance.image_file.delete(save=False)
            instance.image_file = None
        return super().update(instance, validated_data)


class SermonSeriesSerializer(serializers.ModelSerializer):
    sermons = SermonSerializer(many=True, read_only=True)

    class Meta:
        model = SermonSeries
        fields = ['id', 'title', 'description', 'order', 'sermons']
