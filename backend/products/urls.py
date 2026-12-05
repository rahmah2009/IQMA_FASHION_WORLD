from django.urls import path

from .views import CategoryListView, ProductDetailView, ProductListView

urlpatterns = [
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("", ProductListView.as_view(), name="product-list"),
    # Product slugs may contain '&' (e.g. joggers&top-01), so use str rather than slug.
    path("<str:slug>/", ProductDetailView.as_view(), name="product-detail"),
]
