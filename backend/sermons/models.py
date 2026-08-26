from django.db import models


class SermonSeries(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name_plural = 'Sermon Series'

    def __str__(self):
        return self.title


class Sermon(models.Model):
    MEDIA_TYPES = [('video', 'Video'), ('audio', 'Audio')]

    series = models.ForeignKey(
        SermonSeries, related_name='sermons', on_delete=models.SET_NULL,
        null=True, blank=True,
    )
    type = models.CharField(max_length=10, choices=MEDIA_TYPES)
    title = models.CharField(max_length=300)
    speaker = models.CharField(max_length=200, default='TheMAN Ngaka Brian')
    date = models.DateField()
    image = models.CharField(max_length=500, blank=True)
    image_file = models.ImageField(upload_to='sermons/thumbnails/', blank=True, null=True)
    media_url = models.URLField(blank=True)
    media_file = models.FileField(upload_to='sermons/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return self.title
