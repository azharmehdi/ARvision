import type React from "react";

type ModelViewerProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  alt?: string;
  ar?: boolean | string;
  "ar-modes"?: string;
  "auto-rotate"?: boolean | string;
  "camera-controls"?: boolean | string;
  "camera-orbit"?: string;
  environmentImage?: string;
  "environment-image"?: string;
  exposure?: string | number;
  "ios-src"?: string;
  loading?: "auto" | "eager" | "lazy";
  poster?: string;
  reveal?: "auto" | "interaction" | "manual";
  "shadow-intensity"?: string | number;
  src?: string;
  "touch-action"?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}
