import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart-page-content";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8">
      <h1 className="font-heading text-3xl font-bold">Your cart</h1>
      <CartPageContent />
    </div>
  );
}
