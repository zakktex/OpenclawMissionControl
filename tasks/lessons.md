# Lessons Learned

## Patterns to Avoid

- 2026-03-20: `create-next-app` rejects directory names with capital letters (npm naming restriction). Rule: when scaffolding in a PascalCase directory, create in a temp directory and copy files over.
- 2026-03-20: Next.js `Image` component can convert PNG to WebP during optimization, which may lose alpha transparency. Rule: use native `<img>` tags for images that require transparent backgrounds.
- 2026-03-20: Sharp's simple threshold-based background removal (checking r/g/b > 240) is too strict for real images with anti-aliased edges. Rule: use flood-fill from edges with a lower threshold (~190) for proper background removal.
- 2026-03-20: Browser aggressively caches images. Rule: when replacing an image file, rename it (e.g. `-v2`) to bust the cache instead of relying on hard refresh.

## Rules

1. Always scaffold Next.js in a lowercase temp directory, then move files to the real project directory if the folder name has capitals.
2. Use native `<img>` instead of Next.js `<Image>` for transparent PNGs to avoid lossy WebP conversion.
3. When removing image backgrounds programmatically, use flood-fill from edges (not global threshold) with threshold ~190.
4. Cache-bust image filenames when replacing assets during development.
5. When user says "scrap it" or "remove it" — just do it cleanly, don't try to salvage.
