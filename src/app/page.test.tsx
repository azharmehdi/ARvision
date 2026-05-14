import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { PreviewExperience } from "@/components/PreviewExperience";
import { products } from "@/data/products";

describe("RealAR preview app", () => {
  it("renders without crashing", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: /browser-based ar previews for home products/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders product cards correctly", () => {
    render(<PreviewExperience />);

    for (const product of products) {
      expect(screen.getByRole("button", { name: new RegExp(product.title, "i") }))
        .toBeInTheDocument();
    }
  });

  it("selecting a product updates the preview", () => {
    render(<PreviewExperience />);

    fireEvent.click(screen.getByRole("button", { name: /coffee table/i }));

    expect(screen.getByTestId("product-viewer-title")).toHaveTextContent("Coffee Table");
    expect(screen.getByTestId("model-viewer")).toHaveAttribute(
      "src",
      "/models/coffee-table-oak.glb",
    );
  });

  it("selecting a color variant updates the model-viewer src", () => {
    render(<PreviewExperience />);

    fireEvent.click(screen.getByRole("button", { name: /blue fabric/i }));

    const viewer = screen.getByTestId("model-viewer");
    expect(viewer).toHaveAttribute("src", "/models/sofa-blue.glb");
    expect(viewer).not.toHaveAttribute("ios-src");
  });

  it("shows the AR button and instructions", () => {
    render(<PreviewExperience />);

    expect(screen.getByRole("button", { name: /view in your room/i })).toBeInTheDocument();
    expect(screen.getByText(/move phone to detect surface/i)).toBeInTheDocument();
    expect(screen.getByText(/place and adjust product/i)).toBeInTheDocument();
  });

  it("renders the fallback and support message", () => {
    render(<PreviewExperience />);

    expect(screen.getByTestId("ar-support-message")).toHaveTextContent(
      /if ar is not supported/i,
    );
  });

  it("includes responsive layout classes for the product grid", () => {
    render(<PreviewExperience />);

    expect(screen.getByTestId("product-grid")).toHaveClass(
      "grid-cols-1",
      "sm:grid-cols-2",
      "lg:grid-cols-3",
    );
  });

  it("has no missing required product fields", () => {
    for (const product of products) {
      expect(product.id).toBeTruthy();
      expect(product.title).toBeTruthy();
      expect(product.description).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.dimensions.width).toBeTruthy();
      expect(product.dimensions.depth).toBeTruthy();
      expect(product.dimensions.height).toBeTruthy();
      expect(product.thumbnail).toMatch(/^\/posters\/.+\.svg$/);
      expect(product.variants.length).toBeGreaterThan(0);

      for (const variant of product.variants) {
        expect(variant.id).toBeTruthy();
        expect(variant.name).toBeTruthy();
        expect(variant.colorHex).toMatch(/^#[0-9A-Fa-f]{6}$/);
        expect(variant.modelSrc).toMatch(/^\/models\/.+\.glb$/);
        expect(variant.iosSrc ?? "/models/placeholder.usdz").toMatch(
          /^\/models\/.+\.usdz$/,
        );
      }
    }
  });

  it("marks the selected variant as active", () => {
    render(<PreviewExperience />);

    fireEvent.click(screen.getByRole("button", { name: /warm cream/i }));

    const variantGroup = screen.getByRole("group", { name: /color and finish/i });
    expect(within(variantGroup).getByRole("button", { name: /warm cream/i }))
      .toHaveAttribute("aria-pressed", "true");
  });
});
