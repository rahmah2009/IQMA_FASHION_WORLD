
import Image from "next/image";
import Link from "next/link";

const collections = [
    {
        id: 1,
        name: "Ready to Wear",
        description: "Effortless fashion for everyday elegance.",
        image: "/images/products/ready-to-wear-01.webp",
    },
    {
        id: 2,
        name: "Custom Designs",
        description: "Fashion thoughtfully made for you.",
        image: "/images/products/ready-to-wear-02.webp",
    },
    {
        id: 3,
        name: "Joggers And Top",
        description: "Comfortable styles for relaxed, everyday wear.",
        image: "/images/products/joggers&top-01.webp",
    },
];

export default function FeaturedCollections() {
    return (
        <section className="bg-cream px-6 py-20 md:py-28">
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-12 text-center">
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                        Discover IQMA
                    </p>

                    <h2 className="mt-4 text-3xl font-semibold text-plum md:text-4xl">
                        Explore Our Collections
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-charcoal/70">
                        Discover styles created to celebrate individuality,
                        elegance and personal expression.
                    </p>
                </div>

                {/* Collection Cards */}
                <div className="grid gap-8 md:grid-cols-3">
                    {collections.map((collection) => (
                        <div key={collection.id} className="group">

                            {/* Collection Image */}
                            <Link
                                href={`/collections?category=${encodeURIComponent(collection.name)}`}
                                className="block"
                            >
                                <div className="relative aspect-[4/5] overflow-hidden bg-mauve/20">
                                    <Image
                                        src={collection.image}
                                        alt={collection.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            </Link>

                            {/* Collection Details */}
                            <div className="mt-5">
                                <h3 className="text-xl font-medium text-plum">
                                    {collection.name}
                                </h3>

                                <p className="mt-2 text-sm text-charcoal/70">
                                    {collection.description}
                                </p>

                                <Link
                                    href="/collections"
                                    className="mt-4 inline-block text-sm font-medium text-mauve transition-colors hover:text-plum"
                                >
                                    Explore Collection →
                                </Link>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
