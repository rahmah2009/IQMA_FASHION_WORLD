
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import {
    LayoutDashboard,
    UserRound,
    MapPin,
    Ruler,
    Package,
    ShieldCheck,
    ChevronRight,
} from "lucide-react";

const navigation = [
    {
        label: "Overview",
        href: "/account",
        icon: LayoutDashboard,
    },
    {
        label: "My Profile",
        href: "/account/profile",
        icon: UserRound,
    },
    {
        label: "Saved Addresses",
        href: "/account/addresses",
        icon: MapPin,
    },
    {
        label: "My Measurements",
        href: "/account/measurements",
        icon: Ruler,
    },
    {
        label: "My Orders",
        href: "/account/orders",
        icon: Package,
    },
    {
        label: "Security",
        href: "/account/security",
        icon: ShieldCheck,
    },
];

function AccountNavigation() {
    const pathname = usePathname();

    return (
        <nav className="flex max-w-full min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-x-visible lg:pb-0">
            {navigation.map((item) => {
                const Icon = item.icon;

                const isActive =
                    item.href === "/account"
                        ? pathname === item.href
                        : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${isActive
                            ? "bg-plum text-white"
                            : "text-charcoal hover:bg-cream/60"
                            }`}
                    >
                        <span className="flex items-center gap-3">
                            <Icon size={18} className="shrink-0" />
                            {item.label}
                        </span>

                        {isActive && (
                            <ChevronRight size={16} className="shrink-0" />
                        )}
                    </Link>
                );
            })}
        </nav>
    );
}

export default function AccountLayout({ children }) {
    return (
        <main className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Page heading */}
                <div className="mb-10">
                    <Link
                        href="/"
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-plum/15 px-4 py-2 text-sm font-medium text-plum transition-colors hover:border-plum hover:bg-cream/50"
                    >
                        <span aria-hidden="true">←</span>
                        Back to Store
                    </Link>
                    <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-mauve">
                        IQMA Fashion World
                    </p>

                    <h1 className="text-3xl font-semibold text-plum sm:text-4xl">
                        My Account
                    </h1>

                    <p className="mt-2 text-sm text-charcoal/70">
                        Manage your personal information, orders and preferences.
                    </p>
                </div>

                <div className="grid min-w-0 gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">

                    {/* Sidebar */}
                    <aside className="h-fit min-w-0 rounded-2xl border border-cream bg-white p-4 shadow-sm">

                        <div className="mb-5 border-b border-cream px-3 pb-4">
                            <p className="font-semibold text-plum">
                                Account Menu
                            </p>

                            <p className="mt-1 text-xs text-charcoal/60">
                                Manage your account
                            </p>
                        </div>

                        <Suspense fallback={<div className="h-10" />}>
                            <AccountNavigation />
                        </Suspense>
                    </aside>

                    {/* Page content */}
                    <section className="min-w-0">
                        {children}
                    </section>

                </div>
            </div>
        </main>
    );
}
