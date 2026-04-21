from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('sermons', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='sermon',
            name='media_file',
            field=models.FileField(blank=True, null=True, upload_to='sermons/'),
        ),
    ]
