import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="22 July 2026">
      <h2>1. Who we are</h2>
      <p>
        This online store is operated by GearGrid SIA, a limited liability
        company registered in the Republic of Latvia (registration number:
        40203764178, legal address: Apes iela 8, Rīga, LV-1006, Latvia), NACE 47.41 - retail sale of
        computers, peripheral units and software.
      </p>

      <h2>2. Scope</h2>
      <p>
        These terms govern purchases made through this website by consumers
        located in Latvia. By placing an order you confirm you have read and
        accepted these terms.
      </p>

      <h2>3. Products and availability</h2>
      <p>
        We operate a dropshipping model: products are dispatched directly by
        our supplier partners. Product images and specifications are provided
        by suppliers; minor variations are possible. All offers are valid
        while supplies last at the supplier.
      </p>

      <h2>4. Prices</h2>
      <p>
        All prices are in euro (EUR) and include Latvian VAT where applicable.
        Delivery costs, if any, are shown before order confirmation. We may
        correct obvious pricing errors before dispatch; in that case you may
        cancel the order free of charge.
      </p>

      <h2>5. Ordering and payment</h2>
      <p>
        After you submit an order request we will contact you to confirm
        availability, final price, delivery time and payment method. A binding
        contract is formed when we confirm your order.
      </p>

      <h2>6. Delivery</h2>
      <p>
        Delivery is available within Latvia only. Because goods ship from our
        supplier partners, typical delivery time is 10-20 business days. See
        the Shipping Policy for details.
      </p>

      <h2>7. Withdrawal and returns</h2>
      <p>
        As a consumer in the EU you have the right to withdraw from the
        purchase within 14 days of receiving the goods without giving a
        reason. See the Refund Policy for the procedure.
      </p>

      <h2>8. Warranty</h2>
      <p>
        Consumer goods are covered by the statutory conformity rights under
        Latvian consumer protection law (2 years). Claims can be submitted to
        the contact details below.
      </p>

      <h2>9. Liability</h2>
      <p>
        Nothing in these terms limits liability that cannot be limited under
        Latvian law. We are not liable for delays caused by circumstances
        beyond our reasonable control.
      </p>

      <h2>10. Disputes</h2>
      <p>
        Disputes are governed by Latvian law. Consumers may contact the
        Consumer Rights Protection Centre (PTAC) or use the EU online dispute
        resolution platform at ec.europa.eu/odr.
      </p>

      <h2>11. Contact</h2>
      <p>GearGrid SIA, Apes iela 8, Rīga, LV-1006, Latvia, email: support@geargridsia.com.</p>
    </LegalPage>
  );
}
