from django.contrib import admin
from .models import (
    Order,
    OrderItem,
    CancellationRequest,
    OrderStatusHistory,
)


admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(CancellationRequest)
admin.site.register(OrderStatusHistory)