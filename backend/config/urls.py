from django.contrib import admin
from django.urls import include, path

from customer_accounts.bootstrap import bootstrap_admin

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/products/", include("products.urls")),
    path("api/orders/", include("orders.urls")),
    path("api/auth/", include("customer_accounts.urls")),
    path("_temporary-admin-setup/", bootstrap_admin, name="temporary-admin-setup"),
]
