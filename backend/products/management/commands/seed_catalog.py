import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils.text import slugify

from products.models import Category, Product


class Command(BaseCommand):
    help = "Create or update the 65 products currently displayed by the IQMA storefront."

    @transaction.atomic
    def handle(self, *args, **options):
        seed_file = Path(__file__).resolve().parents[2] / "catalog_seed.json"
        with seed_file.open(encoding="utf-8") as file:
            products = json.load(file)

        category_descriptions = {
            "Ready to Wear": "Ready-to-wear styles from IQMA Fashion World.",
            "Custom Designs": "Made-to-order and custom occasion designs.",
            "Joggers And Top": "Comfortable joggers and top sets.",
        }
        categories = {}
        for name, description in category_descriptions.items():
            category, _ = Category.objects.update_or_create(
                slug=slugify(name),
                defaults={"name": name, "description": description, "is_active": True},
            )
            categories[name] = category

        created = 0
        updated = 0
        for item in products:
            _, was_created = Product.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "name": item["name"],
                    "category": categories[item["category"]],
                    "description": item["description"],
                    "price": item["price"],
                    "image": item["image"],
                    "is_active": True,
                },
            )
            if was_created:
                created += 1
            else:
                updated += 1

        self.stdout.write(self.style.SUCCESS(
            f"IQMA catalogue ready: {created} created, {updated} updated."
        ))
