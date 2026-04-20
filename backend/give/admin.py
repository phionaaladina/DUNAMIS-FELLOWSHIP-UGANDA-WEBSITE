from django.contrib import admin
from .models import DonationRecord


@admin.register(DonationRecord)
class DonationRecordAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'giving_type', 'amount', 'payment_method', 'created_at']
    list_filter = ['giving_type', 'payment_method']
    search_fields = ['full_name', 'email']
    readonly_fields = ['created_at']
