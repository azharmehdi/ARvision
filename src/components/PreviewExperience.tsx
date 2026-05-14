"use client";

import { useMemo, useState } from "react";
import { ARInstructions } from "@/components/ARInstructions";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductViewer } from "@/components/ProductViewer";
import type { Product, ProductVariant } from "@/data/products";
import { products } from "@/data/products";

export function PreviewExperience() {
  const [selectedProductId, setSelectedProductId] = useState<Product["id"]>(products[0].id);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? products[0],
    [selectedProductId],
  );

  const selectedVariant =
    selectedProduct.variants.find(
      (variant) => variant.id === selectedVariants[selectedProduct.id],
    ) ?? selectedProduct.variants[0];

  const handleSelectProduct = (productId: Product["id"]) => {
    setSelectedProductId(productId);
  };

  const handleSelectVariant = (variantId: ProductVariant["id"]) => {
    setSelectedVariants((current) => ({
      ...current,
      [selectedProduct.id]: variantId,
    }));
  };

  return (
    <div className="space-y-10">
      <ProductViewer
        onSelectVariant={handleSelectVariant}
        product={selectedProduct}
        selectedVariant={selectedVariant}
      />
      <ProductGrid
        onSelectProduct={handleSelectProduct}
        products={products}
        selectedProductId={selectedProduct.id}
      />
      <ARInstructions />
    </div>
  );
}
