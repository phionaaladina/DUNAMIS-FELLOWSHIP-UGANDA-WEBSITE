import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()
from sermons.models import Sermon, SermonSeries
print(f"SermonSeries Count: {SermonSeries.objects.count()}")
print(f"Sermon Count: {Sermon.objects.count()}")
