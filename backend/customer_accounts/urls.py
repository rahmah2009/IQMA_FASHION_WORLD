from django.urls import path

from .staff_views import (
    AcceptStaffInvitationView,
    StaffAccountStatusView,
    StaffInvitationRevokeView,
    StaffManagementView,
)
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
    path("staff/", StaffManagementView.as_view(), name="staff-management"),
    path("staff/invitations/<int:pk>/revoke/", StaffInvitationRevokeView.as_view(), name="staff-invitation-revoke"),
    path("staff/<int:pk>/status/", StaffAccountStatusView.as_view(), name="staff-account-status"),
    path("staff/accept-invite/", AcceptStaffInvitationView.as_view(), name="staff-accept-invitation"),
]
