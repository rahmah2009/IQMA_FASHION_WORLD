"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { products as localProducts } from "@/constants/products";
import { apiRequest, normaliseProduct } from "@/services/api";

const categories = ["All Products", "Ready to Wear", "Custom Designs", "Joggers And Top"];

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [products, setProducts] = useState(localProducts);
  const [source, setSource] = useState("local");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    if (requestedCategory && categories.includes(requestedCategory)) {
      setActiveCategory(requestedCategory);
    }

    let active = true;
    apiRequest("/api/products/")
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        setProducts(data.map(normaliseProduct));
        setSource("api");
      })
      .catch(() => {
        // Keep the existing catalogue visible while the backend is being configured.
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = activeCategory === "All Products" || product.category === activeCategory;
    const searchMatch = !search || product.name.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [products, activeCategory, search]);

  return (
    <section className="bg-background px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">Explore IQMA</p>
          <h1 className="mt-4 text-4xl font-semibold text-plum md:text-5xl">Our Collections</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-charcoal/70">
            Discover styles that combine comfort, creativity and elegance.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-md">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input id="product-search" value={search} onChange={(event) => setSearch(event.target.value)}
            placeholder="Search our collections..." className="w-full border border-plum/20 bg-cream px-5 py-3 text-sm outline-none focus:border-plum" />
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setActiveCategory(category)}
              className={`border px-6 py-3 text-sm transition-colors ${activeCategory === category ? "border-plum bg-plum text-cream" : "border-plum/20 text-plum hover:bg-plum hover:text-cream"}`}>
              {category}
            </button>
          ))}
        </div>

        {loading && <p className="mt-8 text-center text-sm text-charcoal/60">Loading the latest collection...</p>}

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group">
              <Link href={`/products/${product.slug}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-mauve/20">
                  <Image src={product.image} alt={product.name} fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-4 left-4 bg-background/90 px-4 py-2 text-xs font-medium uppercase tracking-wider text-plum">{product.category}</span>
                </div>
              </Link>
              <div className="mt-5">
                <p className="text-xs uppercase tracking-widest text-mauve">{product.category}</p>
                <h2 className="mt-2 text-lg font-medium text-plum">{product.name}</h2>
                <p className="mt-2 text-sm text-charcoal/70">{product.description}</p>
                <p className="mt-3 font-semibold text-plum">
                  {product.price !== null ? `₦${Number(product.price).toLocaleString("en-NG")}` : "Price available on enquiry"}
                </p>
                <Link href={`/products/${product.slug}`} className="mt-5 inline-block border-b border-plum pb-1 text-sm font-medium text-plum transition-colors hover:text-mauve">View Details</Link>
              </div>
            </article>
          ))}
        </div>

        {!loading && filteredProducts.length === 0 && (
          <p className="mt-16 text-center text-charcoal/60">No products match your search.</p>
        )}
      </div>
    </section>
  );
}
