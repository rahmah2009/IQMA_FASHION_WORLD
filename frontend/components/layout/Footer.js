import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-plum px-6 py-12 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-widest">IQMA</h2>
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

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center gap-3 border-t border-cream/20 pt-6 text-center">
        <p className="text-xs text-cream/60">
          © 2026 IQMA Fashion World. All rights reserved.
        </p>
        <Link
          href="/staff/login"
          className="rounded-full border border-cream/30 px-3 py-1 text-xs text-cream/75 transition-colors hover:border-champagne hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
          aria-label="Staff access"
        >
          Staff access
        </Link>
      </div>
    </footer>
  );
}
