from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.core.mail import send_mail
from django.conf import settings
from .models import Subscriber
from .serializers import SubscriberSerializer
from users.permissions import HasModulePermission
from users.activity import LogActivityMixin


class SubscribeView(generics.CreateAPIView):
    serializer_class = SubscriberSerializer

    def create(self, request, *args, **kwargs):
        email = request.data.get('email', '').strip().lower()
        if Subscriber.objects.filter(email=email).exists():
            sub = Subscriber.objects.get(email=email)
            if not sub.is_active:
                sub.is_active = True
                sub.save()
            return Response(
                {'message': "You're already subscribed! We'll keep you updated."},
                status=status.HTTP_200_OK,
            )
        serializer = self.get_serializer(data={'email': email})
        serializer.is_valid(raise_exception=True)
        serializer.save()
        try:
            send_mail(
                subject='Welcome to Dunamis Fellowship Arua Updates!',
                message=(
                    f'Thank you for subscribing!\n\n'
                    f'You will now receive the latest news, events, and updates from Dunamis Fellowship Arua.\n\n'
                    f'Visit us at: https://dunamisfellowshiparua-ug.org\n\n'
                    f'God bless you!\n'
                    f'Dunamis Fellowship Arua — The Power of God'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[email],
                fail_silently=True,
            )
        except Exception:
            pass
        return Response(
            {'message': 'Thank you for subscribing! You will receive our latest updates.'},
            status=status.HTTP_201_CREATED,
        )


class AdminSubscriberListView(generics.ListAPIView):
    queryset = Subscriber.objects.all()
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'subscribers'

    def get_serializer_class(self):
        from .serializers import SubscriberAdminSerializer
        return SubscriberAdminSerializer


class AdminSubscriberDeleteView(LogActivityMixin, generics.DestroyAPIView):
    queryset = Subscriber.objects.all()
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'subscribers'
    serializer_class = SubscriberSerializer
