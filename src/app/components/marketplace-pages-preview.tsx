"use client";

import { useState } from "react";

type StorePage = "home" | "explore" | "leaderboard";
type ExploreScope = "region" | "statewide";
type LeaderboardScope = "region" | "statewide";
type SearchKind = "products" | "vendors";

type PreviewVendor = {
  id: string;
  name: string;
  city: string;
  verified: boolean;
};

type PreviewProduct = {
  id: string;
  category: string;
  city: string;
  vendorId: string;
};

const storePages: readonly { id: StorePage; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "leaderboard", label: "Leaderboard" },
];

const previewVendors: readonly PreviewVendor[] = [
  { id: "vendor-coimbatore-01", name: "Vendor profile preview 01", city: "Coimbatore", verified: true },
  { id: "vendor-chennai-02", name: "Vendor profile preview 02", city: "Chennai", verified: false },
  { id: "vendor-madurai-03", name: "Vendor profile preview 03", city: "Madurai", verified: true },
  { id: "vendor-coimbatore-04", name: "Vendor profile preview 04", city: "Coimbatore", verified: false },
];

const previewProducts: readonly PreviewProduct[] = [
  { id: "product-preview-01", category: "Home essentials", city: "Coimbatore", vendorId: "vendor-coimbatore-01" },
  { id: "product-preview-02", category: "Beauty", city: "Coimbatore", vendorId: "vendor-coimbatore-04" },
  { id: "product-preview-03", category: "Trendy", city: "Chennai", vendorId: "vendor-chennai-02" },
  { id: "product-preview-04", category: "Home essentials", city: "Madurai", vendorId: "vendor-madurai-03" },
];

function PreviewProductCard({
  product,
  onVendorClick,
}: {
  product: PreviewProduct;
  onVendorClick: (vendorId: string) => void;
}) {
  const vendor = previewVendors.find((candidate) => candidate.id === product.vendorId);

  return (
    <article className="screen-product-card">
      <div aria-hidden="true" className="screen-product-art"><span /></div>
      <div className="screen-product-copy">
        <span>{product.category} · PRODUCT PREVIEW</span>
        <strong>Product preview</strong>
        <small>{product.city} · Illustrative listing</small>
        {vendor && (
          <span className="screen-posted-by">
            Posted by{" "}
            <button onClick={() => onVendorClick(vendor.id)} type="button">
              {vendor.name}
            </button>
          </span>
        )}
      </div>
      <span aria-hidden="true" className="screen-product-like">♡</span>
    </article>
  );
}

function VendorSearchCard({
  vendor,
  onVendorClick,
}: {
  vendor: PreviewVendor;
  onVendorClick: (vendorId: string) => void;
}) {
  return (
    <article className="screen-vendor-search-card">
      <span aria-hidden="true" className="screen-vendor-avatar small">V</span>
      <span className="screen-vendor-search-copy">
        <strong>{vendor.name}</strong>
        <small>{vendor.city} · Vendor profile preview</small>
      </span>
      {vendor.verified && <span aria-label="Illustrative verification tick" className="screen-verification-tick">✓</span>}
      <button onClick={() => onVendorClick(vendor.id)} type="button">View profile</button>
    </article>
  );
}

export default function MarketplacePagesPreview() {
  const [activePage, setActivePage] = useState<StorePage>("home");
  const [exploreScope, setExploreScope] = useState<ExploreScope>("region");
  const [leaderboardScope, setLeaderboardScope] = useState<LeaderboardScope>("region");
  const [searchKind, setSearchKind] = useState<SearchKind>("products");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState<string | null>(null);
  const selectedVendor = previewVendors.find((vendor) => vendor.id === selectedVendorId) ?? null;
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const scopedVendors = previewVendors.filter(
    (vendor) => exploreScope === "statewide" || vendor.city === "Coimbatore",
  );
  const matchingProducts = previewProducts.filter((product) => {
    const vendor = previewVendors.find((candidate) => candidate.id === product.vendorId);
    const matchesScope = exploreScope === "statewide" || product.city === "Coimbatore";
    const matchesQuery =
      !normalizedQuery ||
      product.category.toLocaleLowerCase().includes(normalizedQuery) ||
      product.city.toLocaleLowerCase().includes(normalizedQuery) ||
      Boolean(vendor?.name.toLocaleLowerCase().includes(normalizedQuery));
    return matchesScope && matchesQuery;
  });
  const matchingVendors = scopedVendors.filter(
    (vendor) =>
      !normalizedQuery ||
      vendor.name.toLocaleLowerCase().includes(normalizedQuery) ||
      vendor.city.toLocaleLowerCase().includes(normalizedQuery),
  );

  return (
    <section aria-labelledby="store-pages-title" className="store-pages-section" id="store-screens">
      <div className="page-shell">
        <div className="store-pages-heading">
          <div>
            <div className="store-eyebrow"><span /> A GLIMPSE INSIDE PRODUCT STORE TN</div>
            <h2 id="store-pages-title">Different pages.<br /><em>One connected local store.</em></h2>
          </div>
          <p>
            Customers and vendors can both discover products from across the marketplace.
            Home starts with the latest from local vendors you follow; Explore opens up the
            region and Tamil Nadu, with search for both products and vendors.
          </p>
        </div>

        <div className="store-pages-window">
          <div className="store-pages-window-top">
            <div className="store-window-brand"><span aria-hidden="true">m</span> Product Store TN</div>
            <div className="store-window-location"><span aria-hidden="true">⌖</span> Coimbatore <span aria-hidden="true">⌄</span></div>
            <span className="store-window-demo">ILLUSTRATIVE SCREEN PREVIEW</span>
          </div>
          <div aria-label="Preview a Product Store TN page" className="store-pages-tabs" role="group">
            {storePages.map((page) => (
              <button
                aria-pressed={activePage === page.id}
                className={activePage === page.id ? "active" : ""}
                key={page.id}
                onClick={() => setActivePage(page.id)}
                type="button"
              >
                {page.label}
              </button>
            ))}
          </div>

          {activePage === "home" && (
            <div aria-label="Home page preview" className="store-screen-content">
              <div className="store-screen-heading">
                <div><span>YOUR HOME</span><h3>Close to home, latest first.</h3></div>
                <span className="store-screen-filter">Following vendors</span>
              </div>
              <div className="store-screen-feed-note"><span aria-hidden="true">⌖</span> Coimbatore · Vendors you follow</div>
              <div className="screen-product-grid">
                {previewProducts.slice(0, 2).map((product) => (
                  <PreviewProductCard key={product.id} onVendorClick={setSelectedVendorId} product={product} />
                ))}
              </div>
              <article className="home-inventstore-card">
                <div className="home-inventstore-heading">
                  <span className="home-inventstore-mark" aria-hidden="true">i</span>
                  <div><span>INVENTSTORE · COMMUNITY</span><strong>A useful idea from the community</strong></div>
                  <span className="home-inventstore-score">InventScore</span>
                </div>
                <p>Have a product need or an idea to improve something? Share it, like it, or repost it.</p>
                <div className="home-inventstore-actions"><span>♡ Like</span><span>↻ Repost</span><span>Build your InventScore</span></div>
              </article>
              <p className="store-screen-footnote">Your home feed gives priority to recent products and posts from local vendors you follow.</p>
            </div>
          )}

          {activePage === "explore" && (
            <div aria-label="Explore page preview" className="store-screen-content">
              <div className="store-screen-heading">
                <div><span>DISCOVER MORE</span><h3>Explore products and vendors.</h3></div>
                <span className="store-screen-filter">Search · Categories · Filters</span>
              </div>
              <div aria-label="Explore marketplace scope" className="scope-switch" role="group">
                <button
                  aria-pressed={exploreScope === "region"}
                  className={exploreScope === "region" ? "active" : ""}
                  onClick={() => setExploreScope("region")}
                  type="button"
                >
                  Near Coimbatore
                </button>
                <button
                  aria-pressed={exploreScope === "statewide"}
                  className={exploreScope === "statewide" ? "active" : ""}
                  onClick={() => setExploreScope("statewide")}
                  type="button"
                >
                  Across Tamil Nadu
                </button>
              </div>
              <div aria-label="Search the marketplace" className="marketplace-search">
                <label className="marketplace-search-input">
                  <span aria-hidden="true">⌕</span>
                  <input
                    aria-label={`Search ${searchKind}`}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={searchKind === "products" ? "Search products, categories or vendors" : "Search vendors or cities"}
                    type="search"
                    value={searchQuery}
                  />
                </label>
                <div aria-label="Search by" className="search-kind-switch" role="group">
                  <button
                    aria-pressed={searchKind === "products"}
                    className={searchKind === "products" ? "active" : ""}
                    onClick={() => setSearchKind("products")}
                    type="button"
                  >
                    Products
                  </button>
                  <button
                    aria-pressed={searchKind === "vendors"}
                    className={searchKind === "vendors" ? "active" : ""}
                    onClick={() => setSearchKind("vendors")}
                    type="button"
                  >
                    Vendors
                  </button>
                </div>
              </div>
              <p className="seller-explore-note">Open to customers and vendors · Browse the same marketplace</p>
              <div aria-live="polite" className="screen-search-results">
                {searchKind === "products" ? (
                  matchingProducts.length ? (
                    <div className="screen-product-grid">
                      {matchingProducts.map((product) => (
                        <PreviewProductCard key={product.id} onVendorClick={setSelectedVendorId} product={product} />
                      ))}
                    </div>
                  ) : <p className="store-search-empty">No illustrative product previews match that search.</p>
                ) : (
                  matchingVendors.length ? (
                    <div className="screen-vendor-search-list">
                      {matchingVendors.map((vendor) => (
                        <VendorSearchCard key={vendor.id} onVendorClick={setSelectedVendorId} vendor={vendor} />
                      ))}
                    </div>
                  ) : <p className="store-search-empty">No illustrative vendor previews match that search.</p>
                )}
              </div>
              <p className="store-screen-footnote">Search previews matching products or vendors; filters narrow the view, and popular products can be prioritized.</p>
            </div>
          )}

          {activePage === "leaderboard" && (
            <div aria-label="Vendor leaderboard page preview" className="store-screen-content">
              <div className="store-screen-heading">
                <div><span>VENDOR LEADERBOARD</span><h3>Recognizing local momentum.</h3></div>
                <span className="store-screen-filter">Top 3 vendors</span>
              </div>
              <div aria-label="Leaderboard region" className="scope-switch" role="group">
                <button
                  aria-pressed={leaderboardScope === "region"}
                  className={leaderboardScope === "region" ? "active" : ""}
                  onClick={() => setLeaderboardScope("region")}
                  type="button"
                >
                  Coimbatore region
                </button>
                <button
                  aria-pressed={leaderboardScope === "statewide"}
                  className={leaderboardScope === "statewide" ? "active" : ""}
                  onClick={() => setLeaderboardScope("statewide")}
                  type="button"
                >
                  Tamil Nadu overall
                </button>
              </div>
              <div className="screen-leaderboard-list">
                {[1, 2, 3].map((rank) => (
                  <div className="screen-leaderboard-row" key={rank}>
                    <span className="screen-leaderboard-rank">{String(rank).padStart(2, "0")}</span>
                    <span aria-hidden="true" className="screen-vendor-avatar small">V</span>
                    <strong>Vendor profile preview</strong>
                    <span>{leaderboardScope === "region" ? "Regional" : "Tamil Nadu"} · Seller Score</span>
                  </div>
                ))}
              </div>
              <p className="store-screen-footnote">Regional and statewide top-three rankings are planned. Names and positions here are illustrative, not actual rankings.</p>
            </div>
          )}
        </div>
        <p className="store-pages-disclaimer">
          These screens illustrate the intended experience only. Vendor profiles, product listings,
          rankings, search, and sales information are not connected to live data.
        </p>
      </div>
      {selectedVendor && (
        <div
          className="vendor-profile-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedVendorId(null);
          }}
        >
          <section
            aria-labelledby="preview-vendor-profile-title"
            aria-modal="true"
            className="vendor-profile-dialog"
            role="dialog"
          >
            <button
              aria-label="Close vendor profile"
              className="vendor-profile-close"
              onClick={() => setSelectedVendorId(null)}
              type="button"
            >
              ×
            </button>
            <span className="vendor-profile-kicker">VENDOR PROFILE PREVIEW</span>
            <div className="vendor-profile-heading">
              <span aria-hidden="true" className="screen-vendor-avatar profile-avatar">V</span>
              <div>
                <h2 id="preview-vendor-profile-title">{selectedVendor.name}</h2>
                <p>{selectedVendor.city} · Regional vendor preview</p>
              </div>
              {selectedVendor.verified && (
                <span aria-label="Illustrative verification tick" className="screen-verification-tick">✓</span>
              )}
            </div>
            <p className="vendor-profile-description">
              A shop introduction and product collection would appear here, helping customers
              learn who posted the product and explore the vendor’s other listings.
            </p>
            <div className="vendor-profile-facts">
              <span>Products<strong>Vendor catalog preview</strong></span>
              <span>Community<strong>Followers & Seller Score</strong></span>
              <span>Verification<strong>{selectedVendor.verified ? "Green tick · illustrative" : "Not verified · illustrative"}</strong></span>
            </div>
            <p className="vendor-profile-disclaimer">Illustrative vendor profile. This is not a real business account or verification record.</p>
          </section>
        </div>
      )}
    </section>
  );
}
