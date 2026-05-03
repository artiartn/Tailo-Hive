import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface CartItem {
  id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  brand: string;
  price: number;
  quantity: number;
  variant?: string;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType>({
  items: [],
  itemCount: 0,
  total: 0,
  addItem: () => {},
  removeItem: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("cart_items").then((data) => {
      if (data) setItems(JSON.parse(data));
    }).catch(() => {});
  }, []);

  const persist = useCallback((newItems: CartItem[]) => {
    AsyncStorage.setItem("cart_items", JSON.stringify(newItems)).catch(() => {});
  }, []);

  const addItem = useCallback((item: Omit<CartItem, "id">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product_id === item.product_id && i.variant === item.variant);
      let next: CartItem[];
      if (existing) {
        next = prev.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        next = [...prev, { ...item, id: Date.now().toString() + Math.random().toString(36).substr(2, 9) }];
      }
      persist(next);
      return next;
    });
  }, [persist]);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      persist(next);
      return next;
    });
  }, [persist]);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) => {
      const next = quantity <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => i.id === id ? { ...i, quantity } : i);
      persist(next);
      return next;
    });
  }, [persist]);

  const clearCart = useCallback(() => {
    setItems([]);
    AsyncStorage.removeItem("cart_items").catch(() => {});
  }, []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, itemCount, total, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
