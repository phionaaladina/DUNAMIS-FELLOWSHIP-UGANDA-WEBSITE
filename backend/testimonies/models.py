from django.db import models


class Testimony(models.Model):
    CATEGORIES = [
        ('Healing', 'Healing'),
        ('Provision', 'Provision'),
        ('Salvation', 'Salvation'),
        ('Deliverance', 'Deliverance'),
        ('Breakthrough', 'Breakthrough'),
        ('Other', 'Other'),
    ]

    name = models.CharField(max_length=200)
    date = models.DateField()
    title = models.CharField(max_length=300)
    text = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORIES, default='Other')
    avatar = models.CharField(max_length=500, blank=True)
    photo = models.CharField(max_length=500, blank=True)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return f"{self.name} – {self.title}"
