from rest_framework import serializers
from .models import Order, OrderItem, CancellationRequest, OrderStatusHistory


class OrderItemSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product",
            "product_name",
            "unit_price",
            "quantity",
            "line_total",
        ]

        read_only_fields = [
            "id",
            "product_name",
            "unit_price",
            "line_total",
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "full_name",
            "email",
            "phone",
            "delivery_address",
            "subtotal",
            "delivery_fee",
            "total",
            "status",
            "items",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "order_number",
            "subtotal",
            "total",
            "status",
            "items",
            "created_at",
            "updated_at",
        ]


class CancellationRequestSerializer(serializers.ModelSerializer):

    class Meta:
        model = CancellationRequest
        fields = [
            "id",
            "order",
            "reason",
            "status",
            "admin_note",
            "requested_at",
            "reviewed_at",
        ]

        read_only_fields = [
            "id",
            "order",
            "status",
            "admin_note",
            "requested_at",
            "reviewed_at",
        ]


class OrderStatusHistorySerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderStatusHistory
        fields = [
            "id",
            "status",
            "note",
            "changed_at",
        ]

        read_only_fields = [
            "id",
            "status",
            "note",
            "changed_at",
        ]
