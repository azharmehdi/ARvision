import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type ProductGridProps = {
  products: Product[];
  selectedProductId: Product["id"];
  onSelectProduct: (productId: Product["id"]) => void;
};

export function ProductGrid({
  products,
  selectedProductId,
  onSelectProduct,
}: ProductGridProps) {
  return (
    <section aria-labelledby="products-title" className="w-full" id="products">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Catalog
          </p>
          <h2 className="text-2xl font-semibold text-stone-950" id="products-title">
            Select a product
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-stone-600">
          Choose an item first, then pick a color variant before opening AR.
        </p>
      </div>
      <div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        data-testid="product-grid"
      >
        {products.map((product) => (
          <ProductCard
            isSelected={product.id === selectedProductId}
            key={product.id}
            onSelect={onSelectProduct}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
