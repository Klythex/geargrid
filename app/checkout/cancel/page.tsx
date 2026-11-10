import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Checkout cancelled",
  robots: { index: false },
};

// Shell page: the future payment provider redirects here when the
// shopper cancels. The cart is intentionally left untouched.
export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 pt-20 text-center">
      <Info className="h-16 w-16 text-muted" aria-hidden="true" />
      <h1 className="mt-5 font-heading text-3xl font-bold">
        Checkout cancelled
      </h1>
      <p className="mt-3 text-muted">
        No charge was made. Your cart is still here whenever you are ready.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/cart/"
          className="rounded-(--radius-button) bg-primary px-8 py-3 font-semibold text-primary-foreground hover:bg-accent"
        >
          Back to cart
        </Link>
        <Link
          href="/shop/"
          className="rounded-(--radius-button) border border-border bg-surface px-8 py-3 font-semibold hover:bg-background"
        >
          Keep shopping
        </Link>
      </div>
    </div>
  );
}
