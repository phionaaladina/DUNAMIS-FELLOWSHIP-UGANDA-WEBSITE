from django.db import models


class Event(models.Model):
    EVENT_TYPES = [
        ('weekly', 'Weekly'),
        ('special', 'Special'),
        ('conference', 'Conference'),
        ('retreat', 'Retreat'),
    ]

    title = models.CharField(max_length=200)
    type = models.CharField(max_length=20, choices=EVENT_TYPES)
    type_label = models.CharField(max_length=50)
    description = models.TextField()
    date_text = models.CharField(max_length=100)          # e.g. "Every Tuesday", "April 18-20, 2026"
    time_text = models.CharField(max_length=100)
    location = models.CharField(max_length=300)
    countdown_datetime = models.DateTimeField(null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return self.title
