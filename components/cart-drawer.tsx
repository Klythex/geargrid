"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { X, Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import {
  useCartStore,
  cartTotalCents,
  useCartHydrated,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/catalog";

export function CartDrawer() {
  const { items, drawerOpen, closeDrawer, setQty, removeItem } = useCartStore();
  const hydrated = useCartHydrated();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape; move focus into the panel when opened
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  if (!hydrated || !drawerOpen) return null;

  const total = cartTotalCents(items);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-black/50"
        onClick={closeDrawer}
        aria-label="Close cart"
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-surface shadow-(--shadow-modal) outline-none"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-heading text-lg font-bold">Your cart</h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-(--radius-button) hover:bg-background"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-5 text-center">
            <ShoppingCart className="h-10 w-10 text-muted" aria-hidden="true" />
            <p className="font-semibold">Your cart is empty</p>
            <Link
              href="/shop/"
              onClick={closeDrawer}
              className="text-sm font-semibold text-accent hover:underline"
            >
              Browse the catalog
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.sku} className="flex gap-3 py-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-(--radius-input) border border-border bg-white">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${item.productSlug}/`}
                      onClick={closeDrawer}
                      className="line-clamp-2 text-sm font-semibold hover:text-primary"
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel && (
                      <p className="mt-0.5 text-xs text-muted">
                        {item.variantLabel}
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-(--radius-input) border border-border">
                        <button
                          type="button"
                          onClick={() => setQty(item.sku, item.qty - 1)}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-background"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="price w-8 text-center text-sm font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.sku, item.qty + 1)}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-background"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="price text-sm font-bold">
                        {formatPrice({
                          amount: item.priceCents * item.qty,
                          currency: item.currency,
                        })}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.sku)}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center self-start rounded-(--radius-input) text-muted hover:bg-background hover:text-destructive"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-5 py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted">Total (incl. VAT)</span>
                <span className="price font-heading text-lg font-bold">
                  {formatPrice({ amount: total, currency: "EUR" })}
                </span>
              </div>
              <Link
                href="/checkout/"
                onClick={closeDrawer}
                data-payment-integration="pending"
                className="block w-full rounded-(--radius-button) bg-primary py-3 text-center font-semibold text-primary-foreground hover:bg-accent"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
