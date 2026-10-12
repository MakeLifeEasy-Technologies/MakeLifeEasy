# MakeLifeEasy image slots

The four initial prototype cards each have four image views. Keep the supplied product order and category suffixes:

- Product 1, Beauty: `initial1.1beauty.svg` through `initial1.4beauty.svg`
- Product 2, Home essentials: `initial2.1essentials.svg` through `initial2.4essentials.svg`
- Product 3, Home essentials: `initial3.1essentials.svg` through `initial3.4essentials.svg`
- Product 4, Trendy: `initial4.1trendy.svg` through `initial4.4trendy.svg`

The `.svg` files are temporary original placeholders. For photographic `.webp`, `.jpg`, or `.png` files, add the matching images here and update their paths in `src/app/components/initial-products.tsx`; do not put raster image data in an `.svg` file. The first image in each set is the default card image, and the four thumbnail controls switch views.

See the root `PRODUCT_IMAGE_GUIDE.txt` for the complete ordered file list and replacement instructions. Use landscape images (about 3:2). Only share product details and images that are intended to be public; watermarks can discourage reuse but cannot prevent screenshots or copying.
