from django.urls import path

from .admin_api import (
    AdminDashboardView, AdminMessageListView, AdminMessageReadView,
    AdminOrderListView, AdminOrderStatusView,
)
from .views import (
    ContactMessageCreateView, CreateOrderView, CustomerCancelOrderView,
    CustomerOrderHistoryView,
)

urlpatterns = [
    path("create/", CreateOrderView.as_view(), name="create-order"),
    path("my-orders/", CustomerOrderHistoryView.as_view(), name="my-orders"),
    path("my-orders/<int:pk>/cancel/", CustomerCancelOrderView.as_view(), name="customer-cancel-order"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-message"),
    path("admin/dashboard/", AdminDashboardView.as_view(), name="admin-dashboard"),
    path("admin/orders/", AdminOrderListView.as_view(), name="admin-order-list"),
    path("admin/orders/<int:pk>/status/", AdminOrderStatusView.as_view(), name="admin-order-status"),
    path("admin/messages/", AdminMessageListView.as_view(), name="admin-message-list"),
    path("admin/messages/<int:pk>/read/", AdminMessageReadView.as_view(), name="admin-message-read"),
]
