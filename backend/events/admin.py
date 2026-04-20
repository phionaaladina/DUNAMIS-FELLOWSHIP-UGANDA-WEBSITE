from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ['title', 'type', 'date_text', 'location', 'is_featured', 'is_active']
    list_filter = ['type', 'is_featured', 'is_active']
    search_fields = ['title', 'location']
