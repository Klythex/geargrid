"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { formatPrice, type Product, type Variant } from "@/lib/catalog";
import { useCartStore } from "@/lib/cart-store";

interface ProductBuyBoxProps {
  product: Product;
}

export function ProductBuyBox({ product }: ProductBuyBoxProps) {
  const addItem = useCartStore((s) => s.addItem);
  const hasVariants = (product.variants?.length ?? 0) > 0;
  const optionType = product.options?.[0]?.type ?? null;
  const [selected, setSelected] = useState<Variant | null>(
    hasVariants ? (product.variants?.[0] ?? null) : null,
  );
  const [added, setAdded] = useState(false);

  const price = selected ? selected.price : product.price;

  const handleAdd = () => {
    addItem({
      sku: selected ? selected.sku : product.sku,
      productSlug: product.slug,
      name: product.name,
      variantLabel:
        selected && optionType ? selected.options[optionType] : null,
      priceCents: price.amount,
      currency: price.currency,
      image: product.images[0].src,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mt-5">
      <p className="price font-heading text-3xl font-bold">
        {formatPrice(price)}
      </p>

      {hasVariants && optionType && (
        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">{optionType}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.variants?.map((v) => {
              const label = v.options[optionType];
              const isSelected = selected?.sku === v.sku;
              return (
                <button
                  key={v.sku}
                  type="button"
                  onClick={() => setSelected(v)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-(--radius-button) border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface hover:border-accent"
                  }`}
                >
                  {label}
                  <span className="price ms-2 text-xs opacity-75">
                    {formatPrice(v.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <button
        type="button"
        onClick={handleAdd}
        className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-(--radius-button) bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-accent sm:w-auto"
      >
        {added ? (
          <>
            <Check className="h-5 w-5" aria-hidden="true" /> Added to cart
          </>
        ) : (
          <>
            <ShoppingCart className="h-5 w-5" aria-hidden="true" /> Add to cart
          </>
        )}
      </button>
    </div>
  );
}
