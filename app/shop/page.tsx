import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/catalog";
import { CatalogGrid } from "@/components/catalog-grid";
import { serializeJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "All GearGrid products: laptops, mini PCs, mice, keyboards, graphics cards and memory. Prices include VAT, delivery across Latvia.",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Shop", item: "/shop/" },
  ],
};

export default function ShopPage() {
  const products = getProducts();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(BREADCRUMB_JSONLD) }}
      />
      <h1 className="font-heading text-3xl font-bold">Shop</h1>
      <Suspense fallback={null}>
        <CatalogGrid products={products} />
      </Suspense>
    </div>
  );
}
