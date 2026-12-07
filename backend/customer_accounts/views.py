import logging

from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token

from .serializers import CustomerRegistrationSerializer, CustomerLoginSerializer

logger = logging.getLogger(__name__)


def customer_payload(user):
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "is_staff": user.is_staff,
        "is_superuser": user.is_superuser,
    }


def notify_store_owner_of_registration(user):
    recipient = getattr(settings, "NEW_ACCOUNT_NOTIFICATION_EMAIL", "")
    if not recipient:
        logger.warning("New-account notification recipient is not configured.")
        return

    registered_at = timezone.localtime(user.date_joined).strftime("%d %B %Y, %I:%M %p")
    message = (
        "A new customer has created an account on IQMA Fashion World.\n\n"
        f"Username: {user.username}\n"
        f"Email: {user.email or 'Not provided'}\n"
        f"Registered: {registered_at}\n\n"
        "This is an automated account-registration notification. "
        "No password or login token is included."
    )

    try:
        send_mail(
            subject="New customer account created - IQMA Fashion World",
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[recipient],
            fail_silently=False,
        )
    except Exception:
        # Do not fail account creation if the notification email provider is temporarily down.
        logger.exception("Could not send new-customer registration notification.")


class CustomerRegistrationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = CustomerRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        notify_store_owner_of_registration(user)
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {"message": "Customer account created successfully.", "token": token.key, "user": customer_payload(user)},
            status=status.HTTP_201_CREATED,
        )


class CustomerLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = CustomerLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {"message": "Login successful.", "token": token.key, "user": customer_payload(user)},
            status=status.HTTP_200_OK,
        )


class CustomerMeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({"user": customer_payload(request.user)})


class CustomerLogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
