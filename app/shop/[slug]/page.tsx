import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProducts,
  getProduct,
  parseSpecs,
  CATEGORY_LABELS,
} from "@/lib/catalog";
import { ProductGallery } from "@/components/product-gallery";
import { ProductBuyBox } from "@/components/product-buy-box";
import { serializeJsonLd } from "@/lib/jsonld";

interface PdpProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PdpProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name.slice(0, 60),
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0].src }] : [],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: PdpProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const specs = parseSpecs(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: product.images.map((i) => i.src),
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: product.price.currency,
      price: (product.price.amount / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: `/shop/${product.slug}/`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Shop", item: "/shop/" },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `/shop/${product.slug}/`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-1">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li>
            <Link href="/shop/" className="hover:text-foreground">
              Shop
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li>
            <Link
              href={`/shop/?category=${product.category}`}
              className="hover:text-foreground"
            >
              {CATEGORY_LABELS[product.category] ?? product.category}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} />

        <div>
          <h1 className="font-heading text-2xl font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-muted">
            <span className="price">SKU {product.sku}</span>
          </div>

          <ProductBuyBox product={product} />

          <p className="mt-4 text-xs text-muted">
            Price includes VAT. Shipped by our supplier partner - delivery to
            Latvia typically takes 10-20 business days.
          </p>
        </div>
      </div>

      {specs.length > 0 && (
        <section aria-labelledby="specs-heading" className="mt-12 max-w-3xl">
          <h2 id="specs-heading" className="font-heading text-xl font-bold">
            Specifications
          </h2>
          <div className="mt-4 overflow-hidden rounded-(--radius-card) bg-surface shadow-(--shadow-card)">
            <table className="w-full text-sm">
              <tbody>
                {specs.map(([key, value], i) => (
                  <tr
                    key={`${key}-${i}`}
                    className="border-b border-border last:border-0"
                  >
                    <th
                      scope="row"
                      className="w-1/3 px-4 py-2.5 text-left font-semibold"
                    >
                      {key}
                    </th>
                    <td className="px-4 py-2.5 text-muted">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
