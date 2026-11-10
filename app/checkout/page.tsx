import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-lg px-4 pt-8 pb-12">
      <h1 className="font-heading text-3xl font-bold">Checkout</h1>
      <CheckoutFlow />
    </div>
  );
}
