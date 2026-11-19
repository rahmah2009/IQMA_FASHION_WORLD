
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="bg-background px-6 py-20 md:py-28">
            <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                {/* Hero Text */}
                <div>
                    <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                        IQMA Fashion World
                    </p>

                    <h1 className="max-w-xl text-5xl font-semibold leading-tight text-plum md:text-6xl">
                        Elegance is an expression of you.
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-charcoal/70">
                        Discover thoughtfully crafted fashion designed to make
                        every moment special.
                    </p>

                    <Link
                        href="/collections"
                        className="mt-8 inline-block bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve"
                    >
                        Explore Collections
                    </Link>
                </div>

                <div className="relative min-h-[420px] overflow-hidden bg-mauve/20">
                    <Image
                        src="/images/products/ready-to-wear-03.webp"
                        alt="Fashion from IQMA Fashion World"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
