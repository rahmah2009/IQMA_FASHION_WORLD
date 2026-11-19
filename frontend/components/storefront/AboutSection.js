
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="bg-background px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Brand Image */}
        <div className="relative min-h-[450px] overflow-hidden bg-mauve/20">
          <Image
            src="/images/products/ready-to-wear-09.webp"
            alt="A fashion design from IQMA Fashion World"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Brand Story */}
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-plum md:text-5xl">
            More Than Fashion,
            <span className="block">A Statement of Elegance.</span>
          </h2>

          <div className="mt-6 space-y-5 text-base leading-8 text-charcoal/70">
            <p>
              At IQMA Fashion World, we believe fashion is more
              than what you wear. It is a reflection of your
              personality, confidence and individuality.
            </p>

            <p>
              We celebrate style through thoughtfully selected
              ready-to-wear pieces and designs that allow every
              individual to express themselves with confidence.
            </p>

            <p>
              Our aim is to make every fashion experience
              memorable, combining style, comfort and elegance.
            </p>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-3 border-b border-plum pb-2 text-sm font-medium text-plum transition-colors hover:text-mauve"
          >
            Discover Our Story
            <span>→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
