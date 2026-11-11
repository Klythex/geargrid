import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Shipping Policy",
};

export default function ShippingPage() {
  return (
    <LegalPage title="Shipping Policy" updated="22 July 2026">
      <h2>1. Delivery area</h2>
      <p>We currently deliver within Latvia only.</p>

      <h2>2. Dispatch and delivery times</h2>
      <p>
        We operate a dropshipping model: orders are dispatched directly by our
        supplier partners. Typical delivery time to Latvia is{" "}
        <strong>10-20 business days</strong> from order confirmation. We will
        share tracking information as soon as the supplier provides it.
      </p>

      <h2>3. Delivery costs</h2>
      <p>
        Delivery costs (if any) are communicated during order confirmation,
        before you commit to pay. [Rates to be finalised together with the
        payment integration.]
      </p>

      <h2>4. Customs and taxes</h2>
      <p>
        Prices include VAT. Where applicable, import formalities are handled
        by the supplier / carrier under the EU import one-stop-shop rules; you
        will not be asked to pay additional import VAT for consignments
        covered by IOSS.
      </p>

      <h2>5. Problems with delivery</h2>
      <p>
        If your order has not arrived within the communicated time, contact
        us at support@geargridsia.com - we will trace the shipment, and where it is lost we
        will resend the goods or refund you in full.
      </p>
    </LegalPage>
  );
}
