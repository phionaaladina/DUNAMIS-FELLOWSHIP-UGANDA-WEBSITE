import os
import django
import sys
from datetime import datetime

# Set up Django environment
sys.path.append(os.getcwd())
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from gallery.models import GalleryCollection, GalleryPhoto

def seed_gallery():
    data = [
        {
            "name": "Fellowship Moments",
            "date": "2026-01-01",
            "category": "Fellowship",
            "cover": "gallery1.jpeg",
            "photos": [
                {"image": "gallery1.jpeg", "caption": "Deep worship during the Tuesday evening fellowship."},
                {"image": "gallery2.jpeg", "caption": "Community growth through shared study of the Word."},
                {"image": "gallery3.jpeg", "caption": "Believers gathered in unity to reflect Christ's love."},
                {"image": "home1.JPG", "caption": "A moment of sincere intercession for the nations."}
            ]
        },
        {
            "name": "Prophetic Worship",
            "date": "2025-12-01",
            "category": "Worship and Prayer",
            "cover": "home1.JPG",
            "photos": [
                {"image": "home1.JPG", "caption": "The presence of God filling the sanctuary."},
                {"image": "home2.JPG", "caption": "Leading the congregation into deep prophetic song."},
                {"image": "DSC_0185.JPG", "caption": "A heart fully surrendered in the place of prayer."}
            ]
        },
        {
            "name": "Tuesday Service Highlights",
            "date": "2026-02-01",
            "category": "Fellowship",
            "cover": "home3.JPG",
            "photos": [
                {"image": "home3.JPG", "caption": "Apostle Ngaka Brian teaching with apostolic precision."},
                {"image": "gallery1.jpeg", "caption": "A generation rising in spiritual intelligence."},
                {"image": "gallery2.jpeg", "caption": "Laying foundations of truth through mentorship."},
                {"image": "IMG_5158.JPG", "caption": "Joyful celebration of our victory in Christ."}
            ]
        },
        {
            "name": "Evangelism & Crusades",
            "date": "2025-10-01",
            "category": "Events",
            "cover": "gallery3.jpeg",
            "photos": [
                {"image": "gallery3.jpeg", "caption": "Taking the light of the Gospel to the unreached."},
                {"image": "home1.JPG", "caption": "Thousands hearing the message of salvation and hope."},
                {"image": "Events Photo.JPG", "caption": "Divine encounters on the open field."}
            ]
        },
        {
            "name": "The Gathering #7",
            "date": "2026-04-01",
            "category": "The Gathering",
            "cover": "home2.JPG",
            "photos": [
                {"image": "home2.JPG", "caption": "Intensive teaching segment during The Gathering #7."},
                {"image": "gallery1.jpeg", "caption": "Believers from across the region seeking spiritual renewal."},
                {"image": "gallery3.jpeg", "caption": "A landmark moment of impartation and grace."},
                {"image": "DSC_0185.JPG", "caption": "The MAN ministering life and transformation."}
            ]
        },
        {
            "name": "Welfare and Support",
            "date": "2025-08-01",
            "category": "Outreaches",
            "cover": "home3.JPG",
            "photos": [
                {"image": "home3.JPG", "caption": "Demonstrating Christ's love through practical support."},
                {"image": "gallery2.jpeg", "caption": "Welfare outreach to the vulnerable and needy."},
                {"image": "DSC_0185.JPG", "caption": "Touching lives beyond the four walls of the church."}
            ]
        }
    ]

    print("Cleaning existing gallery data...")
    GalleryPhoto.objects.all().delete()
    GalleryCollection.objects.all().delete()

    for item in data:
        print(f"Seeding collection: {item['name']}")
        col = GalleryCollection.objects.create(
            name=item['name'],
            date=item['date'],
            category=item['category']
        )
        # We save strings for now because these are static assets usually in /public
        # In a real upload they'd be handled as files
        col.cover_image = f"gallery/{item['cover']}"
        col.save()

        for p_idx, p_data in enumerate(item['photos']):
            GalleryPhoto.objects.create(
                collection=col,
                image=f"gallery/{p_data['image']}",
                caption=p_data['caption'],
                order=p_idx
            )
    
    print("Seeding completed successfully!")

if __name__ == "__main__":
    seed_gallery()
