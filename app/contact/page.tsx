import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Clock,
  MapPin,
  ShoppingBag,
  Undo2,
  Truck,
  HelpCircle,
} from "lucide-react";
import { COMPANY, CONTACT_EMAIL_HREF, SALES_EMAIL_HREF } from "@/lib/company";
import { serializeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Get in touch with GearGrid SIA. Email and opening hours for orders, delivery questions, returns and warranty support in Latvia.",
};

const CONTACT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  email: COMPANY.email,
  // telephone hidden until a real number is available.
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.line,
    postalCode: COMPANY.address.postalCode,
    addressCountry: "LV",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: COMPANY.email,
    areaServed: "LV",
    availableLanguage: ["en", "lv"],
  },
};

const CHANNELS = [
  {
    icon: Mail,
    title: "Email support",
    lines: [COMPANY.email],
    href: CONTACT_EMAIL_HREF,
    text: "General questions, orders, delivery, returns and warranty.",
  },
  {
    icon: ShoppingBag,
    title: "Sales & bulk orders",
    lines: [COMPANY.salesEmail],
    href: SALES_EMAIL_HREF,
    text: "Product advice, availability and larger or repeat orders.",
  },
  // Phone channel hidden until a real number is available - restore with COMPANY.phone/phoneHref.
];

const QUICK_LINKS = [
  {
    icon: Truck,
    title: "Where is my order?",
    text: "Delivery times, tracking and dispatch details.",
    href: "/legal/shipping/",
    label: "Shipping policy",
  },
  {
    icon: Undo2,
    title: "Returns & refunds",
    text: "Your 14-day withdrawal right and how to return an item.",
    href: "/legal/refund/",
    label: "Refund policy",
  },
  {
    icon: HelpCircle,
    title: "Common questions",
    text: "Ordering, payment, warranty and more, answered.",
    href: "/faq/",
    label: "Read the FAQ",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(CONTACT_JSONLD) }}
      />

      <h1 className="font-heading text-3xl font-bold">Contact us</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        Questions about a product, an order or a return? We are a Latvian
        company and answer in your time zone - usually {COMPANY.responseTime}.
      </p>

      {/* Channels */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map(({ icon: Icon, title, lines, href, text }) => (
          <div
            key={title}
            className="flex flex-col rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)"
          >
            <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-lg font-bold">{title}</h2>
            {lines.map((line) => (
              <a
                key={line}
                href={href}
                className="mt-1 font-semibold text-accent hover:underline"
              >
                {line}
              </a>
            ))}
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      {/* Hours + address */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex gap-3 rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)">
          <Clock className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h2 className="font-heading text-lg font-bold">Opening hours</h2>
            <p className="mt-1 text-sm text-muted">{COMPANY.hours}</p>
            <p className="mt-1 text-sm text-muted">
              Messages sent outside these hours are answered the next business
              day.
            </p>
          </div>
        </div>
        <div className="flex gap-3 rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)">
          <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h2 className="font-heading text-lg font-bold">Registered office</h2>
            <p className="mt-1 text-sm text-muted">{COMPANY.legalName}</p>
            <p className="text-sm text-muted">{COMPANY.address.full}</p>
            <p className="mt-1 text-sm text-muted">
              Online store - not a walk-in shop. Please contact us before
              visiting.
            </p>
          </div>
        </div>
      </div>

      {/* Before you write */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold">
          Answers you might need faster
        </h2>
        <p className="mt-2 text-muted">
          Many questions are already covered in our policies and FAQ.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {QUICK_LINKS.map(({ icon: Icon, title, text, href, label }) => (
            <Link
              key={href}
              href={href}
              className="lift group flex flex-col rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)"
            >
              <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-heading font-bold group-hover:text-primary">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              <span className="mt-3 text-sm font-semibold text-accent">
                {label} &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* When you write, include */}
      <section className="mt-12 rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)">
        <h2 className="font-heading text-xl font-bold">
          Writing about an existing order?
        </h2>
        <p className="mt-2 text-sm text-muted">
          To help us reply faster, include:
        </p>
        <ul className="mt-3 list-disc space-y-1 ps-6 text-sm text-muted">
          <li>The order confirmation reference (from the email we sent you)</li>
          <li>The product name or SKU</li>
          <li>A short description of the issue, with photos if relevant</li>
        </ul>
      </section>
    </div>
  );
}
