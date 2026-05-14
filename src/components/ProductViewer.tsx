"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product, ProductVariant } from "@/data/products";
import { formatCurrency } from "@/data/products";
import { VariantSelector } from "@/components/VariantSelector";

type ProductViewerProps = {
  product: Product;
  selectedVariant: ProductVariant;
  onSelectVariant: (variantId: ProductVariant["id"]) => void;
};

type ArSupportState = "checking" | "likely-supported" | "limited";

export function ProductViewer({
  product,
  selectedVariant,
  onSelectVariant,
}: ProductViewerProps) {
  const [arSupport, setArSupport] = useState<ArSupportState>("checking");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setArSupport(detectArSupport());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const dimensions = useMemo(
    () => [
      ["Width", product.dimensions.width],
      ["Depth", product.dimensions.depth],
      ["Height", product.dimensions.height],
    ],
    [product.dimensions.depth, product.dimensions.height, product.dimensions.width],
  );

  return (
    <section
      aria-labelledby="preview-title"
      className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm"
      id="preview"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <ProductModelStage
          key={`${product.id}-${selectedVariant.id}`}
          product={product}
          selectedVariant={selectedVariant}
        />

        <div className="flex flex-col gap-6 p-5 sm:p-6 lg:p-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              {product.category}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2
                  className="text-3xl font-semibold leading-tight text-stone-950"
                  data-testid="product-viewer-title"
                  id="preview-title"
                >
                  {product.title}
                </h2>
                <p className="mt-2 text-base leading-7 text-stone-600">
                  {product.description}
                </p>
              </div>
              <p className="shrink-0 text-2xl font-semibold text-stone-950">
                {formatCurrency(product.price, product.currency)}
              </p>
            </div>
          </div>

          <VariantSelector
            onSelectVariant={onSelectVariant}
            selectedVariantId={selectedVariant.id}
            variants={product.variants}
          />

          <dl className="grid grid-cols-3 gap-3 border-y border-stone-200 py-4">
            {dimensions.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-stone-950">{value}</dd>
              </div>
            ))}
          </dl>

          <div
            className="space-y-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950"
            id="limits"
          >
            <p className="font-semibold">Browser-based AR preview with limitations</p>
            <p>
              Select the color variant before opening AR. Live color or material
              switching inside native AR viewers is limited by browser and device
              support, especially once Scene Viewer or AR Quick Look has launched.
            </p>
            {!selectedVariant.iosSrc ? (
              <p>
                The current assets are GLB files, so Android/WebXR and the browser
                3D preview can use them directly. Add matching USDZ files to enable
                iPhone and iPad AR Quick Look.
              </p>
            ) : null}
          </div>

          <div
            className="rounded-lg border border-stone-200 bg-stone-50 p-4 text-sm leading-6 text-stone-700"
            data-testid="ar-support-message"
          >
            <p className="font-semibold text-stone-950">
              {arSupport === "checking"
                ? "Checking device AR support"
                : arSupport === "likely-supported"
                  ? "This device appears ready for AR launch"
                  : "AR may not be available on this device"}
            </p>
            <p className="mt-1">
              Android uses WebXR or Scene Viewer when available. iPhone and iPad
              use AR Quick Look when a matching USDZ file is supplied. If AR is
              not supported, the interactive 3D preview still works in the browser.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductModelStage({
  product,
  selectedVariant,
}: Pick<ProductViewerProps, "product" | "selectedVariant">) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasModelError, setHasModelError] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "test") {
      void import("@google/model-viewer").catch(() => {
        setHasModelError(true);
      });
    }
  }, []);

  return (
    <div className="relative min-h-[360px] bg-stone-100 sm:min-h-[460px] lg:min-h-[640px]">
      <model-viewer
        alt={`${product.title} in ${selectedVariant.name}`}
        ar
        ar-modes="webxr scene-viewer quick-look"
        auto-rotate
        camera-controls
        className="h-full min-h-[360px] w-full sm:min-h-[460px] lg:min-h-[640px]"
        data-testid="model-viewer"
        environment-image="neutral"
        exposure="1.05"
        ios-src={selectedVariant.iosSrc}
        loading="eager"
        onError={() => {
          setIsLoading(false);
          setHasModelError(true);
        }}
        onLoad={() => {
          setIsLoading(false);
          setHasModelError(false);
        }}
        poster={selectedVariant.posterSrc}
        reveal="auto"
        shadow-intensity="0.85"
        src={selectedVariant.modelSrc}
        touch-action="pan-y"
      >
        <button
          className="absolute bottom-5 left-1/2 inline-flex min-h-12 -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-full bg-emerald-600 px-5 text-sm font-bold text-white shadow-lg outline-none transition hover:bg-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
          slot="ar-button"
          type="button"
        >
          View in your room
        </button>
      </model-viewer>

      {isLoading ? (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-x-4 top-4 rounded-lg border border-white/70 bg-white/85 px-4 py-3 text-sm font-medium text-stone-700 shadow-sm backdrop-blur"
        >
          Loading 3D model preview...
        </div>
      ) : null}

      {hasModelError ? (
        <div
          role="alert"
          className="absolute inset-x-4 bottom-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950 shadow-sm"
        >
          This demo could not load the selected GLB file. Check that the model exists
          under <strong>/public/models</strong> for{" "}
          {selectedVariant.name}.
        </div>
      ) : null}
    </div>
  );
}

function detectArSupport(): Exclude<ArSupportState, "checking"> {
  const userAgent = window.navigator.userAgent;
  const platform = window.navigator.platform;
  const maxTouchPoints = window.navigator.maxTouchPoints;
  const isIOS =
    /iPad|iPhone|iPod/.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1);
  const isAndroid = /Android/.test(userAgent);
  const hasWebXR = "xr" in window.navigator;

  return isIOS || isAndroid || hasWebXR ? "likely-supported" : "limited";
}
