import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { serializeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about ordering, payment, delivery to Latvia, returns, warranty and support at GearGrid.",
};

interface QA {
  q: string;
  a: string;
}

interface FaqGroup {
  heading: string;
  items: QA[];
}

const GROUPS: FaqGroup[] = [
  {
    heading: "Ordering",
    items: [
      {
        q: "Do I pay immediately when I place an order?",
        a: "No. Submitting an order through checkout sends us a request, not a payment. We confirm availability, the final price and delivery with you first, and you only pay once you approve.",
      },
      {
        q: "Which countries do you ship to?",
        a: "We currently sell and deliver within Latvia only. If you are outside Latvia, contact us and we will let you know if we can help.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Yes. Because nothing is charged until you confirm, you can change or cancel any time before that. After dispatch, your 14-day withdrawal right still applies.",
      },
    ],
  },
  {
    heading: "Payment & pricing",
    items: [
      {
        q: "Is VAT included in the price?",
        a: "Yes. Every price on the site already includes VAT. There are no hidden taxes added at checkout.",
      },
      {
        q: "Are there any extra fees?",
        a: "Any delivery cost is communicated during order confirmation, before you commit to pay. For IOSS-covered consignments you will not be asked to pay additional import VAT.",
      },
      {
        q: "How do I pay?",
        a: "Payment details are arranged during order confirmation. We will never ask you to pay before we have confirmed your order.",
      },
    ],
  },
  {
    heading: "Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Typical delivery time to Latvia is 10-20 business days from order confirmation. We operate a dropshipping model, so orders are dispatched directly by our supplier partners.",
      },
      {
        q: "Will I get tracking?",
        a: "Yes. We share tracking information as soon as the supplier provides it.",
      },
      {
        q: "My order has not arrived - what do I do?",
        a: "If your order has not arrived within the communicated time, contact us. We will trace the shipment, and where it is lost we will resend the goods or refund you in full.",
      },
    ],
  },
  {
    heading: "Returns & warranty",
    items: [
      {
        q: "Can I return an item if I change my mind?",
        a: "Yes. As a Latvian company we honour the EU 14-day withdrawal right: you can return an item within 14 days of delivery for a refund. See our refund policy for the exact steps.",
      },
      {
        q: "What if my item is faulty or damaged?",
        a: "Contact us with photos and your order reference. Faulty or not-as-described items are covered - we will arrange a repair, replacement or refund.",
      },
      {
        q: "Is there a warranty?",
        a: "Yes. The EU 2-year statutory warranty against manufacturing faults applies to every order.",
      },
    ],
  },
  {
    heading: "Products & support",
    items: [
      {
        q: "Are the products new?",
        a: "Yes, all items are new unless a listing explicitly states otherwise.",
      },
      {
        q: "Can you help me choose the right gear?",
        a: `Absolutely. Tell us what you are building or the budget you have in mind and we will recommend the best fit. Email us at ${COMPANY.email}.`,
      },
    ],
  },
];

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  ),
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_JSONLD) }}
      />

      <h1 className="font-heading text-3xl font-bold">
        Frequently asked questions
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        Everything about ordering, delivery, payment and returns. Still stuck?{" "}
        <Link href="/contact/" className="font-semibold text-accent hover:underline">
          Contact us
        </Link>{" "}
        and we will help.
      </p>

      <div className="mt-10 flex flex-col gap-10">
        {GROUPS.map((group) => (
          <section key={group.heading}>
            <h2 className="font-heading text-xl font-bold">{group.heading}</h2>
            <div className="mt-4 flex flex-col gap-3">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-(--radius-card) bg-surface px-5 shadow-(--shadow-card)"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-4 text-[15px] leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="mt-12 rounded-(--radius-card) bg-surface p-8 text-center shadow-(--shadow-card)">
        <h2 className="font-heading text-xl font-bold">
          Didn&apos;t find your answer?
        </h2>
        <p className="mt-2 text-muted">
          We usually reply {COMPANY.responseTime}.
        </p>
        <Link
          href="/contact/"
          className="mt-5 inline-block rounded-(--radius-button) bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-accent"
        >
          Contact us
        </Link>
      </section>
    </div>
  );
}
