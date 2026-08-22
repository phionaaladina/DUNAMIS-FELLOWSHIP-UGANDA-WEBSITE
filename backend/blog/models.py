from django.db import models


class BlogPost(models.Model):
    CATEGORIES = [
        ('Devotionals', 'Devotionals'),
        ('Bible Study Guides', 'Bible Study Guides'),
        ('Articles', 'Articles'),
        ('Books', 'Books'),
    ]

    title = models.CharField(max_length=300)
    category = models.CharField(max_length=50, choices=CATEGORIES)
    excerpt = models.TextField()
    content = models.TextField(blank=True)
    author = models.CharField(max_length=200, default='TheMAN Ngaka Brian')
    date = models.DateField()
    read_time = models.CharField(max_length=30, blank=True)
    image = models.CharField(max_length=500, blank=True)
    image_file = models.ImageField(upload_to='blog/', blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    is_downloadable = models.BooleanField(default=False)
    pdf_url = models.URLField(blank=True)
    price = models.CharField(max_length=50, blank=True)
    purchase_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return self.title
