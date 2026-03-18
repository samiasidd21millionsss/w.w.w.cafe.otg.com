import React, { createContext, useContext, useState, useCallback } from "react";
import { MenuItem } from "@/data/menu";

export interface CartItem {
  item: MenuItem;
  quantity: number;
  crustOption?: "thin" | "wheat";
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: MenuItem, quantity: number, crustOption?: "thin" | "wheat") => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  lastOrder: CartItem[] | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<CartItem[] | null>(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => {
    const crustExtra = item.crustOption === "wheat" ? 100 : 0;
    return sum + (item.item.price + crustExtra) * item.quantity;
  }, 0);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (item: MenuItem, quantity: number, crustOption?: "thin" | "wheat") => {
      setCartItems((prev) => {
        const existing = prev.find(
          (ci) => ci.item.id === item.id && ci.crustOption === crustOption
        );
        if (existing) {
          return prev.map((ci) =>
            ci.item.id === item.id && ci.crustOption === crustOption
              ? { ...ci, quantity: ci.quantity + quantity }
              : ci
          );
        }
        return [...prev, { item, quantity, crustOption }];
      });
    },
    []
  );

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
    } else {
      setCartItems((prev) =>
        prev.map((ci) =>
          ci.item.id === itemId ? { ...ci, quantity } : ci
        )
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    if (cartItems.length > 0) {
      setLastOrder(cartItems);
    }
    setCartItems([]);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        lastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
