from decimal import Decimal, InvalidOperation

from django.utils.text import slugify
from rest_framework import status
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, Product, ProductVariant


def product_payload(product):
    return {
        "id": product.id,
        "name": product.name,
        "slug": product.slug,
        "category": product.category.name,
        "category_id": product.category_id,
        "description": product.description,
        "price": str(product.price),
        "image": product.image,
        "is_active": product.is_active,
        "created_at": product.created_at,
        "updated_at": product.updated_at,
        "variants": [
            {
                "id": variant.id,
                "name": variant.name,
                "sku": variant.sku,
                "additional_price": str(variant.additional_price),
                "stock_quantity": variant.stock_quantity,
                "is_active": variant.is_active,
            }
            for variant in product.variants.all()
        ],
    }


class AdminProductListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        products = Product.objects.select_related("category").prefetch_related(
            "variants"
        ).order_by("name")
        search = request.query_params.get("search", "").strip()
        if search:
            products = products.filter(name__icontains=search)
        return Response([product_payload(item) for item in products[:300]])

    def post(self, request):
        data = request.data
        name = str(data.get("name", "")).strip()
        slug = str(data.get("slug", "")).strip() or slugify(name)
        description = str(data.get("description", "")).strip()
        image = str(data.get("image", "")).strip()
        category_id = data.get("category_id")

        if not name or not slug or not category_id:
            return Response(
                {"detail": "Product name, slug and category are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if Product.objects.filter(slug=slug).exists():
            return Response(
                {"detail": "A product with this slug already exists."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            price = Decimal(str(data.get("price", "")))
            category = Category.objects.get(pk=category_id)
        except (InvalidOperation, ValueError, TypeError):
            return Response(
                {"detail": "Enter a valid product price and category."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        except Category.DoesNotExist:
            return Response(
                {"detail": "Selected category does not exist."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if price < 0:
            return Response(
                {"detail": "Price cannot be negative."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        product = Product.objects.create(
            name=name,
            slug=slug,
            category=category,
            description=description,
            price=price,
            image=image,
            is_active=bool(data.get("is_active", True)),
        )
        return Response(product_payload(product), status=status.HTTP_201_CREATED)


class AdminProductDetailView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        product = Product.objects.select_related("category").prefetch_related(
            "variants"
        ).filter(pk=pk).first()
        if not product:
            return Response(
                {"detail": "Product not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        data = request.data
        if "name" in data:
            name = str(data["name"]).strip()
            if not name:
                return Response(
                    {"detail": "Product name cannot be empty."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            product.name = name
        if "description" in data:
            product.description = str(data["description"]).strip()
        if "image" in data:
            product.image = str(data["image"]).strip()
        if "is_active" in data:
            product.is_active = bool(data["is_active"])
        if "price" in data:
            try:
                price = Decimal(str(data["price"]))
            except (InvalidOperation, ValueError, TypeError):
                return Response(
                    {"detail": "Enter a valid product price."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            if price < 0:
                return Response(
                    {"detail": "Price cannot be negative."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            product.price = price
        if "category_id" in data:
            category = Category.objects.filter(pk=data["category_id"]).first()
            if not category:
                return Response(
                    {"detail": "Selected category does not exist."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            product.category = category

        product.save()
        return Response(product_payload(product))


class AdminCategoryListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        return Response([
            {"id": category.id, "name": category.name, "slug": category.slug}
            for category in Category.objects.order_by("name")
        ])
