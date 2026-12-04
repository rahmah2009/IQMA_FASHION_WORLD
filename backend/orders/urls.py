from django.urls import path

from .views import (
    ContactMessageCreateView,
    CreateOrderView,
    CustomerOrderHistoryView,
)

urlpatterns = [
    path("create/", CreateOrderView.as_view(), name="create-order"),
    path("my-orders/", CustomerOrderHistoryView.as_view(), name="my-orders"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-message"),
]
