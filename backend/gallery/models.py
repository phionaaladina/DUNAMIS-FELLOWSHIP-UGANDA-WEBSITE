from django.db import models


class GalleryCollection(models.Model):
    name = models.CharField(max_length=200)
    date = models.DateField()
    category = models.CharField(max_length=100, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return self.name


class GalleryPhoto(models.Model):
    collection = models.ForeignKey(GalleryCollection, related_name='photos', on_delete=models.CASCADE)
    image = models.CharField(max_length=500)
    caption = models.CharField(max_length=300, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.collection.name} – photo {self.order}"
