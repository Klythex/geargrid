import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  Cpu,
  MapPin,
  BadgeCheck,
  Undo2,
  ReceiptText,
  Headphones,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { getProducts, getCategories, CATEGORY_LABELS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "About us",
  description:
    "GearGrid SIA is a Latvian retailer of computers and peripherals: laptops, mini PCs, keyboards, mice, graphics cards and memory. Learn how our confirm-first ordering works.",
};

const VALUES = [
  {
    icon: Cpu,
    title: "Curated tech",
    text: "We hand-pick laptops, mini PCs, peripherals and components that offer real value for money - no filler catalog.",
  },
  {
    icon: Truck,
    title: "Direct supply",
    text: "Orders ship straight from our supplier partners to your door anywhere in Latvia, which keeps prices low.",
  },
  {
    icon: ShieldCheck,
    title: "EU consumer rights",
    text: "You buy from a Latvian company: 14-day withdrawal right and 2-year statutory warranty apply to every order.",
  },
  {
    icon: MapPin,
    title: "Local and reachable",
    text: "We are registered in Latvia and answer in your time zone. Every order is confirmed personally before payment.",
  },
];

const GUARANTEES = [
  {
    icon: ReceiptText,
    title: "Honest pricing",
    text: "Every price includes VAT. What you see on the product page is what you pay.",
  },
  {
    icon: Headphones,
    title: "Confirm before you pay",
    text: "We check stock, final price and delivery with you before any charge is made.",
  },
  {
    icon: Undo2,
    title: "14-day returns",
    text: "Change your mind within 14 days of delivery and return the item for a refund.",
  },
  {
    icon: BadgeCheck,
    title: "2-year warranty",
    text: "The EU statutory warranty covers manufacturing faults for two years.",
  },
];

export default function AboutPage() {
  const productCount = getProducts().length;
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-8">
      <h1 className="font-heading text-3xl font-bold">About GearGrid</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        {COMPANY.legalName} is a Latvian online retailer of computers and
        peripheral equipment ({COMPANY.nace.replace(/^NACE /, "NACE ")}). We
        sell laptops, mini PCs, keyboards, mice, graphics cards and memory to
        customers across {COMPANY.country} - with honest prices that include VAT
        and no surprises at checkout.
      </p>

      {/* Mission */}
      <section className="mt-10 rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)">
        <h2 className="font-heading text-xl font-bold">Why we started</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          Buying computer gear online too often means padded prices, VAT
          revealed at the last step, and no one to talk to when something goes
          wrong. We started GearGrid to do the opposite: a tight, curated
          catalog of {productCount} products, prices that already include tax,
          and a real person confirming every order before you pay a cent.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          As a registered Latvian company, we are bound by EU consumer law -
          which means your withdrawal right and statutory warranty are not
          marketing promises, they are the law we operate under.
        </p>
      </section>

      {/* Values */}
      <h2 className="mt-12 font-heading text-2xl font-bold">What we stand for</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)"
          >
            <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-lg font-bold">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      {/* What we sell */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold">What we sell</h2>
        <p className="mt-2 text-muted">
          Six focused categories, so you can find the right part without
          wading through thousands of listings.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/shop/?category=${cat}`}
              className="rounded-(--radius-button) border border-border bg-surface px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
            >
              {CATEGORY_LABELS[cat]}
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold">How we operate</h2>
        <p className="mt-2 max-w-2xl text-muted">
          We run a transparent dropshipping model: rather than holding stock in
          a warehouse, we work with vetted supplier partners who ship directly
          to you. It is what keeps our prices competitive - and we are open
          about it.
        </p>
        <ol className="mt-5 space-y-4">
          <li className="rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card)">
            <h3 className="font-heading font-bold">
              1. You submit an order request
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              No upfront payment. You choose your gear and send us the request
              through checkout.
            </p>
          </li>
          <li className="rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card)">
            <h3 className="font-heading font-bold">
              2. We confirm availability and price
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              We verify stock with our supplier, confirm the final price
              (including any delivery cost) and the expected delivery window,
              then contact you.
            </p>
          </li>
          <li className="rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card)">
            <h3 className="font-heading font-bold">3. Ship and track</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Once you approve, the order ships. Typical delivery to Latvia is
              10-20 business days, and we share tracking as soon as it is
              available. See our{" "}
              <Link href="/legal/shipping/" className="font-semibold text-accent hover:underline">
                shipping policy
              </Link>{" "}
              for details.
            </p>
          </li>
        </ol>
      </section>

      {/* Guarantees */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold">Our promises</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {GUARANTEES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Company details */}
      <section className="mt-12 rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)">
        <h2 className="font-heading text-xl font-bold">Company details</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">Legal name</dt>
            <dd className="font-semibold">{COMPANY.legalName}</dd>
          </div>
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">Registration number</dt>
            <dd className="font-semibold">{COMPANY.regNumber}</dd>
          </div>
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">VAT number</dt>
            <dd className="font-semibold">{COMPANY.vatNumber}</dd>
          </div>
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">Legal address</dt>
            <dd className="font-semibold">{COMPANY.address.full}</dd>
          </div>
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">Activity</dt>
            <dd className="font-semibold">{COMPANY.nace}</dd>
          </div>
          <div className="flex justify-between gap-4 sm:block">
            <dt className="text-muted">Support</dt>
            <dd className="font-semibold">{COMPANY.email}</dd>
          </div>
        </dl>
      </section>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/shop/"
          className="inline-block rounded-(--radius-button) bg-primary px-8 py-3.5 text-center font-semibold text-primary-foreground hover:bg-accent"
        >
          Browse the catalog
        </Link>
        <Link
          href="/contact/"
          className="inline-block rounded-(--radius-button) border border-border px-8 py-3.5 text-center font-semibold hover:bg-surface"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
