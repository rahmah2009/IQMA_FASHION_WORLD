
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    function handleAddToCart() {
        addToCart(product);
        setAdded(true);
    }

    return (
        <div className="mt-8 flex flex-col items-start gap-3">
            <button
                type="button"
                onClick={handleAddToCart}
                className="bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve"
            >
                {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>

            {added && (
                <Link
                    href="/cart"
                    className="text-sm font-medium text-plum underline underline-offset-4 transition-colors hover:text-mauve"
                >
                    View Cart →
                </Link>
            )}
        </div>
    );
}
