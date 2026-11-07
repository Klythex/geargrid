import Link from "next/link";
import Image from "next/image";
import { formatPrice, priceRange, type Product } from "@/lib/catalog";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { min, max } = priceRange(product);
  const hasRange = min.amount !== max.amount;

  return (
    <Link
      href={`/shop/${product.slug}/`}
      className="lift group flex flex-col overflow-hidden rounded-(--radius-card) bg-surface shadow-(--shadow-card)"
    >
      <div className="relative aspect-square w-full bg-white">
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1152px) 33vw, 25vw"
          className="object-contain p-3"
          priority={priority}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="line-clamp-2 text-sm font-semibold group-hover:text-primary">
          {product.name}
        </h3>
        <p className="price mt-auto pt-1 font-heading text-base font-bold">
          {hasRange ? `from ${formatPrice(min)}` : formatPrice(min)}
        </p>
      </div>
    </Link>
  );
}
