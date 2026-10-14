"use client";

import Image from "next/image";
import { useState } from "react";

import { useAuthDemo, type DemoRole } from "./auth-demo-provider";

type ProductCategory = "Beauty" | "Home essentials" | "Trendy";
type ProductFilter = "All" | ProductCategory;

type InitialProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  images: readonly string[];
};

const products: readonly InitialProduct[] = [
  {
    id: "initial1",
    name: "Initial product 01",
    category: "Beauty",
    images: [
      "/images/initial1.1beauty.jpeg",
      "/images/initial1.2beauty.svg",
      "/images/initial1.3beauty.svg",
      "/images/initial1.4beauty.svg",
    ],
  },
  {
    id: "initial2",
    name: "Initial product 02",
    category: "Home essentials",
    images: [
      "/images/initial2.1essentials.jpeg",
      "/images/initial2.2essentials.svg",
      "/images/initial2.3essentials.svg",
      "/images/initial2.4essentials.svg",
    ],
  },
  {
    id: "initial3",
    name: "Initial product 03",
    category: "Home essentials",
    images: [
      "/images/initial3.1essentials.jpeg",
      "/images/initial3.2essentials.svg",
      "/images/initial3.3essentials.svg",
      "/images/initial3.4essentials.svg",
    ],
  },
  {
    id: "initial4",
    name: "Initial product 04",
    category: "Trendy",
    images: [
      "/images/initial4.1trendy.jpeg",
      "/images/initial4.2trendy.jpeg",
      "/images/initial4.3trendy.jpeg",
      "/images/initial4.4trendy.jpeg",
    ],
  },
];

const filters: readonly ProductFilter[] = [
  "All",
  "Beauty",
  "Home essentials",
  "Trendy",
];
const communityRoles: readonly DemoRole[] = ["user", "patron", "seller", "admin", "superadmin"];

export default function InitialProducts() {
  const { requestAccess, likedIdeaIds, followedCreatorIds, toggleIdeaLike, toggleCreatorFollow } = useAuthDemo();
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("All");
  const [selectedImages, setSelectedImages] = useState<Record<string, number>>({});
  const founderId = "aravindh-raam";
  const [detailsProductId, setDetailsProductId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const visibleProducts = products.filter(
    (product) => activeFilter === "All" || product.category === activeFilter,
  );
  const detailsProduct = products.find((product) => product.id === detailsProductId);

  const toggleSupport = (productId: string) => {
    toggleIdeaLike(productId);
    setFeedback("Your mock like was updated in browser memory only; no server data was changed.");
  };

  const toggleFollowFounder = () => {
    toggleCreatorFollow(founderId);
    setFeedback("Your mock creator follow was updated in browser memory only; no server data was changed.");
  };

  const selectDetailsImage = (imageIndex: number) => {
    if (!detailsProduct) return;
    const wrappedIndex = (imageIndex + detailsProduct.images.length) % detailsProduct.images.length;
    setSelectedImages((current) => ({ ...current, [detailsProduct.id]: wrappedIndex }));
  };

  return (
    <>
      <div className="product-filter-bar" aria-label="Filter prototypes by category">
        <span className="filter-label">EXPLORE BY CATEGORY</span>
        <div className="product-filters" role="group" aria-label="Product categories">
          {filters.map((filter) => {
            const count =
              filter === "All"
                ? products.length
                : products.filter((product) => product.category === filter).length;

            return (
              <button
                aria-pressed={activeFilter === filter}
                className={`filter-button${activeFilter === filter ? " active" : ""}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter} <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="filter-result" aria-live="polite">
        Showing {visibleProducts.length} prototype{visibleProducts.length === 1 ? "" : "s"}
        {activeFilter !== "All" ? ` in ${activeFilter}` : ""}
      </p>
      <div className="concept-grid">
        {visibleProducts.map((product) => {
          const selectedImage = selectedImages[product.id] ?? 0;

          return (
            <article className="concept-card" key={product.id}>
              <div className="concept-art initial-art">
                <Image
                  alt={`${product.name}, ${product.category} category, prototype image ${selectedImage + 1}`}
                  className="concept-image"
                  fill
                  priority={product.id === "initial1"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  src={product.images[selectedImage]}
                />
                <span className="image-number">INITIAL {product.id.slice(-1)}</span>
                <span className="prototype-ribbon">PROTOTYPE</span>
                <span className="image-watermark" aria-label="MakeLifeEasy concept preview attribution">MAKELIFEEASY · CONCEPT PREVIEW</span>
              </div>
              <div className="product-thumbnails" role="group" aria-label={`${product.name} images`}>
                {product.images.map((image, index) => (
                  <button
                    aria-label={`Show image ${index + 1} of ${product.name}`}
                    aria-pressed={selectedImage === index}
                    className={`product-thumb${selectedImage === index ? " selected" : ""}`}
                    key={image}
                    onClick={() =>
                      setSelectedImages((current) => ({ ...current, [product.id]: index }))
                    }
                    type="button"
                  >
                    <Image alt="" height={34} sizes="43px" src={image} width={43} />
                  </button>
                ))}
                <span className="gallery-caption">{selectedImage + 1} / 4 views</span>
              </div>
              <div className="concept-info">
                <div className="concept-meta">
                  <span>FIRST FOUR · {product.id.toUpperCase()}</span>
                  <span className="category-pill">{product.category}</span>
                </div>
                <h3>{product.name}</h3>
                <p className="creator-byline">By <a href="#founder-profile"><strong>Aravindh Raam</strong> · MakeLifeEasy founder</a></p>
                <p>Prototype currently in development</p>
                <div className="concept-footer">
                  <span className="progress-pill building"><i />Prototype in progress</span>
                  <div className="idea-card-actions">
                    <button className="idea-details-button" onClick={() => setDetailsProductId(product.id)} type="button">View details</button>
                    <button
                      aria-pressed={likedIdeaIds.has(product.id)}
                      className="idea-support-button"
                      onClick={() => requestAccess("vote and support ideas", communityRoles, () => toggleSupport(product.id))}
                      type="button"
                    >
                      {likedIdeaIds.has(product.id) ? "Liked / supported ✓" : "Like / support ♡"}
                    </button>
                    <button
                      aria-pressed={followedCreatorIds.has(founderId)}
                      className="idea-follow-button"
                      onClick={() => requestAccess("follow / subscribe to the creator", communityRoles, toggleFollowFounder)}
                      type="button"
                    >
                      {followedCreatorIds.has(founderId) ? "Following ✓" : "Follow creator +"}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="demo-note">
        Products 1–3 use temporary placeholders for image views 2–4; all four views for product 4
        are connected. These prototypes are not Product Store TN listings and are not for sale.
        Voting prompts visitors to sign in to the local demo.
      </p>
      {feedback && <p className="action-feedback" role="status">{feedback}</p>}
      {detailsProduct && (
        <div className="product-detail-backdrop" onClick={(event) => {
          if (event.target === event.currentTarget) setDetailsProductId(null);
        }}>
          <section aria-labelledby="idea-detail-title" aria-modal="true" className="product-detail-dialog" role="dialog">
            <button aria-label="Close product details" className="demo-auth-close" onClick={() => setDetailsProductId(null)} type="button">×</button>
            <div className="product-detail-image-wrap">
              <Image
                alt={`${detailsProduct.name}, ${detailsProduct.category} prototype image`}
                className="product-detail-image"
                fill
                sizes="(max-width: 700px) 100vw, 48vw"
                src={detailsProduct.images[selectedImages[detailsProduct.id] ?? 0]}
              />
              <button
                aria-label="Show previous product image"
                className="detail-gallery-arrow detail-gallery-previous"
                onClick={() => selectDetailsImage((selectedImages[detailsProduct.id] ?? 0) - 1)}
                type="button"
              >
                ‹
              </button>
              <button
                aria-label="Show next product image"
                className="detail-gallery-arrow detail-gallery-next"
                onClick={() => selectDetailsImage((selectedImages[detailsProduct.id] ?? 0) + 1)}
                type="button"
              >
                ›
              </button>
              <span className="image-watermark" aria-label="MakeLifeEasy concept preview attribution">MAKELIFEEASY · CONCEPT PREVIEW</span>
              <span className="prototype-ribbon">PROTOTYPE · NOT FOR SALE</span>
              <div aria-label={`${detailsProduct.name} image gallery`} className="detail-gallery-thumbnails" role="group">
                {detailsProduct.images.map((image, index) => {
                  const isSelected = (selectedImages[detailsProduct.id] ?? 0) === index;
                  return (
                    <button
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={isSelected}
                      className={`detail-gallery-thumb${isSelected ? " selected" : ""}`}
                      key={image}
                      onClick={() => selectDetailsImage(index)}
                      type="button"
                    >
                      <Image alt="" height={42} sizes="54px" src={image} width={54} />
                    </button>
                  );
                })}
                <span className="detail-gallery-count">{(selectedImages[detailsProduct.id] ?? 0) + 1} / {detailsProduct.images.length}</span>
              </div>
            </div>
            <div className="product-detail-copy">
              <div className="concept-meta"><span>MAKE LIFEEASY · INITIAL {detailsProduct.id.slice(-1)}</span><span className="category-pill">{detailsProduct.category}</span></div>
              <h2 id="idea-detail-title">{detailsProduct.name}</h2>
              <span className="progress-pill building"><i />Prototype in progress</span>
              <div className="detail-divider" />
              <h3>About this idea</h3>
              <p>This is one of the founder’s first four product innovations. It is currently in prototype development. The product-specific name and description will be added when provided by the creator.</p>
              <div className="creator-detail-credit">Created by <a href="#founder-profile"><strong>Aravindh Raam</strong></a> · Follow the creator for updates.</div>
              <div className="detail-facts"><span>Category<strong>{detailsProduct.category}</strong></span><span>Current stage<strong>Prototype in progress</strong></span><span>Can be viewed<strong>Everyone</strong></span><span>Buy option<strong>Not available yet</strong></span></div>
              <button
                className="button button-dark detail-support-button"
                onClick={() => requestAccess("vote and support ideas", communityRoles, () => toggleSupport(detailsProduct.id))}
                type="button"
              >
                {likedIdeaIds.has(detailsProduct.id) ? "Liked / supported ✓" : "Sign in to like / support"}
              </button>
              <button className="detail-follow-button" onClick={() => requestAccess("follow / subscribe to the creator", communityRoles, toggleFollowFounder)} type="button">
                {followedCreatorIds.has(founderId) ? "Following MakeLifeEasy founder ✓" : "Follow / subscribe to MakeLifeEasy founder"}
              </button>
              <small>Community voting is free after sign-in. This prototype cannot be purchased until finished and approved.</small>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
