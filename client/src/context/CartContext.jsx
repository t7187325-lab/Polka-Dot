import { createContext, useState, useEffect } from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("cart")) || [];
        }
        catch {
            return [];
        };
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, size, color, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find(
                (item) =>
                    item.id === product.id &&
                    item.size === size &&
                    item.color === color
            );

            if (existing) {
                return prev.map((item) =>
                    item.id === product.id &&
                        item.size === size &&
                        item.color === color
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [
                ...prev,
                {
                    ...product,
                    product_id: product.id,   // ← חשוב
                    size,
                    color,
                    quantity
                }
            ];
        });
    };

    const removeFromCart = (productId, size, color) => {
        setCartItems((prev) =>
            prev.filter(
                (item) =>
                    !(
                        item.product_id === productId &&
                        item.size === size &&
                        item.color === color
                    )
            )
        );
    };

    const updateQuantity = (productId, size, color, quantity) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.product_id === productId &&
                    item.size === size &&
                    item.color === color
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    }

    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems }}>

            {children}
        </CartContext.Provider>
    );
}

export { CartContext, CartProvider };