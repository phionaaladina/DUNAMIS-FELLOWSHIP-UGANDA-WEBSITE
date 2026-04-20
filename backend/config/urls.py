from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('users.urls')),
    path('api/sermons/', include('sermons.urls')),
    path('api/events/', include('events.urls')),
    path('api/blog/', include('blog.urls')),
    path('api/testimonies/', include('testimonies.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/give/', include('give.urls')),
    path('api/subscribe/', include('subscriptions.urls')),
    path('api/gallery/', include('gallery.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
