"use client";

import { useEffect, useState } from "react";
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
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const syncAuth = () => setSignedIn(Boolean(localStorage.getItem("iqma_token")));
    syncAuth();
    window.addEventListener("iqma-auth-changed", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("iqma-auth-changed", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const accountLink = (
    <Link href={signedIn ? "/account" : "/login"} onClick={() => setMenuOpen(false)}
      className="flex items-center gap-2 text-sm font-medium text-plum transition-colors hover:text-mauve">
      <UserRound size={18} />
      {signedIn ? "My Account" : "Sign in"}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-plum/10 bg-background">
      <div className="overflow-hidden bg-plum py-3 text-cream">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[1, 2].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">🇳🇬 Nationwide delivery available across Nigeria</span>
              <span className="text-champagne">✦</span>
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">Delivery fees apply and vary by destination</span>
              <span className="text-champagne">✦</span>
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">Discover elegant ready-to-wear collections</span>
              <span className="text-champagne">✦</span>
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">Custom designs available — contact us for enquiries</span>
              <span className="text-champagne">✦</span>
              <span className="mx-8 text-xs font-medium tracking-wide md:text-sm">Follow IQMA Fashion World on Instagram and TikTok</span>
              <span className="mx-8 text-champagne">✦</span>
            </div>
          ))}
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-semibold tracking-[0.15em] text-plum">IQMA</Link>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => <Link key={link.href} href={link.href} className="text-sm text-charcoal transition-colors hover:text-mauve">{link.label}</Link>)}
        </div>
        <div className="hidden items-center gap-6 md:flex">
          {accountLink}
          <Link href="/cart" className="text-sm font-medium text-plum transition-colors hover:text-mauve">Cart</Link>
        </div>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen} className="flex flex-col gap-1.5 md:hidden">
          <span className="h-0.5 w-6 bg-plum" />
          <span className="h-0.5 w-6 bg-plum" />
          <span className="h-0.5 w-6 bg-plum" />
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-plum/10 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="text-sm text-charcoal transition-colors hover:text-mauve">{link.label}</Link>)}
            {accountLink}
            <Link href="/cart" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-plum">Cart</Link>
          </div>
        </div>
      )}
    </header>
  );
}
