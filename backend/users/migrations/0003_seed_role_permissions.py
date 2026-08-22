from django.db import migrations

CONTENT_MODULES = [
    'sermons', 'gallery', 'events', 'blog',
    'testimonies', 'messages', 'donations', 'subscribers',
]


def seed_permissions(apps, schema_editor):
    RolePermission = apps.get_model('users', 'RolePermission')
    rows = []
    for module in CONTENT_MODULES:
        # Matches today's de-facto behavior: admin has full CRUD everywhere,
        # editor can view/add/edit but not delete. Neither role gets 'users'.
        rows.append(RolePermission(
            role='admin', module=module,
            can_view=True, can_add=True, can_edit=True, can_delete=True,
        ))
        rows.append(RolePermission(
            role='editor', module=module,
            can_view=True, can_add=True, can_edit=True, can_delete=False,
        ))
    RolePermission.objects.bulk_create(rows)


def unseed_permissions(apps, schema_editor):
    RolePermission = apps.get_model('users', 'RolePermission')
    RolePermission.objects.filter(module__in=CONTENT_MODULES).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0002_userprofile_avatar_rolepermission_activitylog'),
    ]

    operations = [
        migrations.RunPython(seed_permissions, unseed_permissions),
    ]
