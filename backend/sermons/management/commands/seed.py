"""
Management command: python manage.py seed
Seeds all database tables with the initial data from the frontend.
Safe to run multiple times — uses get_or_create to avoid duplicates.
"""
from django.core.management.base import BaseCommand
from django.utils.timezone import make_aware
from datetime import datetime, date

from sermons.models import SermonSeries, Sermon
from events.models import Event
from blog.models import BlogPost
from testimonies.models import Testimony
from gallery.models import GalleryCollection, GalleryPhoto


class Command(BaseCommand):
    help = 'Seed the database with initial Dunamis Fellowship data'

    def handle(self, *args, **options):
        self.seed_sermons()
        self.seed_events()
        self.seed_blog()
        self.seed_testimonies()
        self.seed_gallery()
        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))

    # ------------------------------------------------------------------
    def seed_sermons(self):
        series_data = [
            {
                'title': 'Identity in Christ',
                'description': 'Discover who you are in Christ and walk in the authority of the believer.',
                'order': 1,
                'sermons': [
                    {
                        'type': 'video',
                        'title': 'The Authority of the Believer',
                        'date': date(2026, 1, 20),
                        'image': '/home1.JPG',
                        'media_url': 'https://www.youtube.com/watch?v=6Eg0hNEj7wQ',
                    },
                    {
                        'type': 'audio',
                        'title': 'Purpose and Calling',
                        'date': date(2025, 12, 30),
                        'image': '/home2.JPG',
                        'media_url': '',
                    },
                    {
                        'type': 'video',
                        'title': 'Righteousness Consciousness',
                        'date': date(2025, 12, 23),
                        'image': '/home3.JPG',
                        'media_url': 'https://www.youtube.com/watch?v=ZR2uDR7o53c',
                    },
                ],
            },
            {
                'title': 'Life in the Spirit',
                'description': 'Understanding the work of the Holy Spirit in the believer\'s daily walk.',
                'order': 2,
                'sermons': [
                    {
                        'type': 'audio',
                        'title': 'Walking in the Spirit',
                        'date': date(2026, 1, 13),
                        'image': '/eagle1.jpeg',
                        'media_url': '',
                    },
                    {
                        'type': 'video',
                        'title': 'Gifts of the Spirit',
                        'date': date(2026, 1, 6),
                        'image': '/eagle2.jpeg',
                        'media_url': 'https://www.youtube.com/watch?v=6Eg0hNEj7wQ',
                    },
                ],
            },
            {
                'title': 'Foundation of Faith',
                'description': 'Building a solid foundation in the doctrines of the faith.',
                'order': 3,
                'sermons': [
                    {
                        'type': 'video',
                        'title': 'The Doctrine of Grace',
                        'date': date(2026, 2, 3),
                        'image': '/eagle3.jpeg',
                        'media_url': 'https://www.youtube.com/watch?v=ZR2uDR7o53c',
                    },
                    {
                        'type': 'audio',
                        'title': 'Faith That Works',
                        'date': date(2026, 1, 27),
                        'image': '/eagle4.jpg',
                        'media_url': '',
                    },
                ],
            },
            {
                'title': 'Practical Faith',
                'description': 'Applying the Word of God to everyday life with intention and integrity.',
                'order': 4,
                'sermons': [
                    {
                        'type': 'audio',
                        'title': 'Living Intentionally',
                        'date': date(2025, 12, 16),
                        'image': '/gallery1.jpeg',
                        'media_url': '',
                    },
                    {
                        'type': 'video',
                        'title': 'Stewardship and Responsibility',
                        'date': date(2026, 2, 10),
                        'image': '/gallery2.jpeg',
                        'media_url': 'https://www.youtube.com/watch?v=6Eg0hNEj7wQ',
                    },
                ],
            },
        ]

        for s in series_data:
            series_obj, created = SermonSeries.objects.get_or_create(
                title=s['title'],
                defaults={'description': s['description'], 'order': s['order']},
            )
            for sermon in s['sermons']:
                obj, created = Sermon.objects.get_or_create(
                    title=sermon['title'],
                    series=series_obj,
                    defaults={
                        'type': sermon['type'],
                        'date': sermon['date'],
                        'image': sermon.get('image', ''),
                        'media_url': sermon.get('media_url', ''),
                        'speaker': 'TheMAN Ngaka Brian',
                    },
                )
                # update media_url on existing records that are missing it
                if not created and not obj.media_url and sermon.get('media_url'):
                    obj.media_url = sermon['media_url']
                    obj.save(update_fields=['media_url'])
        self.stdout.write('  [OK] Sermons seeded')

    # ------------------------------------------------------------------
    def seed_events(self):
        events_data = [
            {
                'title': 'Weekly Fellowship',
                'type': 'weekly',
                'type_label': 'Weekly',
                'description': 'Join us for our weekly fellowship as we worship, learn, and grow together in the Word of God.',
                'date_text': 'Every Tuesday',
                'time_text': '5:00 PM - 8:30 PM',
                'location': 'Amazing Grace Nur & Primary School, Opposite UNITE – Muni Campus, Arua City',
                'is_featured': False,
            },
            {
                'title': 'Prayer Night',
                'type': 'special',
                'type_label': 'Special',
                'description': 'A night of intense prayer and intercession for the nations, the Church, and personal breakthroughs.',
                'date_text': 'March 7, 2026',
                'time_text': '7:00 PM - 10:00 PM',
                'location': 'Amazing Nur & Primary School, Arua City',
                'is_featured': False,
            },
            {
                'title': 'The Gathering HASS #7',
                'type': 'conference',
                'type_label': 'Conference',
                'description': 'Three days of intensive teaching, worship, and impartation for believers seeking deeper walk with God.',
                'date_text': 'April 18-20, 2026',
                'time_text': 'Full Day Event',
                'location': 'Arua City',
                'countdown_datetime': make_aware(datetime(2026, 4, 18, 9, 0, 0)),
                'is_featured': True,
            },
            {
                'title': 'Leadership Retreat',
                'type': 'retreat',
                'type_label': 'Retreat',
                'description': 'A special retreat for emerging leaders to be equipped, empowered, and aligned for purpose.',
                'date_text': 'May 9-10, 2026',
                'time_text': 'Two Days',
                'location': 'To Be Announced',
                'is_featured': False,
            },
        ]

        for ev in events_data:
            Event.objects.get_or_create(
                title=ev['title'],
                defaults={k: v for k, v in ev.items() if k != 'title'},
            )
        self.stdout.write('  [OK] Events seeded')

    # ------------------------------------------------------------------
    def seed_blog(self):
        posts = [
            {
                'title': 'The Reality of Righteousness',
                'category': 'Devotionals',
                'excerpt': 'Understanding your position in Christ is the foundation for living a victorious life. You are not trying to become righteous, you are righteous in Him.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 2, 10),
                'read_time': '5 min read',
                'image': '/home1.JPG',
                'is_featured': True,
            },
            {
                'title': 'Walking in the Spirit – Week 1 Study Guide',
                'category': 'Bible Study Guides',
                'excerpt': 'A practical guide for personal and group study on what it means to be led by the Spirit daily. Includes reflection questions and prayer points.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 2, 3),
                'read_time': '12 min read',
                'image': '/home2.JPG',
                'is_downloadable': True,
            },
            {
                'title': 'Identity Before Activity',
                'category': 'Devotionals',
                'excerpt': 'Before God calls you to do, He first establishes who you are. Your identity in Christ is the anchor for every assignment you will ever carry.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 1, 27),
                'read_time': '4 min read',
                'image': '/home3.JPG',
            },
            {
                'title': 'The Grace That Teaches',
                'category': 'Articles',
                'excerpt': 'Grace is not a license to live carelessly, it is God\'s empowerment to live godly. Titus 2:11-12 unveils the instructing nature of grace.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 1, 20),
                'read_time': '6 min read',
                'image': '/home1.JPG',
            },
            {
                'title': 'Faith & Finances – Week 2 Study Guide',
                'category': 'Bible Study Guides',
                'excerpt': 'What does the Bible teach about stewardship, prosperity, and financial wisdom? A week-long study with daily readings and family discussion topics.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 1, 13),
                'read_time': '10 min read',
                'image': '/home2.JPG',
                'is_downloadable': True,
            },
            {
                'title': 'Purpose and Pressure',
                'category': 'Devotionals',
                'excerpt': 'Every calling comes with pressure, but pressure does not destroy purpose, it reveals it. Learn to embrace the process of becoming.',
                'author': 'TheMAN Ngaka Brian',
                'date': date(2026, 1, 6),
                'read_time': '5 min read',
                'image': '/home3.JPG',
            },
        ]

        for post in posts:
            BlogPost.objects.get_or_create(
                title=post['title'],
                defaults={k: v for k, v in post.items() if k != 'title'},
            )
        self.stdout.write('  [OK] Blog posts seeded')

    # ------------------------------------------------------------------
    def seed_testimonies(self):
        testimonies = [
            {
                'name': 'Sarah M.',
                'date': date(2026, 1, 15),
                'title': 'Healed of a Chronic Condition',
                'text': 'After three years of battling a chronic illness, I attended one of the prayer nights at Dunamis Fellowship. That night, as the Word was preached and prayers went up, I felt something shift in my body. By the next morning, all symptoms were gone. I returned to my doctor two weeks later and received a clean bill of health. To God be the glory!',
                'category': 'Healing',
                'is_approved': True,
            },
            {
                'name': 'James O.',
                'date': date(2025, 12, 10),
                'title': 'Financial Breakthrough After Faithful Giving',
                'text': 'I had been struggling financially for over a year. After attending the teaching on stewardship and stepping out in faith with my giving, doors began to open. Within 60 days, I received two job offers and cleared my debts. God is faithful to His Word.',
                'category': 'Provision',
                'is_approved': True,
            },
            {
                'name': 'Ruth A.',
                'date': date(2026, 2, 1),
                'title': 'Delivered from Depression',
                'text': 'I came to Dunamis at my lowest point, struggling with depression and thoughts of hopelessness. Through the consistent teaching of identity in Christ and the love of the fellowship, I found healing for my mind and soul. I am completely free today.',
                'category': 'Deliverance',
                'is_approved': True,
            },
            {
                'name': 'Michael K.',
                'date': date(2025, 11, 20),
                'title': 'Came to Faith Through The Gathering',
                'text': 'I came to The Gathering HASS as a skeptic, brought by a friend. I left having given my life to Jesus Christ. The Word preached that weekend answered every question I had. My life has never been the same.',
                'category': 'Salvation',
                'is_approved': True,
            },
        ]

        for t in testimonies:
            Testimony.objects.get_or_create(
                name=t['name'],
                title=t['title'],
                defaults={k: v for k, v in t.items() if k not in ('name', 'title')},
            )
        self.stdout.write('  [OK] Testimonies seeded')

    # ------------------------------------------------------------------
    def seed_gallery(self):
        collections = [
            {
                'name': 'The Gathering HASS #6',
                'date': date(2025, 11, 15),
                'category': 'Conference',
                'photos': [
                    {'image': '/Gallery Photo.JPG', 'caption': 'Opening session', 'order': 1},
                    {'image': '/home1.JPG', 'caption': 'Worship', 'order': 2},
                    {'image': '/home2.JPG', 'caption': 'Teaching', 'order': 3},
                ],
            },
            {
                'name': 'Weekly Fellowship Highlights',
                'date': date(2026, 1, 21),
                'category': 'Fellowship',
                'photos': [
                    {'image': '/Weekly Fellowship Photo.JPG', 'caption': 'Tuesday fellowship', 'order': 1},
                    {'image': '/home3.JPG', 'caption': 'Community time', 'order': 2},
                ],
            },
            {
                'name': 'Outreach Mission – Arua City',
                'date': date(2025, 12, 5),
                'category': 'Outreach',
                'photos': [
                    {'image': '/Events Photo.JPG', 'caption': 'Street evangelism', 'order': 1},
                ],
            },
        ]

        for col in collections:
            collection_obj, created = GalleryCollection.objects.get_or_create(
                name=col['name'],
                defaults={'date': col['date'], 'category': col['category']},
            )
            if created:
                for photo in col['photos']:
                    GalleryPhoto.objects.create(collection=collection_obj, **photo)
        self.stdout.write('  [OK] Gallery seeded')
