"use client";

import type { LineItem } from "@/lib/cart-store";

export interface CheckoutContact {
  name: string;
  email: string;
  phone: string;
}

export interface CheckoutDelivery {
  city: string;
  street: string;
  postalCode: string;
  country: "LV";
}

export interface CheckoutOrder {
  contact: CheckoutContact;
  delivery: CheckoutDelivery;
  items: LineItem[];
  totalCents: number;
  currency: string;
}

export interface CheckoutResult {
  status: "pending-integration";
}

/**
 * Payment integration placeholder.
 *
 * Deliberately a stub: no payment provider is wired up yet. The future
 * integration replaces ONLY the body of this function (see
 * .shop-builder/architecture.json -> payment_integration and the skill's
 * references/payment-integration-deferred.md). The CheckoutOrder and
 * LineItem shapes are stable contracts.
 *
 * Current behavior: resolves immediately; the checkout UI shows the
 * "Thank you for your order, we will contact you soon" modal and clears
 * the cart. Order data is NOT transmitted anywhere.
 */
export async function startCheckout(
  order: CheckoutOrder,
): Promise<CheckoutResult> {
  if (process.env.NODE_ENV !== "production") {
    // Dev-only visibility into the order payload the integration will receive.
    console.info("[checkout] payments not yet enabled; order payload:", order);
  }
  return { status: "pending-integration" };
}
