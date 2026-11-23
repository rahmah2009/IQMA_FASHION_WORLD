
import Link from "next/link";
import {
    Package,
    Truck,
    CheckCircle2,
    Clock3,
    UserRound,
    MapPin,
    Ruler,
    ArrowRight,
} from "lucide-react";

const orderStats = [
    {
        label: "Total Orders",
        value: "0",
        icon: Package,
    },
    {
        label: "Processing",
        value: "0",
        icon: Clock3,
    },
    {
        label: "Shipped",
        value: "0",
        icon: Truck,
    },
    {
        label: "Delivered",
        value: "0",
        icon: CheckCircle2,
    },
];

const quickLinks = [
    {
        title: "My Profile",
        description: "Update your personal information.",
        href: "/account/profile",
        icon: UserRound,
    },
    {
        title: "Saved Addresses",
        description: "Manage your delivery addresses.",
        href: "/account/addresses",
        icon: MapPin,
    },
    {
        title: "My Measurements",
        description: "Manage your clothing measurements.",
        href: "/account/measurements",
        icon: Ruler,
    },
];

export default function AccountPage() {
    return (
        <div className="space-y-8">

            {/* Welcome */}
            <section className="rounded-2xl bg-plum p-7 text-white sm:p-9">
                <p className="text-sm uppercase tracking-[0.18em] text-white/70">
                    Customer Dashboard
                </p>

                <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                    Welcome to IQMA Fashion World
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                    Your personal space to manage your account, keep track of
                    your orders and make your shopping experience easier.
                </p>

                <Link
                    href="/collections"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-champagne px-5 py-3 text-sm font-medium text-charcoal transition hover:opacity-90"
                >
                    Explore Collections
                    <ArrowRight size={16} />
                </Link>
            </section>

            {/* Order statistics */}
            <section>
                <div className="mb-5">
                    <h2 className="text-xl font-semibold text-plum">
                        Order Overview
                    </h2>

                    <p className="mt-1 text-sm text-charcoal/60">
                        A quick look at your shopping activity.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">          {orderStats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-cream bg-white p-5"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream/60 text-plum">
                                <Icon size={20} />
                            </div>

                            <p className="mt-4 text-2xl font-semibold text-plum">
                                {stat.value}
                            </p>

                            <p className="mt-1 text-xs text-charcoal/60 sm:text-sm">
                                {stat.label}
                            </p>
                        </div>
                    );
                })}
                </div>
            </section>

            {/* Quick links */}
            <section>
                <h2 className="mb-5 text-xl font-semibold text-plum">
                    Manage Your Account
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {quickLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group rounded-2xl border border-cream bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream/60 text-plum">
                                        <Icon size={21} />
                                    </div>

                                    <ArrowRight
                                        size={18}
                                        className="text-mauve transition group-hover:translate-x-1"
                                    />
                                </div>

                                <h3 className="mt-5 font-semibold text-plum">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-charcoal/60">
                                    {item.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Recent orders */}
            <section className="rounded-2xl border border-cream bg-white p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-semibold text-plum">
                            Recent Orders
                        </h2>

                        <p className="mt-1 text-sm text-charcoal/60">
                            Your latest purchases will appear here.
                        </p>
                    </div>

                    <Link
                        href="/account/orders"
                        className="inline-flex items-center gap-2 text-sm font-medium text-plum hover:text-mauve"
                    >
                        View All
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="mt-7 rounded-xl bg-background px-5 py-10 text-center">
                    <Package
                        size={32}
                        className="mx-auto text-mauve"
                    />

                    <h3 className="mt-4 font-medium text-plum">
                        No orders yet
                    </h3>

                    <p className="mt-2 text-sm text-charcoal/60">
                        When you place an order, it will appear here.
                    </p>
                </div>
            </section>

        </div>
    );
}
