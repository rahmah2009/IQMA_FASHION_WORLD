from django.contrib import admin

from .models import (
    CancellationRequest,
    ContactMessage,
    Order,
    OrderItem,
    OrderStatusHistory,
)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("order_number", "full_name", "email", "total", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("order_number", "full_name", "email", "phone")
    readonly_fields = ("order_number", "subtotal", "delivery_fee", "total", "created_at", "updated_at")


admin.site.register(OrderItem)
admin.site.register(CancellationRequest)
admin.site.register(OrderStatusHistory)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "subject", "is_read", "created_at")
    list_filter = ("is_read", "created_at")
    search_fields = ("full_name", "email", "phone", "subject", "message")
    readonly_fields = ("created_at",)
