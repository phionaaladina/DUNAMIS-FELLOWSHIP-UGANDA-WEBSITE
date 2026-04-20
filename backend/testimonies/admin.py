from django.contrib import admin
from .models import Testimony


@admin.register(Testimony)
class TestimonyAdmin(admin.ModelAdmin):
    list_display = ['name', 'title', 'category', 'date', 'is_approved']
    list_filter = ['category', 'is_approved']
    search_fields = ['name', 'title']
    actions = ['approve_testimonies']

    def approve_testimonies(self, request, queryset):
        queryset.update(is_approved=True)
    approve_testimonies.short_description = 'Approve selected testimonies'
