# AR model paths

GLB files copied from `/home/silicon/Desktop/3D` are used for the browser 3D
preview and Android/WebXR launch paths.

The current app references these GLB paths:

- `sofa-gray.glb`
- `sofa-blue.glb`
- `sofa-cream.glb`
- `chair-black.glb`
- `chair-cognac.glb`
- `coffee-table-oak.glb`
- `coffee-table-walnut.glb`
- `office-chair-charcoal.glb`
- `office-chair-white.glb`
- `floor-lamp-brass.glb`
- `floor-lamp-black.glb`

iPhone and iPad AR Quick Look requires matching `.usdz` files. When those are
available, add `iosSrc` back to each matching product variant in
`src/data/products.ts`.
