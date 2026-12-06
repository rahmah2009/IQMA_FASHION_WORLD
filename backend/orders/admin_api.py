from datetime import timedelta

from django.db import transaction
from django.db.models import Sum
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ContactMessage, Order, OrderStatusHistory
from .serializers import OrderSerializer


class AdminDashboardView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        orders = Order.objects.all()
        today = timezone.localdate()
        week_start = today - timedelta(days=today.weekday())
        month_start = today.replace(day=1)
        active_orders = orders.exclude(status="cancelled")
        delivered = orders.filter(status="delivered")
        return Response({
            "total_orders": orders.count(),
            "active_orders": active_orders.count(),
            "cancelled_orders": orders.filter(status="cancelled").count(),
            "pending_orders": orders.filter(status="received").count(),
            "processing_orders": orders.filter(status="processing").count(),
            "shipped_orders": orders.filter(status="shipped").count(),
            "completed_orders": delivered.count(),
            "total_revenue": delivered.aggregate(total=Sum("total"))["total"] or 0,
            "today_orders": orders.filter(created_at__date=today).count(),
            "week_orders": orders.filter(created_at__date__gte=week_start, created_at__date__lte=today).count(),
            "month_orders": orders.filter(created_at__date__gte=month_start, created_at__date__lte=today).count(),
            "today_revenue": delivered.filter(created_at__date=today).aggregate(total=Sum("total"))["total"] or 0,
            "week_revenue": delivered.filter(created_at__date__gte=week_start, created_at__date__lte=today).aggregate(total=Sum("total"))["total"] or 0,
            "month_revenue": delivered.filter(created_at__date__gte=month_start, created_at__date__lte=today).aggregate(total=Sum("total"))["total"] or 0,
            "unread_messages": ContactMessage.objects.filter(is_read=False).count(),
            "recent_orders": OrderSerializer(orders.order_by("-created_at")[:8], many=True).data,
        })


class AdminOrderListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        queryset = Order.objects.all().order_by("-created_at")
        order_status = request.query_params.get("status")
        search = request.query_params.get("search", "").strip()
        if order_status:
            queryset = queryset.filter(status=order_status)
        if search:
            from django.db.models import Q
            queryset = queryset.filter(
                Q(order_number__icontains=search) | Q(full_name__icontains=search)
                | Q(email__icontains=search) | Q(phone__icontains=search)
            )
        return Response(OrderSerializer(queryset[:250], many=True).data)


class AdminOrderStatusView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        new_status = request.data.get("status")
        allowed = {value for value, _label in Order.STATUS_CHOICES}
        if new_status not in allowed:
            return Response({"detail": "Choose a valid order status."}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            order = Order.objects.select_for_update().filter(pk=pk).first()
            if not order:
                return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
            if order.status != new_status:
                previous_status = order.status
                order.status = new_status
                order.save(update_fields=["status", "updated_at"])
                OrderStatusHistory.objects.create(
                    order=order, status=new_status,
                    note=f"Status changed from {previous_status} by admin {request.user.get_username()}.",
                )
        return Response(OrderSerializer(order).data)


class AdminMessageListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        messages = ContactMessage.objects.all().order_by("-created_at")[:200]
        return Response([{
            "id": item.id, "full_name": item.full_name, "email": item.email,
            "phone": item.phone, "subject": item.subject, "message": item.message,
            "is_read": item.is_read, "created_at": item.created_at,
        } for item in messages])


class AdminMessageReadView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        message = ContactMessage.objects.filter(pk=pk).first()
        if not message:
            return Response({"detail": "Message not found."}, status=status.HTTP_404_NOT_FOUND)
        message.is_read = bool(request.data.get("is_read", True))
        message.save(update_fields=["is_read"])
        return Response({"id": message.id, "is_read": message.is_read})
