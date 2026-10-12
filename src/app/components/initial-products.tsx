"use client";

import Image from "next/image";
import { useState } from "react";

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
      "/images/initial1.1beauty.svg",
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
      "/images/initial2.1essentials.svg",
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
      "/images/initial3.1essentials.svg",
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
      "/images/initial4.1trendy.svg",
      "/images/initial4.2trendy.svg",
      "/images/initial4.3trendy.svg",
      "/images/initial4.4trendy.svg",
    ],
  },
];

const filters: readonly ProductFilter[] = [
  "All",
  "Beauty",
  "Home essentials",
  "Trendy",
];

export default function InitialProducts() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("All");
  const [selectedImages, setSelectedImages] = useState<Record<string, number>>({});
  const visibleProducts = products.filter(
    (product) => activeFilter === "All" || product.category === activeFilter,
  );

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
                    <Image alt="" fill sizes="72px" src={image} />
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
                <p>Prototype currently in development</p>
                <div className="concept-footer">
                  <span className="progress-pill building"><i />Prototype in progress</span>
                  <a href="#join" aria-label={`Join the community to support ${product.name}`}>
                    Support idea <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="demo-note">
        Temporary image placeholders are shown for all 16 image slots. Replace them with your
        product images and add each product’s name and description when ready.
      </p>
    </>
  );
}
