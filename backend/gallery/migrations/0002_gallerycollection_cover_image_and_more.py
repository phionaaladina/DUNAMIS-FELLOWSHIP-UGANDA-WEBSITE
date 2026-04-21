from django.db import migrations, models

class Migration(migrations.Migration):

    dependencies = [
        ('gallery', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='gallerycollection',
            name='cover_image',
            field=models.ImageField(blank=True, null=True, upload_to='gallery/covers/'),
        ),
        migrations.AlterField(
            model_name='galleryphoto',
            name='image',
            field=models.ImageField(upload_to='gallery/'),
        ),
    ]
