import { useState, useContext, createContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedItems = JSON.parse(localStorage.getItem('items'));
        return savedItems || [];
    });
    useEffect(() => {
        localStorage.setItem('items', JSON.stringify(cart));
    })
    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) => 
                    item.id === product.id 
                        ? { ...item, qty: item.qty + 1 } 
                        : item
                );
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };
    const deleteItem = (item) => {
        if (window.confirm("Are you sure you want to delete this selected item?")) {
            setCart((prev) => prev.filter((prod) => prod.id !== item.id));
        }
    };

    const clearCart = () => {
        if (window.confirm("Are you sure you want to clear all selected items?")) {
            setCart([]);
        }
    };

    const getTotalPrice = (item) => {
        return (item.price * item.qty).toFixed(2);
    };

    const getCartTotal = () => {
        return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    };

    const getTotalItems = () => {
        return cart.reduce((sum, item) => sum + item.qty, 0);
    };

    const getUniqueItemCount = () => {
        return cart.length;
    };

    return (
        <CartContext.Provider 
            value={{
                cart,
                addToCart,
                clearCart,
                deleteItem,
                getTotalPrice,
                getCartTotal,
                getTotalItems,
                getUniqueItemCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};