import { createContext, useState, useEffect } from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {//הילדים זה הדפים שיכולים לגשת לנתונים של העגלה הם מוגדרים באפ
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
                (item) => item.productId === product.id && item.size === size && item.color === color
            );
            if (existing) {
                const updatedItems = [...prev];
                updatedItems[updatedItems.indexOf(existing)].quantity += quantity;
                return updatedItems;
            } else {
                return [...prev, { ...product, size, color, quantity }];
            }
        });
    };

    const removeFromCart = (productId, size, color) => {
        setCartItems((prev) =>
            prev.filter((item) => !(item.productId === productId && item.size === size && item.color === color))
        );
    };

    const updateQuantity = (productId, size, color, quantity) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.productId === productId && item.size === size && item.color === color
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