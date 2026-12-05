from django.urls import path

from .admin_api import AdminCategoryListView, AdminProductDetailView, AdminProductListView
from .views import CategoryListView, ProductDetailView, ProductListView

urlpatterns = [
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("admin/categories/", AdminCategoryListView.as_view(), name="admin-category-list"),
    path("admin/", AdminProductListView.as_view(), name="admin-product-list"),
    path("admin/<int:pk>/", AdminProductDetailView.as_view(), name="admin-product-detail"),
    path("", ProductListView.as_view(), name="product-list"),
    # Product slugs may contain '&' (e.g. joggers&top-01), so use str rather than slug.
    path("<str:slug>/", ProductDetailView.as_view(), name="product-detail"),
]
