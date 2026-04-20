from django.contrib import admin
from .models import SermonSeries, Sermon


class SermonInline(admin.TabularInline):
    model = Sermon
    extra = 0


@admin.register(SermonSeries)
class SermonSeriesAdmin(admin.ModelAdmin):
    list_display = ['title', 'order']
    inlines = [SermonInline]


@admin.register(Sermon)
class SermonAdmin(admin.ModelAdmin):
    list_display = ['title', 'series', 'type', 'speaker', 'date']
    list_filter = ['type', 'series']
    search_fields = ['title', 'speaker']
