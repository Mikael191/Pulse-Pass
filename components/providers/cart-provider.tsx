"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cartSubtotal, type CartItem } from "@/lib/cart";

const CART_STORAGE_KEY = "pulsepass-cart-v1";

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotalCents: number;
  addItem: (item: CartItem) => void;
  updateQuantity: (eventId: string, quantity: number) => void;
  removeItem: (eventId: string) => void;
  clearCart: () => void;
  isHydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function readCartFromStorage() {
  if (typeof window === "undefined") {
    return [] as CartItem[];
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [] as CartItem[];
    }

    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) {
      return [] as CartItem[];
    }

    return parsed;
  } catch {
    return [] as CartItem[];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // We intentionally hydrate cart state from localStorage after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(readCartFromStorage());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, isHydrated]);

  const addItem = useCallback((item: CartItem) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.eventId === item.eventId);

      if (!existing) {
        return [...current, item];
      }

      return current.map((entry) =>
        entry.eventId === item.eventId
          ? { ...entry, quantity: Math.min(entry.quantity + item.quantity, 8) }
          : entry,
      );
    });
  }, []);

  const updateQuantity = useCallback((eventId: string, quantity: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.eventId === eventId
            ? {
                ...item,
                quantity: Math.min(Math.max(quantity, 1), 8),
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((eventId: string) => {
    setItems((current) => current.filter((item) => item.eventId !== eventId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

    return {
      items,
      totalItems,
      subtotalCents: cartSubtotal(items),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isHydrated,
    };
  }, [addItem, clearCart, isHydrated, items, removeItem, updateQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart deve ser usado dentro de CartProvider.");
  }

  return context;
}
