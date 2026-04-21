from django.db import migrations, models

class Migration(migrations.Migration):

    dependencies = [
        ('give', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='donationrecord',
            name='status',
            field=models.CharField(choices=[('Pending', 'Pending'), ('Received', 'Received'), ('Partial', 'Partial Fulfillment'), ('Cancelled', 'Cancelled')], default='Pending', max_length=20),
        ),
        migrations.AddField(
            model_name='donationrecord',
            name='notes',
            field=models.TextField(blank=True, help_text='Internal notes for this donation'),
        ),
    ]
