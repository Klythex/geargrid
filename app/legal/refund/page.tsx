import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy",
};

export default function RefundPage() {
  return (
    <LegalPage title="Refund Policy" updated="22 July 2026">
      <h2>1. 14-day right of withdrawal</h2>
      <p>
        As an EU consumer you may withdraw from your purchase within 14 days
        of receiving the goods, without giving any reason. To exercise this
        right, notify us at support@geargridsia.com within the withdrawal period.
      </p>

      <h2>2. Conditions</h2>
      <ul>
        <li>Goods must be returned unused, in their original packaging.</li>
        <li>
          You bear the direct cost of returning the goods unless the item is
          faulty or not as described.
        </li>
        <li>
          We may withhold the refund until we receive the goods back or you
          provide proof of return shipment.
        </li>
      </ul>

      <h2>3. Refunds</h2>
      <p>
        We refund all payments received, including standard delivery costs,
        within 14 days of receiving your withdrawal notice (subject to
        section 2), using the same payment method you used.
      </p>

      <h2>4. Faulty or incorrect items</h2>
      <p>
        If an item arrives damaged, faulty or not as described, contact us
        within a reasonable time with photos. We will offer a replacement,
        repair or full refund including return costs, per Latvian consumer
        protection law (statutory 2-year conformity rights).
      </p>

      <h2>5. Dropshipping note</h2>
      <p>
        Because goods ship from supplier partners, return instructions may
        point to a return address different from our legal address. We will
        provide the exact return address with the return authorization.
      </p>
    </LegalPage>
  );
}
