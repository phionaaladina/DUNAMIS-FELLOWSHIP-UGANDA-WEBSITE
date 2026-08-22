from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.core.mail import send_mail
from django.conf import settings
from .models import ContactMessage
from .serializers import ContactMessageSerializer
from users.permissions import IsAdminOrAbove, HasModulePermission
from users.activity import LogActivityMixin, log_activity


class ContactCreateView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        msg = serializer.save()
        try:
            send_mail(
                subject=f'[Dunamis] New Message from {msg.name}',
                message=(
                    f'You have a new contact message on the website.\n\n'
                    f'Name:    {msg.name}\n'
                    f'Email:   {msg.email}\n'
                    f'Phone:   {msg.phone or "—"}\n'
                    f'Subject: {msg.subject or "—"}\n\n'
                    f'Message:\n{msg.message}\n\n'
                    f'View in dashboard: https://admin.dunamisfellowshiparua-ug.org/dashboard/messages'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.ADMIN_EMAIL],
                fail_silently=True,
            )
        except Exception:
            pass
        return Response(
            {'message': 'Your message has been received. We will get back to you shortly.'},
            status=status.HTTP_201_CREATED,
        )


class AdminContactListView(generics.ListAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'messages'

    def get_serializer_class(self):
        from .serializers import ContactMessageAdminSerializer
        return ContactMessageAdminSerializer


class AdminContactDetailView(LogActivityMixin, generics.RetrieveDestroyAPIView):
    queryset = ContactMessage.objects.all()
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'messages'

    def get_serializer_class(self):
        from .serializers import ContactMessageAdminSerializer
        return ContactMessageAdminSerializer


class AdminContactMarkReadView(APIView):
    permission_classes = [IsAuthenticated, IsAdminOrAbove]

    def patch(self, request, pk):
        try:
            msg = ContactMessage.objects.get(pk=pk)
        except ContactMessage.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
        msg.is_read = True
        msg.save()
        log_activity(request, 'update', 'messages', f'Marked message from {msg.name} as read')
        from .serializers import ContactMessageAdminSerializer
        return Response(ContactMessageAdminSerializer(msg).data)
