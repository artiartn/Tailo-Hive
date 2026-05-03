import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MOCK_PRODUCTS } from "@/data/mockData";

interface WishlistItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  original_price: number;
  image: string;
  rating: number;
  review_count: number;
  discount_pct: number;
}

interface WishlistContextType {
  items: WishlistItem[];
  isWishlisted: (id: string) => boolean;
  toggle: (product: WishlistItem) => void;
  remove: (id: string) => void;
  count: number;
}

const WishlistContext = createContext<WishlistContextType>({
  items: [],
  isWishlisted: () => false,
  toggle: () => {},
  remove: () => {},
  count: 0,
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(
    MOCK_PRODUCTS.filter((p) => p.is_wishlisted).map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      price: p.price,
      original_price: p.original_price,
      image: p.images[0],
      rating: p.rating,
      review_count: p.review_count,
      discount_pct: p.discount_pct,
    }))
  );

  useEffect(() => {
    AsyncStorage.getItem("wishlist_items").then((data) => {
      if (data) {
        try { setItems(JSON.parse(data)); } catch {}
      }
    }).catch(() => {});
  }, []);

  const persist = useCallback((newItems: WishlistItem[]) => {
    AsyncStorage.setItem("wishlist_items", JSON.stringify(newItems)).catch(() => {});
  }, []);

  const isWishlisted = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  const toggle = useCallback((product: WishlistItem) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      const next = exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
      persist(next);
      return next;
    });
  }, [persist]);

  const remove = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      persist(next);
      return next;
    });
  }, [persist]);

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggle, remove, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
