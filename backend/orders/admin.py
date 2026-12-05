from django.contrib import admin

from .models import (
    CancellationRequest,
    ContactMessage,
    Order,
    OrderItem,
    OrderStatusHistory,
)


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    can_delete = False
    fields = ("product_name", "quantity", "unit_price", "line_total")
    readonly_fields = fields


class OrderStatusHistoryInline(admin.TabularInline):
    model = OrderStatusHistory
    extra = 0
    can_delete = False
    fields = ("status", "note", "changed_at")
    readonly_fields = fields


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "order_number",
        "full_name",
        "phone",
        "email",
        "total",
        "status",
        "created_at",
    )
    list_filter = ("status", "created_at")
    search_fields = ("order_number", "full_name", "email", "phone", "delivery_address")
    date_hierarchy = "created_at"
    ordering = ("-created_at",)
    list_per_page = 30
    readonly_fields = (
        "order_number",
        "customer",
        "subtotal",
        "delivery_fee",
        "total",
        "created_at",
        "updated_at",
    )
    fields = (
        "order_number",
        "customer",
        "full_name",
        "email",
        "phone",
        "delivery_address",
        "subtotal",
        "delivery_fee",
        "total",
        "status",
        "created_at",
        "updated_at",
    )
    inlines = (OrderItemInline, OrderStatusHistoryInline)

    def save_model(self, request, obj, form, change):
        previous_status = None
        if change:
            previous_status = Order.objects.filter(pk=obj.pk).values_list(
                "status", flat=True
            ).first()

        super().save_model(request, obj, form, change)

        if not change:
            OrderStatusHistory.objects.get_or_create(
                order=obj,
                status=obj.status,
                defaults={"note": "Order received."},
            )
        elif previous_status != obj.status:
            OrderStatusHistory.objects.create(
                order=obj,
                status=obj.status,
                note=f"Status updated by {request.user.get_username()}.",
            )


@admin.register(CancellationRequest)
class CancellationRequestAdmin(admin.ModelAdmin):
    list_display = ("order", "status", "requested_at", "reviewed_at")
    list_filter = ("status", "requested_at")
    search_fields = ("order__order_number", "order__full_name", "reason")
    readonly_fields = ("requested_at",)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "subject", "is_read", "created_at")
    list_filter = ("is_read", "created_at")
    search_fields = ("full_name", "email", "phone", "subject", "message")
    readonly_fields = ("created_at",)
