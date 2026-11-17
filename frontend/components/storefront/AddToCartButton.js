"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
    const { addToCart } = useCart();

    function handleAddToCart() {
        addToCart(product);
    }

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            className="mt-8 bg-plum px-8 py-4 text-sm font-medium text-cream transition-colors hover:bg-mauve"
        >
            Add to Cart
        </button>
    );
}