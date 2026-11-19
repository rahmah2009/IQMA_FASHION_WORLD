
import Link from "next/link";
import Image from "next/image";

const values = [
  {
    title: "Quality",
    description:
      "We value attention to detail and thoughtful craftsmanship in every piece.",
  },
  {
    title: "Elegance",
    description:
      "We celebrate timeless style and fashion that allows every individual to express themselves.",
  },
  {
    title: "Individuality",
    description:
      "We believe everyone deserves fashion that reflects their personality and unique taste.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-plum px-6 py-20 text-center md:py-28">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-champagne">
          Get to Know Us
        </p>

        <h1 className="mt-5 text-4xl font-semibold text-cream md:text-6xl">
          Our Story
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-cream/70">
          A passion for fashion, a love for elegance and a
          commitment to celebrating individuality.
        </p>
      </section>

      {/* Brand Story */}
      <section className="bg-background px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div className="relative aspect-[4/5] overflow-hidden bg-mauve/20">
            <Image
              src="/images/products/ready-to-wear-17.webp"
              alt="Fashion from IQMA Fashion World"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight text-plum md:text-4xl">
              Fashion That Speaks Your Style
            </h2>

            <div className="mt-6 space-y-5 text-base leading-8 text-charcoal/70">
              <p>
                Welcome to IQMA Fashion World, where fashion
                meets creativity, confidence and individuality.
              </p>

              <p>
                We believe that what you wear is more than
                clothing. It is a way to express your personality,
                celebrate your style and feel confident in every
                moment.
              </p>

              <p>
                From stylish ready-to-wear pieces to thoughtfully
                created designs, our goal is to make fashion
                enjoyable, expressive and accessible.
              </p>

              <p>
                At IQMA Fashion World, every style tells a story,
                and we would love to be part of yours.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-cream px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <div className="bg-background p-8 md:p-12">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
              Our Purpose
            </p>

            <h2 className="mt-4 text-3xl font-semibold text-plum">
              Our Mission
            </h2>

            <p className="mt-5 text-base leading-8 text-charcoal/70">
              To provide stylish and thoughtfully designed
              fashion that celebrates individuality, promotes
              confidence and makes every customer feel special.
            </p>
          </div>

          <div className="bg-plum p-8 md:p-12">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-champagne">
              Our Aspiration
            </p>

            <h2 className="mt-4 text-3xl font-semibold text-cream">
              Our Vision
            </h2>

            <p className="mt-5 text-base leading-8 text-cream/70">
              To grow into a recognised fashion brand known
              for elegance, creativity, quality and a memorable
              customer experience.
            </p>
          </div>

        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-background px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
              What We Stand For
            </p>

            <h2 className="mt-4 text-3xl font-semibold text-plum md:text-4xl">
              The Values Behind IQMA
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="border border-plum/10 p-8 transition-colors hover:border-mauve"
              >
                <h3 className="text-xl font-semibold text-plum">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-charcoal/70">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-plum px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold text-cream md:text-4xl">
          Discover Your Style
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-cream/70">
          Explore our collections and find styles that
          celebrate your individuality.
        </p>

        <Link
          href="/collections"
          className="mt-8 inline-block bg-champagne px-8 py-4 text-sm font-medium text-plum transition-colors hover:bg-cream"
        >
          Explore Collections
        </Link>
      </section>
    </>
  );
}
