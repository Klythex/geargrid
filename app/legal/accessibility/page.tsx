import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Accessibility Statement",
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement" updated="22 July 2026">
      <h2>Our commitment</h2>
      <p>
        GearGrid aims to make this website usable by everyone. We target
        conformance with <strong>WCAG 2.1 Level AA</strong>.
      </p>

      <h2>Measures we take</h2>
      <ul>
        <li>Semantic HTML with landmark regions and a logical heading order.</li>
        <li>Keyboard operability with visible focus indicators.</li>
        <li>Text alternatives for meaningful images.</li>
        <li>Color contrast meeting WCAG AA ratios.</li>
        <li>Reduced-motion preference respected for animations.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>
          Product photos are provided by suppliers; some contain embedded text
          that is not available as machine-readable text.
        </li>
        <li>
          The site is currently available in English only; a Latvian version
          is planned.
        </li>
      </ul>

      <h2>Feedback</h2>
      <p>
        If you experience any barrier using this site, contact us at
        support@geargridsia.com. We aim to respond within 5 business days and
        will provide
        the information you need through an alternative channel where
        possible.
      </p>

      <p className="text-sm text-muted">
        Note: GearGrid SIA is a microenterprise; the European Accessibility
        Act&apos;s obligations for e-commerce services do not currently apply
        to it. This statement is provided voluntarily.
      </p>
    </LegalPage>
  );
}
