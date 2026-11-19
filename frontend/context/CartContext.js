
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    startTransition,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Restore saved cart
    useEffect(() => {
        let savedItems = [];

        try {
            const savedCart = localStorage.getItem("iqma_cart");

            if (savedCart) {
                savedItems = JSON.parse(savedCart);

                if (!Array.isArray(savedItems)) {
                    savedItems = [];
                }
            }
        } catch (error) {
            console.error("Unable to restore cart:", error);
        }

        startTransition(() => {
            setCartItems(savedItems);
            setIsLoaded(true);
        });
    }, []);

    // Persist cart changes
    useEffect(() => {
        if (!isLoaded) return;

        localStorage.setItem(
            "iqma_cart",
            JSON.stringify(cartItems)
        );
    }, [cartItems, isLoaded]);

    function addToCart(product) {
        setCartItems((previousItems) => {
            const existingItem = previousItems.find(
                (item) => item.id === product.id
            );

            if (existingItem) {
                return previousItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousItems,
                { ...product, quantity: 1 },
            ];
        });
    }

    function updateQuantity(id, change) {
        setCartItems((previousItems) =>
            previousItems
                .map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity + change,
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    function removeFromCart(id) {
        setCartItems((previousItems) =>
            previousItems.filter((item) => item.id !== id)
        );
    }

    function clearCart() {
        setCartItems([]);
    }

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}
