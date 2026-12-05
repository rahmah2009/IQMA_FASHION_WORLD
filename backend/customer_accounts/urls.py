from django.urls import path

from .views import (
    CustomerLoginView,
    CustomerLogoutView,
    CustomerMeView,
    CustomerRegistrationView,
)

urlpatterns = [
    path("register/", CustomerRegistrationView.as_view(), name="customer-register"),
    path("login/", CustomerLoginView.as_view(), name="customer-login"),
    path("me/", CustomerMeView.as_view(), name="customer-me"),
    path("logout/", CustomerLogoutView.as_view(), name="customer-logout"),
]
