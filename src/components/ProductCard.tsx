import type { Product } from "@/data/products";
import { formatCurrency } from "@/data/products";

type ProductCardProps = {
  product: Product;
  isSelected: boolean;
  onSelect: (productId: Product["id"]) => void;
};

export function ProductCard({ product, isSelected, onSelect }: ProductCardProps) {
  return (
    <article>
      <button
        aria-pressed={isSelected}
        className={`group flex h-full min-h-72 w-full flex-col overflow-hidden rounded-lg border bg-white text-left shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 ${
          isSelected ? "border-emerald-600 ring-1 ring-emerald-600" : "border-stone-200"
        }`}
        onClick={() => onSelect(product.id)}
        type="button"
      >
        <span className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-stone-100">
          <img
            alt={`${product.title} product preview`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            decoding="async"
            loading="lazy"
            src={product.thumbnail}
          />
        </span>
        <span className="flex flex-1 flex-col gap-3 p-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {product.category}
          </span>
          <span className="flex items-start justify-between gap-3">
            <span className="text-lg font-semibold text-stone-950">{product.title}</span>
            <span className="shrink-0 text-base font-semibold text-stone-900">
              {formatCurrency(product.price, product.currency)}
            </span>
          </span>
          <span className="line-clamp-2 text-sm leading-6 text-stone-600">
            {product.description}
          </span>
          <span className="mt-auto text-sm font-medium text-stone-500">
            {product.variants.length} color variants
          </span>
        </span>
      </button>
    </article>
  );
}
