"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface LineItem {
  /** Variant SKU when a variant is selected, otherwise product SKU. */
  sku: string;
  productSlug: string;
  name: string;
  variantLabel: string | null;
  priceCents: number;
  currency: string;
  qty: number;
  image: string;
}

interface CartState {
  items: LineItem[];
  drawerOpen: boolean;
  addItem: (item: Omit<LineItem, "qty">, qty?: number) => void;
  removeItem: (sku: string) => void;
  setQty: (sku: string, qty: number) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      drawerOpen: false,
      addItem: (item, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.sku === item.sku);
          const items = existing
            ? state.items.map((i) =>
                i.sku === item.sku ? { ...i, qty: i.qty + qty } : i,
              )
            : [...state.items, { ...item, qty }];
          return { items, drawerOpen: true };
        }),
      removeItem: (sku) =>
        set((state) => ({ items: state.items.filter((i) => i.sku !== sku) })),
      setQty: (sku, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.sku !== sku)
              : state.items.map((i) => (i.sku === sku ? { ...i, qty } : i)),
        })),
      clear: () => set({ items: [] }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    {
      name: "gg-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function cartTotalCents(items: LineItem[]): number {
  return items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
}

export function cartCount(items: LineItem[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

/**
 * Static-export-safe hydration guard: returns true after the persisted
 * state has been read on the client, so server-rendered HTML and the first
 * client render match.
 */
import { useEffect, useState } from "react";

export function useCartHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
