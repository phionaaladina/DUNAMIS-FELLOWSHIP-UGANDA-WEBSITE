import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth.models import User

u = User.objects.get(username='Superadmin')
u.email = 'phionaaladina@gmail.com'
u.save()
print(f'✅ Updated: {u.username} → {u.email}')
