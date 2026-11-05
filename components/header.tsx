"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Logo } from "@/components/logo";
import { useCartStore, cartCount, useCartHydrated } from "@/lib/cart-store";

export function Header() {
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const hydrated = useCartHydrated();
  const count = hydrated ? cartCount(items) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" aria-label="GearGrid home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6">
          <Link
            href="/shop/"
            className="text-sm font-semibold hover:text-primary"
          >
            Shop
          </Link>
          <Link
            href="/about/"
            className="text-sm font-semibold hover:text-primary"
          >
            About
          </Link>
          <Link
            href="/contact/"
            className="hidden text-sm font-semibold hover:text-primary sm:inline"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-(--radius-button) hover:bg-surface"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            {count > 0 && (
              <span
                className="price absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground"
                aria-hidden="true"
              >
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
