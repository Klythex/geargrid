"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { CATEGORY_LABELS, priceRange, type Product } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const SORT_LABELS: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name",
};

interface CatalogGridProps {
  products: Product[];
}

export function CatalogGrid({ products }: CatalogGridProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = searchParams.get("category");
  const [sort, setSort] = useState<SortKey>("featured");

  const categories = useMemo(
    () =>
      Object.keys(CATEGORY_LABELS).filter((c) =>
        products.some((p) => p.category === c),
      ),
    [products],
  );

  const visible = useMemo(() => {
    let list = category
      ? products.filter((p) => p.category === category)
      : [...products];
    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) => priceRange(a).min.amount - priceRange(b).min.amount,
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) => priceRange(b).min.amount - priceRange(a).min.amount,
        );
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return list;
  }, [products, category, sort]);

  const selectCategory = (cat: string | null) => {
    router.replace(cat ? `${pathname}?category=${cat}` : pathname, {
      scroll: false,
    });
  };

  return (
    <>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => selectCategory(null)}
          aria-pressed={!category}
          className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            !category
              ? "bg-primary text-primary-foreground"
              : "bg-surface hover:bg-border"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => selectCategory(cat)}
            aria-pressed={category === cat}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              category === cat
                ? "bg-primary text-primary-foreground"
                : "bg-surface hover:bg-border"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
        <div className="ms-auto">
          <label htmlFor="sort" className="me-2 text-sm text-muted">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="cursor-pointer rounded-(--radius-input) border border-border bg-surface px-3 py-2 text-sm"
          >
            {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
              <option key={k} value={k}>
                {SORT_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 pb-8 md:grid-cols-3 xl:grid-cols-4">
        {visible.map((p, i) => (
          <div key={p.sku} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <ProductCard product={p} priority={i < 4} />
          </div>
        ))}
      </div>
    </>
  );
}
