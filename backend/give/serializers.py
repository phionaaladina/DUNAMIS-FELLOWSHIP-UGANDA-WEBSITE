from rest_framework import serializers
from .models import DonationRecord


class DonationRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonationRecord
        fields = ['id', 'full_name', 'email', 'phone_number', 'giving_type', 'amount', 'payment_method']
        read_only_fields = ['id']


class DonationRecordAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonationRecord
        fields = ['id', 'full_name', 'email', 'phone_number', 'giving_type', 'amount', 'payment_method', 'created_at']
