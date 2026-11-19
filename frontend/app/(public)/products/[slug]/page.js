
import { products } from "@/constants/products";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/storefront/AddToCartButton";

// Generate product pages ahead of time
export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}
export const instant = false;

export default async function ProductDetailsPage({ params }) {
    const { slug } = await params;

    const product = products.find(
        (item) => item.slug === slug
    );

    if (!product) {
        notFound();
    }

    return (
        <section className="bg-background px-6 py-20 md:py-28">
            <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                <div className="relative aspect-[4/5] overflow-hidden bg-mauve/20">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

                <div>
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                        {product.category}
                    </p>

                    <h1 className="mt-4 text-3xl font-semibold text-plum md:text-5xl">
                        {product.name}
                    </h1>

                    <p className="mt-6 text-2xl font-semibold text-plum">
                        {product.price !== null
                            ? `₦${product.price.toLocaleString("en-NG")}`
                            : "Price available on enquiry"}                    </p>

                    <p className="mt-6 text-base leading-8 text-charcoal/70">
                        {product.description}
                    </p>

                    <p className="mt-5 text-sm font-medium text-mauve">
                        Nationwide delivery available across Nigeria.
                    </p>

                    <AddToCartButton product={product} />

                    <div className="mt-8">
                        <Link
                            href="/collections"
                            className="text-sm text-mauve hover:text-plum"
                        >
                            ← Back to Collections
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}