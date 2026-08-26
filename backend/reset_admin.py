import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from decouple import config
from django.contrib.auth import get_user_model
from users.models import UserProfile

User = get_user_model()
u, created = User.objects.get_or_create(username='Superadmin')

if created:
    # Only set a password on first creation — never overwrite a password
    # that's already been rotated (e.g. changed from the dashboard).
    initial_password = config('SUPERADMIN_INITIAL_PASSWORD', default=None)
    if initial_password:
        u.set_password(initial_password)
    else:
        u.set_unusable_password()
        print("WARNING: no SUPERADMIN_INITIAL_PASSWORD set — created with no "
              "usable password. Set one with 'manage.py changepassword Superadmin'.")

u.is_superuser = True
u.is_staff = True
u.save()

# get_or_create's internal save fires the profile-creation signal with
# is_superuser still False (set above only after creation), so the profile
# role can end up stuck at 'admin' even though the account is a superuser.
# Force it back in sync every deploy — this part is safe to repeat since it
# never touches the password.
profile, _ = UserProfile.objects.get_or_create(user=u, defaults={'role': 'superadmin'})
if profile.role != 'superadmin':
    profile.role = 'superadmin'
    profile.save()

print("Superadmin synced (password left untouched on existing accounts).")
