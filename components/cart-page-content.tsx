"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import {
  useCartStore,
  cartTotalCents,
  useCartHydrated,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/catalog";

export function CartPageContent() {
  const { items, setQty, removeItem } = useCartStore();
  const hydrated = useCartHydrated();

  if (!hydrated) return null;

  if (items.length === 0) {
    return (
      <div className="mt-12 flex flex-col items-center gap-3 text-center">
        <ShoppingCart className="h-12 w-12 text-muted" aria-hidden="true" />
        <p className="font-semibold">Your cart is empty</p>
        <Link
          href="/shop/"
          className="rounded-(--radius-button) bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-accent"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const total = cartTotalCents(items);

  return (
    <div className="mt-6 pb-8">
      <ul className="divide-y divide-border rounded-(--radius-card) bg-surface px-5 shadow-(--shadow-card)">
        {items.map((item) => (
          <li key={item.sku} className="flex gap-4 py-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-(--radius-input) border border-border bg-white">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="80px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${item.productSlug}/`}
                className="line-clamp-2 font-semibold hover:text-primary"
              >
                {item.name}
              </Link>
              {item.variantLabel && (
                <p className="mt-0.5 text-sm text-muted">{item.variantLabel}</p>
              )}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center rounded-(--radius-input) border border-border">
                  <button
                    type="button"
                    onClick={() => setQty(item.sku, item.qty - 1)}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center hover:bg-background"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="price w-10 text-center font-semibold">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(item.sku, item.qty + 1)}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center hover:bg-background"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <span className="price font-bold">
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
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center self-start rounded-(--radius-input) text-muted hover:bg-background hover:text-destructive"
              aria-label={`Remove ${item.name} from cart`}
            >
              <Trash2 className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card)">
        <div>
          <p className="text-sm text-muted">Total (incl. VAT)</p>
          <p className="price font-heading text-2xl font-bold">
            {formatPrice({ amount: total, currency: "EUR" })}
          </p>
        </div>
        <Link
          href="/checkout/"
          data-payment-integration="pending"
          className="rounded-(--radius-button) bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-accent"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
