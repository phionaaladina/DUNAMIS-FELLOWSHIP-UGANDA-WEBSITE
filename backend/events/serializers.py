from rest_framework import serializers
from .models import Event


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ['id', 'title', 'type', 'type_label', 'description',
                  'date_text', 'time_text', 'location', 'countdown_datetime', 'is_featured', 'is_active']
