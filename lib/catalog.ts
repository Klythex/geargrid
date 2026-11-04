import catalogJson from "@/data/catalog.json";

export interface Price {
  amount: number; // minor units (cents)
  currency: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductOption {
  type: string;
  values: string[];
}

export interface Variant {
  sku: string;
  options: Record<string, string>;
  price: Price;
}

export interface Product {
  sku: string;
  slug: string;
  name: string;
  shortDescription?: string;
  description?: string;
  price: Price;
  images: ProductImage[];
  category: string;
  tags?: string[];
  brand?: string;
  options?: ProductOption[];
  variants?: Variant[];
  stock: { tracked: boolean };
}

export interface Catalog {
  version: string;
  currency: string;
  language_primary: string;
  products: Product[];
}

const catalog = catalogJson as unknown as Catalog;

export const CATEGORY_LABELS: Record<string, string> = {
  laptops: "Laptops",
  "mini-pcs": "Mini PCs",
  mice: "Mice",
  keyboards: "Keyboards",
  "graphics-cards": "Graphics cards",
  memory: "Memory",
};

export function getProducts(): Product[] {
  return catalog.products;
}

export function getProduct(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return catalog.products.filter((p) => p.category === category);
}

export function getCategories(): string[] {
  return Object.keys(CATEGORY_LABELS).filter((c) =>
    catalog.products.some((p) => p.category === c),
  );
}

export function formatPrice(price: Price): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: price.currency,
  }).format(price.amount / 100);
}

/** Lowest and highest variant price; equal when no variants. */
export function priceRange(product: Product): { min: Price; max: Price } {
  if (!product.variants || product.variants.length === 0) {
    return { min: product.price, max: product.price };
  }
  const amounts = product.variants.map((v) => v.price.amount);
  const currency = product.price.currency;
  return {
    min: { amount: Math.min(...amounts), currency },
    max: { amount: Math.max(...amounts), currency },
  };
}

/** Parse "Key: Value. Key: Value" description built from scraped specs. */
export function parseSpecs(product: Product): Array<[string, string]> {
  if (!product.description) return [];
  return product.description
    .split(". ")
    .map((chunk) => {
      const idx = chunk.indexOf(": ");
      if (idx === -1) return null;
      return [chunk.slice(0, idx), chunk.slice(idx + 2).replace(/\.$/, "")] as [
        string,
        string,
      ];
    })
    .filter((x): x is [string, string] => x !== null);
}
