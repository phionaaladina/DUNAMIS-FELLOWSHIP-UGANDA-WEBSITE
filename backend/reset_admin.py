import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from users.models import UserProfile

User = get_user_model()
u, created = User.objects.get_or_create(username='Superadmin')
u.set_password('123456789')
u.is_superuser = True
u.is_staff = True
u.save()

# get_or_create's internal save fires the profile-creation signal with
# is_superuser still False (set above only after creation), so the profile
# role can end up stuck at 'admin' even though the account is a superuser.
# Force it back in sync every deploy.
profile, _ = UserProfile.objects.get_or_create(user=u, defaults={'role': 'superadmin'})
if profile.role != 'superadmin':
    profile.role = 'superadmin'
    profile.save()

print("Superadmin updated successfully.")
