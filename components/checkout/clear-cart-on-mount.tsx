"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/cart-store";

/** Clears the cart once on mount - used by the checkout success page. */
export function ClearCartOnMount() {
  const clear = useCartStore((s) => s.clear);
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
