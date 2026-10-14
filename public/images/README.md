# MakeLifeEasy prototype images

The first JPEG for each of the four products is now wired as the default large
card image and first selected thumbnail:

- Product 1, Beauty: `initial1.1beauty.jpeg`
- Product 2, Home essentials: `initial2.1essentials.jpeg`
- Product 3, Home essentials: `initial3.1essentials.jpeg`
- Product 4, Trendy: `initial4.1trendy.jpeg` through `initial4.4trendy.jpeg`

Products 1-3 currently have temporary SVGs for image views 2-4. Replace those
with the corresponding `.jpeg` files and update `src/app/components/initial-products.tsx`
to point to the JPEG names. Product 4's four JPEG images are already connected.
The same four views are available in both the card thumbnails and the View
details modal, which also has previous/next arrows.

See the repository-root `PRODUCT_IMAGE_GUIDE.txt` for the exact 16 filenames
and their order. The current product titles/details remain placeholders until
the founder provides final copy. The guide does not assert product claims based
on text embedded in concept images.
