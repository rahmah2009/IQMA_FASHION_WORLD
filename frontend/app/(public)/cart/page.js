"use client";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cartItems } = useCart();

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
                        Review your selected pieces before proceeding
                        to checkout.
                    </p>
                </div>

                {/* Empty Cart */}
                {cartItems.length === 0 && (
                    <div className="mx-auto mt-16 max-w-2xl bg-cream px-8 py-16 text-center">
                        <h2 className="text-2xl font-semibold text-plum">
                            Your cart is empty
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-charcoal/70">
                            You haven't added any products yet.
                            Explore our collections and discover your next
                            favourite style.
                        </p>

                        <a
                            href="/collections"
                            className="mt-8 inline-block bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve"
                        >
                            Explore Collections
                        </a>
                    </div>
                )}

                {cartItems.length > 0 && (
                    <div className="mt-16 space-y-6">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-6 bg-cream p-6 sm:flex-row sm:items-center"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-32 w-32 object-cover"
                                />

                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold text-plum">
                                        {item.name}
                                    </h2>

                                    <p className="mt-2 text-sm text-charcoal/70">
                                        ₦{item.price.toLocaleString()}
                                    </p>

                                    <p className="mt-2 text-sm text-charcoal/70">
                                        Quantity: {item.quantity}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* Cart Subtotal */}
                        <div className="mt-10 border-t border-plum/20 pt-6 text-right">
                            <p className="text-sm text-charcoal/70">
                                Subtotal
                            </p>

                            <p className="mt-2 text-2xl font-semibold text-plum">
                                ₦{cartItems
                                    .reduce(
                                        (total, item) => total + item.price * item.quantity,
                                        0
                                    )
                                    .toLocaleString("en-NG")}
                            </p>

                            <p className="mt-3 text-xs text-charcoal/60">
                                Delivery fees are calculated separately based on your location.
                            </p>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}
