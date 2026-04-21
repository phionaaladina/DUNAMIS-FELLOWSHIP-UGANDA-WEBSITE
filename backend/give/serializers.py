from rest_framework import serializers
from .models import DonationRecord


class DonationRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonationRecord
        fields = ['id', 'full_name', 'email', 'phone_number', 'giving_type', 'amount', 'payment_method', 'status', 'notes']
        read_only_fields = ['id', 'status', 'notes']


class DonationRecordAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonationRecord
        fields = '__all__'
