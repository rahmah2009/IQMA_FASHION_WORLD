
from django.urls import path

from .views import (
    CustomerRegistrationView,
    CustomerLoginView,
)

urlpatterns = [
    path(
        "register/",
        CustomerRegistrationView.as_view(),
        name="customer-register",
    ),
    path(
        "login/",
        CustomerLoginView.as_view(),
        name="customer-login",
    ),
]

# c75d256ad319f34350cf48cb0af85e83f6a8d087