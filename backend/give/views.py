from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.core.mail import send_mail
from django.conf import settings
from .models import DonationRecord
from .serializers import DonationRecordSerializer
from users.permissions import HasModulePermission
from users.activity import LogActivityMixin


class DonationCreateView(generics.CreateAPIView):
    serializer_class = DonationRecordSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        record = serializer.save()
        try:
            send_mail(
                subject=f'[Dunamis] New Donation Record — {record.full_name}',
                message=(
                    f'A new donation record has been submitted.\n\n'
                    f'Name:           {record.full_name}\n'
                    f'Phone:          {record.phone_number}\n'
                    f'Email:          {record.email or "—"}\n'
                    f'Giving Type:    {record.giving_type}\n'
                    f'Amount:         {record.amount or "Not specified"}\n'
                    f'Payment Method: {record.payment_method}\n\n'
                    f'View in dashboard: https://admin.dunamisfellowshiparua-ug.org/dashboard/donations'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.ADMIN_EMAIL],
                fail_silently=True,
            )
        except Exception:
            pass
        return Response(
            {'message': 'Thank you for your partnership! Your details have been recorded.'},
            status=status.HTTP_201_CREATED,
        )


class AdminDonationListView(generics.ListAPIView):
    queryset = DonationRecord.objects.all()
    serializer_class = DonationRecordSerializer
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'donations'

    def get_serializer_class(self):
        from .serializers import DonationRecordAdminSerializer
        return DonationRecordAdminSerializer


class AdminDonationDetailView(LogActivityMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = DonationRecord.objects.all()
    permission_classes = [IsAuthenticated, HasModulePermission]
    activity_module = 'donations'

    def get_serializer_class(self):
        from .serializers import DonationRecordAdminSerializer
        return DonationRecordAdminSerializer
