import type { ProductVariant } from "@/data/products";

type VariantSelectorProps = {
  variants: ProductVariant[];
  selectedVariantId: ProductVariant["id"];
  onSelectVariant: (variantId: ProductVariant["id"]) => void;
};

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelectVariant,
}: VariantSelectorProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-stone-950">Color and finish</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {variants.map((variant) => {
          const selected = variant.id === selectedVariantId;

          return (
            <button
              aria-pressed={selected}
              className={`flex min-h-14 items-center gap-3 rounded-lg border px-3 py-3 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 ${
                selected
                  ? "border-emerald-600 bg-emerald-50 text-stone-950"
                  : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
              }`}
              key={variant.id}
              onClick={() => onSelectVariant(variant.id)}
              type="button"
            >
              <span
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded-full border border-black/10 shadow-inner"
                style={{ backgroundColor: variant.colorHex }}
              />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{variant.name}</span>
                <span className="block truncate text-xs text-stone-500">{variant.finish}</span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
