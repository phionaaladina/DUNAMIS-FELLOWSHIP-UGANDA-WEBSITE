import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()
from gallery.models import GalleryCollection
print([f.name for f in GalleryCollection._meta.fields])
