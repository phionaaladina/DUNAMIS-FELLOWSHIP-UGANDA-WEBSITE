from django.db import migrations

NEW_MODULES = ['users', 'logs']

# Preserves today's de-facto behavior (admin can already view users/logs
# implicitly via IsSuperAdmin/IsAdminOrAbove) while giving superadmin a real
# toggle to grant more, since these two modules now go through the same
# RolePermission matrix as every other module.
DEFAULTS = {
    'users': {
        'admin': dict(can_view=True, can_add=False, can_edit=False, can_delete=False),
        'editor': dict(can_view=False, can_add=False, can_edit=False, can_delete=False),
    },
    'logs': {
        'admin': dict(can_view=True, can_add=False, can_edit=False, can_delete=False),
        'editor': dict(can_view=False, can_add=False, can_edit=False, can_delete=False),
    },
}


def seed_permissions(apps, schema_editor):
    RolePermission = apps.get_model('users', 'RolePermission')
    rows = []
    for module in NEW_MODULES:
        for role in ('admin', 'editor'):
            if not RolePermission.objects.filter(role=role, module=module).exists():
                rows.append(RolePermission(role=role, module=module, **DEFAULTS[module][role]))
    RolePermission.objects.bulk_create(rows)


def unseed_permissions(apps, schema_editor):
    RolePermission = apps.get_model('users', 'RolePermission')
    RolePermission.objects.filter(module__in=NEW_MODULES).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0003_seed_role_permissions'),
    ]

    operations = [
        migrations.RunPython(seed_permissions, unseed_permissions),
    ]
