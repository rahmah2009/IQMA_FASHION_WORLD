"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";

const sampleOrders = [
    {
        id: 1,
        orderNumber: "IQMA-20261120-A123BC",
        date: "20 Nov 2026",
        total: 45000,
        deliveryFee: 2000,
        status: "processing",
        items: 2,

        products: [
            {
                id: 1,
                name: "Elegant Ankara Dress",
                price: 25000,
                quantity: 1,
            },
            {
                id: 2,
                name: "Classic Bubu Gown",
                price: 20000,
                quantity: 1,
            },
        ],
    },

    {
        id: 2,
        orderNumber: "IQMA-20261118-B456DE",
        date: "18 Nov 2026",
        total: 28000,
        deliveryFee: 2000,
        status: "delivered",
        items: 1,

        products: [
            {
                id: 3,
                name: "Classic Office Dress",
                price: 28000,
                quantity: 1,
            },
        ],
    },

    {
        id: 3,
        orderNumber: "IQMA-20261115-C789FG",
        date: "15 Nov 2026",
        total: 65000,
        deliveryFee: 5000,
        status: "shipped",
        items: 3,

        products: [
            {
                id: 4,
                name: "Luxury Lace Gown",
                price: 30000,
                quantity: 1,
            },
            {
                id: 5,
                name: "Elegant Kaftan",
                price: 20000,
                quantity: 1,
            },
            {
                id: 6,
                name: "Ankara Two-Piece",
                price: 15000,
                quantity: 1,
            },
        ],
    },
];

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

function OrderDetailsContent() {
    const params = useParams();
    const orderNumber = params.orderNumber;
    const order = sampleOrders.find(
        (item) => item.orderNumber === orderNumber
    );
    const subtotal = order
        ? order.products.reduce(
            (sum, product) => sum + product.price * product.quantity,
            0
        )
        : 0;

    if (!order) {
        return (
            <div className="rounded-2xl border border-cream bg-white px-5 py-12 text-center">
                <Package
                    size={36}
                    className="mx-auto text-mauve"
                />

                <h2 className="mt-4 text-xl font-semibold text-plum">
                    Order Not Found
                </h2>

                <p className="mt-2 text-sm text-charcoal/60">
                    We couldn't find an order with that number.
                </p>

                <Link
                    href="/account/orders"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white hover:bg-mauve"
                >
                    <ArrowLeft size={17} />
                    Back to Orders
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            <Link
                href="/account/orders"
                className="inline-flex items-center gap-2 text-sm text-mauve hover:text-plum"
            >
                <ArrowLeft size={17} />
                Back to Orders
            </Link>

            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
                    <Package size={23} />
                </div>

                <div>
                    <h2 className="text-2xl font-semibold text-plum">
                        Order Details
                    </h2>

                    <p className="mt-1 text-sm text-charcoal/60">
                        {orderNumber}
                    </p>
                </div>
            </div>

            {/* Order Summary */}
            <div className="rounded-2xl border border-cream bg-white p-5 sm:p-6">

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-xs text-charcoal/50">
                            Order Number
                        </p>

                        <h3 className="mt-1 font-semibold text-plum">
                            {order.orderNumber}
                        </h3>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}>
                        {order.status}
                    </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-5 border-t border-cream pt-5 sm:grid-cols-3">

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
            </div>

            {/* Ordered Items */}
            <section className="rounded-2xl border border-cream bg-white p-5 sm:p-6">

                <h3 className="text-lg font-semibold text-plum">
                    Ordered Items
                </h3>

                <div className="mt-5 space-y-4">

                    {order.products.map((product) => (
                        <div
                            key={product.id}
                            className="flex flex-wrap items-center justify-between gap-4 border-b border-cream pb-4 last:border-b-0 last:pb-0"
                        >

                            <div>
                                <h4 className="font-medium text-charcoal">
                                    {product.name}
                                </h4>

                                <p className="mt-1 text-sm text-charcoal/60">
                                    Quantity: {product.quantity}
                                </p>
                            </div>

                            <p className="font-semibold text-plum">
                                ₦{(product.price * product.quantity).toLocaleString("en-NG")}
                            </p>

                        </div>
                    ))}

                </div>
            </section>

        </div>
    );
}

export default function OrderDetailsPage() {
    return (
        <Suspense
            fallback={
                <div className="py-12 text-center text-sm text-charcoal/60">
                    Loading order details...
                </div>
            }
        >
            <OrderDetailsContent />
        </Suspense>
    );
}