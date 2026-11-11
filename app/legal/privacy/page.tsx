import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="22 July 2026">
      <h2>1. Controller</h2>
      <p>
        GearGrid SIA, registered in Latvia (Apes iela 8, Rīga, LV-1006, Latvia, support@geargridsia.com), is the data
        controller for personal data processed through this website, in
        accordance with the EU General Data Protection Regulation (GDPR).
      </p>

      <h2>2. What we collect and why</h2>
      <ul>
        <li>
          <strong>Order details</strong> (name, email, phone, delivery
          address): collected when you submit an order request, processed to
          fulfil the contract (GDPR Art. 6(1)(b)).
        </li>
        <li>
          <strong>Cart contents</strong>: stored only in your browser
          (localStorage) and never transmitted to us.
        </li>
      </ul>
      <p>
        Note: online payments are not yet enabled on this site. Until they
        are, order details you enter in the checkout are processed in your
        browser and are not automatically transmitted to any server.
      </p>

      <h2>3. Cookies and tracking</h2>
      <p>
        This site uses no analytics and no tracking cookies. The only data
        stored in your browser is your cart and a flag remembering that you
        dismissed the cookie notice.
      </p>

      <h2>4. Sharing</h2>
      <p>
        To deliver your order we share the delivery address with our supplier
        and delivery partners. We never sell personal data.
      </p>

      <h2>5. Retention</h2>
      <p>
        Order data is retained for as long as required by Latvian accounting
        law. Browser-stored data persists until you clear it.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You have the right to access, rectify, erase, restrict and port your
        personal data, and to object to processing. To exercise these rights,
        contact support@geargridsia.com. You may lodge a complaint with the Latvian Data State
        Inspectorate (Datu valsts inspekcija).
      </p>
    </LegalPage>
  );
}
