import secrets
from datetime import datetime
from decimal import Decimal

from django.db import transaction

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.permissions import IsAuthenticated


from products.models import Product

from .models import Order, OrderItem, OrderStatusHistory
from .serializers import OrderSerializer


def generate_order_number():
    date = datetime.now().strftime("%Y%m%d")
    reference = secrets.token_hex(3).upper()

    return f"IQMA-{date}-{reference}"


DELIVERY_FEES = {
    "ilorin": 2000,
    "nigeria": 5000,
}


def calculate_delivery_fee(delivery_location):
    return DELIVERY_FEES.get(delivery_location)


class CreateOrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        data = request.data

        required_fields = [
            "full_name",
            "email",
            "phone",
            "delivery_address",
            "delivery_location",
            "items",
        ]

        for field in required_fields:
            if not data.get(field):
                return Response(
                    {"error": f"{field} is required."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        items = data["items"]

        if not isinstance(items, list) or not items:
            return Response(
                {"error": "Your cart is empty."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        delivery_fee = calculate_delivery_fee(data["delivery_location"])

        if delivery_fee is None:
            return Response(
                {"error": "Invalid delivery location."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        subtotal = Decimal("0.00")
        validated_items = []

        for item in items:

            if not isinstance(item, dict):
                return Response(
                    {"error": "Invalid cart item."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            product_id = item.get("product_id")
            quantity = item.get("quantity")

            if (
                not product_id
                or not isinstance(quantity, int)
                or isinstance(quantity, bool)
                or quantity <= 0
            ):
                return Response(
                    {
                        "error": "Each item needs a valid product_id and positive quantity."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            product = Product.objects.filter(
                id=product_id,
                is_active=True,
            ).first()

            if not product:
                return Response(
                    {"error": f"Product {product_id} is unavailable."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            line_total = product.price * quantity
            subtotal += line_total

            validated_items.append(
                {
                    "product": product,
                    "product_name": product.name,
                    "unit_price": product.price,
                    "quantity": quantity,
                    "line_total": line_total,
                }
            )

        total = subtotal + Decimal(str(delivery_fee))

        with transaction.atomic():

            order = Order.objects.create(
                order_number=generate_order_number(),
                customer=request.user if request.user.is_authenticated else None,
                full_name=data["full_name"].strip(),
                email=data["email"].strip(),
                phone=data["phone"].strip(),
                delivery_address=data["delivery_address"].strip(),
                subtotal=subtotal,
                delivery_fee=delivery_fee,
                total=total,
            )

            OrderItem.objects.bulk_create(
                [OrderItem(order=order, **item) for item in validated_items]
            )

            OrderStatusHistory.objects.create(
                order=order,
                status=order.status,
                note="Order received.",
            )

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED,
        )


class CustomerOrderHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(customer=request.user).order_by("-created_at")

        serializer = OrderSerializer(orders, many=True)

        return Response(serializer.data)

from django.conf import settings
from django.core.mail import send_mail
from .models import ContactMessage


class ContactMessageCreateView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        fields = ("full_name", "subject", "message")
        missing = [field for field in fields if not str(request.data.get(field, "")).strip()]
        if missing:
            return Response(
                {"error": f"Required fields: {', '.join(missing)}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        message = ContactMessage.objects.create(
            full_name=str(request.data["full_name"]).strip()[:150],
            email=str(request.data.get("email", "")).strip(),
            phone=str(request.data.get("phone", "")).strip()[:30],
            subject=str(request.data["subject"]).strip()[:180],
            message=str(request.data["message"]).strip(),
        )

        recipient = getattr(settings, "CONTACT_EMAIL", "")
        if recipient:
            send_mail(
                subject=f"IQMA website enquiry: {message.subject}",
                message=(
                    f"From: {message.full_name}\\n"
                    f"Email: {message.email or 'Not provided'}\\n"
                    f"Phone: {message.phone or 'Not provided'}\\n\\n"
                    f"{message.message}"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient],
                fail_silently=True,
            )

        return Response(
            {"message": "Your enquiry has been received. IQMA will be in touch."},
            status=status.HTTP_201_CREATED,
        )
