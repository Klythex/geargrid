import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  ReceiptText,
  Headphones,
  Search,
  ClipboardCheck,
  PackageCheck,
} from "lucide-react";
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  formatPrice,
  priceRange,
  CATEGORY_LABELS,
} from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

// Curated hero picks: one show-piece laptop + strong sellers
const HERO_SKUS = ["GG-001", "GG-011", "GG-023", "GG-028", "GG-018"];

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Delivery across Latvia",
    text: "Shipped straight from our supplier partners to your door.",
  },
  {
    icon: ShieldCheck,
    title: "EU consumer rights",
    text: "14-day withdrawal and 2-year statutory warranty on every order.",
  },
  {
    icon: ReceiptText,
    title: "VAT included",
    text: "The price you see is the price you pay - no surprises at checkout.",
  },
  {
    icon: Headphones,
    title: "Personal confirmation",
    text: "We confirm stock and details with you before any payment.",
  },
];

const STEPS = [
  {
    icon: Search,
    title: "1. Browse & request",
    text: "Pick your gear and submit an order request - no upfront payment required.",
  },
  {
    icon: ClipboardCheck,
    title: "2. We confirm",
    text: "We verify availability, final price and delivery, then send you confirmation.",
  },
  {
    icon: PackageCheck,
    title: "3. Ship & track",
    text: "Once confirmed, your order ships and we share tracking as soon as it is available.",
  },
];

export default function HomePage() {
  const products = getProducts();
  const hero = HERO_SKUS.map((sku) =>
    products.find((p) => p.sku === sku),
  ).filter((p): p is NonNullable<typeof p> => p !== undefined);
  const categories = getCategories();

  // Curated product rails: split the non-hero catalog into two grids.
  const heroSet = new Set(hero.map((p) => p.sku));
  const rest = products.filter((p) => !heroSet.has(p.sku));
  const featured = rest.slice(0, 4);
  const newArrivals = rest.slice(4, 8);

  const stats = [
    { value: products.length.toString(), label: "Products in stock" },
    { value: categories.length.toString(), label: "Categories" },
    { value: "10-20", label: "Delivery days to Latvia" },
    { value: "2-year", label: "EU warranty" },
  ];

  const [heroMain, ...heroSide] = hero;
  const heroMainRange = priceRange(heroMain);

  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Bento hero */}
      <section aria-label="Featured products" className="pt-8">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Gear for every setup
        </h1>
        <p className="mt-2 max-w-xl text-muted">
          Computers, peripherals and components. Delivered across Latvia, VAT
          included.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:grid-rows-2">
          <Link
            href={`/shop/${heroMain.slug}/`}
            className="lift group relative col-span-2 row-span-2 flex flex-col justify-end overflow-hidden rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)"
          >
            <div className="relative h-56 w-full sm:h-72">
              <Image
                src={heroMain.images[0].src}
                alt={heroMain.images[0].alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain"
                priority
              />
            </div>
            <h2 className="mt-4 line-clamp-2 font-heading text-lg font-bold group-hover:text-primary">
              {heroMain.name}
            </h2>
            <p className="price mt-1 text-lg font-bold">
              from {formatPrice(heroMainRange.min)}
            </p>
          </Link>
          {heroSide.map((p) => (
            <Link
              key={p.sku}
              href={`/shop/${p.slug}/`}
              className="lift group flex flex-col overflow-hidden rounded-(--radius-card) bg-surface p-4 shadow-(--shadow-card)"
            >
              <div className="relative h-24 w-full sm:h-28">
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-2 line-clamp-2 text-xs font-semibold group-hover:text-primary">
                {p.name}
              </p>
              <p className="price mt-auto pt-1 text-sm font-bold">
                from {formatPrice(priceRange(p).min)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Why shop with GearGrid" className="mt-10">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-3 rounded-(--radius-tile) bg-surface p-4 shadow-(--shadow-card)"
            >
              <Icon
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Category tiles */}
      <section aria-labelledby="categories-heading" className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2
            id="categories-heading"
            className="font-heading text-2xl font-bold"
          >
            Categories
          </h2>
          <Link
            href="/shop/"
            className="flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            All products <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {categories.map((cat) => {
            const sample = getProductsByCategory(cat)[0];
            return (
              <Link
                key={cat}
                href={`/shop/?category=${cat}`}
                className="lift group flex items-center gap-3 rounded-(--radius-tile) bg-surface p-4 shadow-(--shadow-card)"
              >
                <div className="relative h-14 w-14 shrink-0">
                  <Image
                    src={sample.images[0].src}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <span className="text-sm font-semibold group-hover:text-primary">
                  {CATEGORY_LABELS[cat]}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section aria-labelledby="featured-heading" className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 id="featured-heading" className="font-heading text-2xl font-bold">
            Featured
          </h2>
          <Link
            href="/shop/"
            className="flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            All products <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      </section>

      {/* Social proof stats */}
      <section
        aria-label="GearGrid by the numbers"
        className="mt-14 rounded-(--radius-card) bg-primary px-6 py-8 text-primary-foreground"
      >
        <dl className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="price font-heading text-3xl font-bold sm:text-4xl">
                {s.value}
              </dd>
              <p className="mt-1 text-sm text-primary-foreground/80">
                {s.label}
              </p>
            </div>
          ))}
        </dl>
      </section>

      {/* How ordering works */}
      <section aria-labelledby="how-heading" className="mt-14">
        <h2 id="how-heading" className="font-heading text-2xl font-bold">
          How ordering works
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          We work with a transparent, confirm-first model. You are never charged
          before we have verified your order.
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-(--radius-card) bg-surface p-6 shadow-(--shadow-card)"
            >
              <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* New arrivals */}
      {newArrivals.length > 0 && (
        <section aria-labelledby="newarrivals-heading" className="mt-14">
          <div className="flex items-baseline justify-between">
            <h2
              id="newarrivals-heading"
              className="font-heading text-2xl font-bold"
            >
              New arrivals
            </h2>
            <Link
              href="/shop/"
              className="flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
            >
              See all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.sku} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="mt-14 flex flex-col items-start gap-4 rounded-(--radius-card) bg-surface p-8 shadow-(--shadow-card) sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold">
            Not sure what fits your setup?
          </h2>
          <p className="mt-1 max-w-xl text-muted">
            Tell us what you are building. We help you pick the right laptop,
            mini PC or components - and answer before you buy.
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <Link
            href="/contact/"
            className="rounded-(--radius-button) bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-accent"
          >
            Contact us
          </Link>
          <Link
            href="/shop/"
            className="rounded-(--radius-button) border border-border px-6 py-3 font-semibold hover:bg-background"
          >
            Browse shop
          </Link>
        </div>
      </section>
    </div>
  );
}
