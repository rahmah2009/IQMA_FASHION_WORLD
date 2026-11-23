"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Package,
    ShoppingBag,
    ArrowRight,
    Eye,
} from "lucide-react";

const sampleOrders = [
    {
        id: 1,
        orderNumber: "IQMA-20261120-A123BC",
        date: "20 Nov 2026",
        total: 45000,
        status: "processing",
        items: 2,
    },
    {
        id: 2,
        orderNumber: "IQMA-20261118-B456DE",
        date: "18 Nov 2026",
        total: 28000,
        status: "delivered",
        items: 1,
    },
    {
        id: 3,
        orderNumber: "IQMA-20261115-C789FG",
        date: "15 Nov 2026",
        total: 65000,
        status: "shipped",
        items: 3,
    },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState(sampleOrders);

    function getStatusStyle(status) {
        const styles = {
            received: "bg-blue-100 text-blue-700",
            processing: "bg-yellow-100 text-yellow-700",
            shipped: "bg-purple-100 text-purple-700",
            delivered: "bg-green-100 text-green-700",
            cancelled: "bg-red-100 text-red-700",
        };

        return styles[status] || "bg-cream text-charcoal";
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                    <Package size={23} />
                </div>

                <div>
                    <h2 className="text-2xl font-semibold text-plum">
                        My Orders
                    </h2>

                    <p className="mt-1 text-sm text-charcoal/60">
                        View and track your purchases.
                    </p>
                </div>
            </div>

            {/* Orders List */}
            <section className="space-y-4">

                {orders.length === 0 ? (
                    <div className="rounded-2xl border border-cream bg-white px-5 py-12 text-center">
                        <ShoppingBag
                            size={36}
                            className="mx-auto text-mauve"
                        />

                        <h3 className="mt-4 font-semibold text-plum">
                            No orders yet
                        </h3>

                        <p className="mt-2 text-sm text-charcoal/60">
                            Your purchases will appear here.
                        </p>

                        <Link
                            href="/collections"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve"
                        >
                            Start Shopping
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                ) : (
                    orders.map((order) => (
                        <article
                            key={order.id}
                            className="rounded-2xl border border-cream bg-white p-5 sm:p-6"
                        >
                            {/* Order Header */}
                            <div className="flex flex-wrap items-start justify-between gap-4">

                                <div>
                                    <p className="text-xs text-charcoal/50">
                                        Order Number
                                    </p>

                                    <h3 className="mt-1 font-semibold text-plum">
                                        {order.orderNumber}
                                    </h3>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}
                                >
                                    {order.status}
                                </span>

                            </div>

                            {/* Order Information */}
                            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-cream pt-5 sm:grid-cols-3">

                                <div>
                                    <p className="text-xs text-charcoal/50">
                                        Order Date
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-charcoal">
                                        {order.date}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-charcoal/50">
                                        Items
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-charcoal">
                                        {order.items}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-charcoal/50">
                                        Total Amount
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-plum">
                                        ₦{order.total.toLocaleString("en-NG")}
                                    </p>
                                </div>

                            </div>

                            {/* Order Details Link */}
                            <div className="mt-5 flex justify-end border-t border-cream pt-4">
                                <Link
                                    href={`/account/orders/${order.orderNumber}`}
                                    className="inline-flex items-center gap-2 text-sm font-medium text-mauve transition hover:text-plum"
                                >
                                    <Eye size={17} />
                                    View Details
                                </Link>
                            </div>

                        </article>
                    ))
                )}

            </section>
        </div>
    );
}