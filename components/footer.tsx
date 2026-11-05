import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";
import { COMPANY, CONTACT_EMAIL_HREF } from "@/lib/company";
import { getCategories, CATEGORY_LABELS } from "@/lib/catalog";

const COMPANY_LINKS = [
  { href: "/about/", label: "About us" },
  { href: "/contact/", label: "Contact" },
  { href: "/faq/", label: "FAQ" },
  { href: "/shop/", label: "All products" },
];

const SUPPORT_LINKS = [
  { href: "/legal/shipping/", label: "Shipping" },
  { href: "/legal/refund/", label: "Returns & refunds" },
  { href: "/legal/terms/", label: "Terms of Service" },
  { href: "/legal/privacy/", label: "Privacy Policy" },
  { href: "/legal/accessibility/", label: "Accessibility" },
];

export function Footer() {
  const categories = getCategories();
  const year = COMPANY.foundedYear;

  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-3 lg:grid-cols-5">
        {/* Brand + contact */}
        <div className="col-span-2 lg:col-span-2">
          <Logo />
          <p className="mt-2 max-w-xs text-sm text-muted">
            {COMPANY.slogan}. Computers and peripherals, delivered across{" "}
            {COMPANY.country} with VAT included.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={CONTACT_EMAIL_HREF}
                className="flex items-center gap-2 text-muted hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {COMPANY.email}
              </a>
            </li>
            {/* Phone hidden until a real number is available - restore with COMPANY.phone/phoneHref.
            <li>
              <a
                href={`tel:${COMPANY.phoneHref}`}
                className="flex items-center gap-2 text-muted hover:text-foreground"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </li>
            */}
            <li className="flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {COMPANY.address.full}
            </li>
          </ul>
        </div>

        {/* Shop by category */}
        <nav aria-label="Shop">
          <h2 className="text-sm font-bold">Shop</h2>
          <ul className="mt-3 space-y-2">
            {categories.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/shop/?category=${cat}`}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {CATEGORY_LABELS[cat]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Company">
          <h2 className="text-sm font-bold">Company</h2>
          <ul className="mt-3 space-y-2">
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Support / legal */}
        <nav aria-label="Support and legal">
          <h2 className="text-sm font-bold">Support</h2>
          <ul className="mt-3 space-y-2">
            {SUPPORT_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {COMPANY.legalName}, {COMPANY.country}. All prices
            include VAT.
          </p>
          <p>
            14-day withdrawal right &middot; 2-year EU statutory warranty
          </p>
        </div>
      </div>
    </footer>
  );
}
