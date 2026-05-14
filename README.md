# RealAR Product Preview

A frontend-only Next.js app for a browser-based AR product preview demo. It uses
`@google/model-viewer` for 3D preview and AR launch paths for WebXR, Scene
Viewer, and AR Quick Look.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm test
npm run build
```

## Models

The catalog uses real `.glb` assets under `/public/models`, copied from the
local `/home/silicon/Desktop/3D` folder. These power the browser 3D preview and
Android/WebXR model-viewer launch paths.

iPhone and iPad AR Quick Look requires matching `.usdz` files. Add those files
and set each variant's `iosSrc` in `src/data/products.ts` when USDZ exports are
available.
