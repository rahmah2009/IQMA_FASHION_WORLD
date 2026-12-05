
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const {
        cartItems,
        updateQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    const [deliveryLocation, setDeliveryLocation] = useState("ilorin");

    const allPricesConfirmed = cartItems.every(
        (item) => typeof item.price === "number"
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + (item.price || 0) * item.quantity,
        0
    );

    const deliveryFee = {
        ilorin: 2000,
        nigeria: 5000,
        international: null,
    }[deliveryLocation];

    const total = subtotal + (deliveryFee ?? 0);

    const formatPrice = (price) =>
        `₦${price.toLocaleString("en-NG")}`;

    return (
        <section className="min-h-screen bg-background px-6 py-20 md:py-28">
            <div className="mx-auto max-w-7xl">

                <div className="text-center">
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-mauve">
                        Your Selection
                    </p>

                    <h1 className="mt-4 text-4xl font-semibold text-plum md:text-5xl">
                        Shopping Cart
                    </h1>

                    <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-charcoal/70">
                        Review your selected pieces before proceeding to checkout.
                    </p>
                </div>

                {cartItems.length === 0 && (
                    <div className="mx-auto mt-16 max-w-2xl bg-cream px-8 py-16 text-center">
                        <h2 className="text-2xl font-semibold text-plum">
                            Your cart is empty
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-charcoal/70">
                            You haven&apos;t added any products yet.
                            Explore our collections and discover your next
                            favourite style.
                        </p>

                        <Link
                            href="/collections"
                            className="mt-8 inline-block bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve"
                        >
                            Explore Collections
                        </Link>
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="mt-16 space-y-6">

                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-6 bg-cream p-6 sm:flex-row sm:items-center"
                            >
                                <div className="relative h-32 w-32 shrink-0 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="128px"
                                        className="object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold text-plum">
                                        {item.name}
                                    </h2>

                                    <p className="mt-2 text-sm text-charcoal/70">
                                        {typeof item.price === "number"
                                            ? formatPrice(item.price)
                                            : "Price available on enquiry"}
                                    </p>

                                    <div className="mt-4 flex items-center gap-4">
                                        <span className="text-sm text-charcoal/70">
                                            Quantity:
                                        </span>

                                        <div className="flex items-center border border-plum/20">
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="px-3 py-2 text-plum transition-colors hover:bg-plum hover:text-cream"
                                                aria-label={`Decrease quantity of ${item.name}`}
                                            >
                                                −
                                            </button>

                                            <span className="min-w-10 text-center text-sm font-medium text-plum">
                                                {item.quantity}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="px-3 py-2 text-plum transition-colors hover:bg-plum hover:text-cream"
                                                aria-label={`Increase quantity of ${item.name}`}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(item.id)}
                                        className="mt-4 text-sm text-mauve underline underline-offset-4 transition-colors hover:text-plum"
                                    >
                                        Remove item
                                    </button>
                                </div>

                                <div className="sm:text-right">
                                    <p className="text-xs uppercase tracking-wider text-charcoal/50">
                                        Item total
                                    </p>

                                    <p className="mt-2 font-semibold text-plum">
                                        {typeof item.price === "number"
                                            ? formatPrice(item.price * item.quantity)
                                            : "Price on enquiry"}
                                    </p>
                                </div>
                            </div>
                        ))}

                        <div className="mt-10 border-t border-plum/20 pt-6">

                            <div className="ml-auto max-w-md space-y-5">

                                <div>
                                    <label
                                        htmlFor="delivery-location"
                                        className="block text-sm font-medium text-plum"
                                    >
                                        Delivery Location
                                    </label>

                                    <select
                                        id="delivery-location"
                                        value={deliveryLocation}
                                        onChange={(event) =>
                                            setDeliveryLocation(event.target.value)
                                        }
                                        className="mt-2 w-full border border-plum/20 bg-cream px-4 py-3 text-sm text-charcoal outline-none focus:border-plum"
                                    >
                                        <option value="ilorin">
                                            Within Ilorin
                                        </option>

                                        <option value="nigeria">
                                            Outside Ilorin (Within Nigeria)
                                        </option>

                                        <option value="international">
                                            Outside Nigeria
                                        </option>
                                    </select>
                                </div>

                                <div className="flex justify-between text-sm text-charcoal/70">
                                    <span>Subtotal</span>

                                    <span className="font-medium text-plum">
                                        {allPricesConfirmed
                                            ? formatPrice(subtotal)
                                            : "Price confirmation required"}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm text-charcoal/70">
                                    <span>Delivery Fee</span>

                                    <span className="font-medium text-plum">
                                        {deliveryFee !== null
                                            ? formatPrice(deliveryFee)
                                            : "To be confirmed"}
                                    </span>
                                </div>

                                {deliveryLocation === "international" && (
                                    <p className="text-xs leading-6 text-mauve">
                                        International delivery fees depend on
                                        your destination. Please contact IQMA
                                        for a delivery quote.
                                    </p>
                                )}

                                <div className="border-t border-plum/20 pt-5">
                                    <div className="flex justify-between gap-4">
                                        <span className="font-semibold text-plum">
                                            Estimated Total
                                        </span>

                                        <span className="text-xl font-semibold text-plum">
                                            {allPricesConfirmed && deliveryFee !== null
                                                ? formatPrice(total)
                                                : "To be confirmed"}
                                        </span>
                                    </div>

                                    <p className="mt-3 text-xs leading-6 text-charcoal/60">
                                        Final order confirmation and any
                                        applicable delivery charges will be
                                        confirmed before payment.
                                    </p>
                                </div>

                                <div className="flex flex-wrap justify-end gap-4 pt-4">
                                    <Link
                                        href="/collections"
                                        className="inline-block border border-plum px-6 py-3 text-sm font-medium text-plum transition-colors hover:bg-plum hover:text-cream"
                                    >
                                        Continue Shopping
                                    </Link>

                                    <Link
                                        href="/checkout"
                                        className="inline-block bg-plum px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-mauve"
                                    >
                                        Proceed to Checkout
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={clearCart}
                                        className="inline-block border border-mauve px-6 py-3 text-sm font-medium text-mauve transition-colors hover:bg-mauve hover:text-cream"
                                    >
                                        Clear Cart
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}
