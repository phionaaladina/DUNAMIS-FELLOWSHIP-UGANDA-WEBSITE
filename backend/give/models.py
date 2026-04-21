from django.db import models


class DonationRecord(models.Model):
    GIVING_TYPES = [
        ('Tithes & Offerings', 'Tithes & Offerings'),
        ('Missions', 'Missions Support'),
        ('Ministry Projects', 'Ministry Projects'),
        ('Pastoral Appreciation', 'Pastoral Appreciation'),
    ]

    PAYMENT_METHODS = [
        ('Bank Transfer', 'Bank Transfer'),
        ('Mobile Money', 'Mobile Money (Airtel/MTN)'),
    ]

    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Received', 'Received'),
        ('Partial', 'Partial Fulfillment'),
        ('Cancelled', 'Cancelled'),
    ]

    full_name = models.CharField(max_length=200)
    email = models.EmailField(blank=True)
    phone_number = models.CharField(max_length=30)
    giving_type = models.CharField(max_length=50, choices=GIVING_TYPES)
    amount = models.CharField(max_length=50, blank=True)
    payment_method = models.CharField(max_length=50, choices=PAYMENT_METHODS)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    notes = models.TextField(blank=True, help_text="Internal notes for this donation")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.full_name} – {self.giving_type}"
