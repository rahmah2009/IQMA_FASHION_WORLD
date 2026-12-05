"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { products as localProducts } from "@/constants/products";
import { apiRequest, normaliseProduct } from "@/services/api";
import AddToCartButton from "@/components/storefront/AddToCartButton";

function ProductDetailsContent() {
  const params = useParams();
  const rawSlug = params.slug;
  const slug = (() => {
    try {
      return decodeURIComponent(rawSlug);
    } catch {
      return rawSlug;
    }
  })();
  const [product, setProduct] = useState(() => localProducts.find((item) => item.slug === slug) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest(`/api/products/${encodeURIComponent(slug)}/`)
      .then((data) => { if (active) setProduct(normaliseProduct(data)); })
      .catch(() => {
        if (active) setProduct(localProducts.find((item) => item.slug === slug) || null);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  if (loading && !product) {
    return <div className="px-6 py-32 text-center text-sm text-charcoal/60">Loading product...</div>;
  }

  if (!product) {
    return (
      <section className="px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold text-plum">Product not found</h1>
        <Link href="/collections" className="mt-6 inline-block text-sm text-mauve underline">Back to collections</Link>
      </section>
    );
  }

  return (
    <section className="bg-background px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-mauve/20">
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">{product.category}</p>
          <h1 className="mt-4 text-3xl font-semibold text-plum md:text-5xl">{product.name}</h1>
          <p className="mt-6 text-2xl font-semibold text-plum">
            {product.price !== null ? `₦${Number(product.price).toLocaleString("en-NG")}` : "Price available on enquiry"}
          </p>
          <p className="mt-6 text-base leading-8 text-charcoal/70">{product.description}</p>
          <p className="mt-5 text-sm font-medium text-mauve">Nationwide delivery available across Nigeria. Delivery fees apply.</p>
          <AddToCartButton product={product} />
          <div className="mt-8">
            <Link href="/collections" className="text-sm text-mauve hover:text-plum">← Back to Collections</Link>
          </div>
        </div>
      </div>
    </section>
  );
}


export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<div className="px-6 py-32 text-center text-sm text-charcoal/60">Loading product...</div>}>
      <ProductDetailsContent />
    </Suspense>
  );
}
