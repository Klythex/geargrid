import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ClearCartOnMount } from "@/components/checkout/clear-cart-on-mount";

export const metadata: Metadata = {
  title: "Order complete",
  robots: { index: false },
};

// Shell page: the future payment provider redirects here after a
// successful payment. Cart is cleared on mount.
export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 pt-20 text-center">
      <ClearCartOnMount />
      <CheckCircle2 className="h-16 w-16 text-success" aria-hidden="true" />
      <h1 className="mt-5 font-heading text-3xl font-bold">
        Payment received
      </h1>
      <p className="mt-3 text-muted">
        Thank you for your order. A confirmation email is on its way - we will
        follow up with tracking details once your order ships.
      </p>
      <Link
        href="/shop/"
        className="mt-8 rounded-(--radius-button) bg-primary px-8 py-3 font-semibold text-primary-foreground hover:bg-accent"
      >
        Continue shopping
      </Link>
    </div>
  );
}
