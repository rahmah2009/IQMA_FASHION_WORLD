import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-plum px-6 py-12 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-semibold tracking-widest">
            IQMA
          </h2>
          <p className="mt-3 text-sm text-cream/70">
            Elegance in Every Stitch.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-champagne">
            Explore
          </h3>

          <div className="flex flex-col gap-3 text-sm text-cream/80">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-champagne">
            Get in touch
          </h3>

          <p className="text-sm text-cream/80">
            Follow IQMA Fashion World for new styles and updates.
          </p>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-cream/20 pt-6 text-center text-xs text-cream/60">
        <p>© 2026 IQMA Fashion World. All rights reserved.</p>
        <Link href="/admin" className="mt-2 inline-block text-cream/40 transition-colors hover:text-cream/70">
          Staff access
        </Link>
      </div>
    </footer>
  );
}
