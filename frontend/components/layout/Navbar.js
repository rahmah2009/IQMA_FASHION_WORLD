
"use client";

import { useState } from "react";
import Link from "next/link";
import { UserRound } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Collections", href: "/collections" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-plum/10 bg-background">

      {/* Moving Announcement Bar */}
      <div className="overflow-hidden bg-plum py-3 text-cream">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[1, 2].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">
                🇳🇬 Nationwide delivery available across Nigeria
              </span>

              <span className="text-champagne">✦</span>

              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">
                Delivery fees apply and vary by destination
              </span>

              <span className="text-champagne">✦</span>

              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">
                Discover elegant ready-to-wear collections
              </span>

              <span className="text-champagne">✦</span>

              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">
                Custom designs available — contact us for enquiries
              </span>

              <span className="text-champagne">✦</span>

              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">
                Follow IQMA Fashion World on Instagram and TikTok
              </span>

              <span className="mx-8 text-champagne">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-semibold tracking-[0.15em] text-plum"
        >
          IQMA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-charcoal transition-colors hover:text-mauve"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Account and Cart */}
        <div className="hidden items-center gap-6 md:flex">

          <Link
            href="/account"
            className="flex items-center gap-2 text-sm font-medium text-plum transition-colors hover:text-mauve"
          >
            <UserRound size={18} />
            My Account
          </Link>

          <Link
            href="/cart"
            className="text-sm font-medium text-plum transition-colors hover:text-mauve"
          >
            Cart
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="h-0.5 w-6 bg-plum" />
          <span className="h-0.5 w-6 bg-plum" />
          <span className="h-0.5 w-6 bg-plum" />
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-plum/10 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-charcoal transition-colors hover:text-mauve"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Account Link */}
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-sm font-medium text-plum"
            >
              <UserRound size={18} />
              My Account
            </Link>

            {/* Mobile Cart Link */}
            <Link
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-plum"
            >
              Cart
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

nnn