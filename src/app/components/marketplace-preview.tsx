"use client";

import { useState } from "react";

import { useAuthDemo, type DemoRole } from "./auth-demo-provider";

const listings = [
  { category: "Beauty", color: "rose", status: "Available · demo listing" },
  { category: "Home essentials", color: "sage", status: "Available · demo listing" },
  { category: "Trendy", color: "sand", status: "Available · demo listing" },
];
const purchaseRoles: readonly DemoRole[] = ["user", "patron"];

export default function MarketplacePreview() {
  const { requestAccess } = useAuthDemo();
  const [message, setMessage] = useState("");
  const [selectedListing, setSelectedListing] = useState<(typeof listings)[number] | null>(null);

  return (
    <>
      <div className="marketplace-listing-grid">
        {listings.map((listing, index) => (
          <article className="marketplace-listing-card" key={listing.category}>
            <div className={`marketplace-listing-art ${listing.color}`}>
              <span aria-hidden="true" className="listing-art-shape" />
              <span className="listing-approved">✓ ADMIN APPROVED · DEMO</span>
              <button
                aria-label={`View details for example ${listing.category} product`}
                className="listing-art-open"
                onClick={() => setSelectedListing(listing)}
                type="button"
              />
            </div>
            <div className="marketplace-listing-info">
              <div className="listing-card-meta">
                <span>{listing.category}</span>
                <span className="listing-available-dot">●</span>
              </div>
              <h3>
                <button
                  className="listing-open-title"
                  onClick={() => setSelectedListing(listing)}
                  type="button"
                >
                  Example {listing.category} product
                </button>
              </h3>
              <p>{listing.status}. Example layout only; no real seller or product is represented.</p>
              <div className="listing-buy-row">
                <span className="listing-stage">Finished product</span>
                <div className="listing-actions">
                  <button className="listing-details-button" onClick={() => setSelectedListing(listing)} type="button">Product details</button>
                  <button
                    className="listing-buy-button"
                    onClick={() => setSelectedListing(listing)}
                    type="button"
                  >
                    Buy now <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
              <span className="listing-sequence">STORE EXAMPLE {String(index + 1).padStart(2, "0")}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="mock-catalog-note">
        These are public mock listings to demonstrate the completed-product experience. In the
        real store, guests can browse product details; checkout requires an account and is not
        enabled in this mock.
      </p>
      {message && <p className="action-feedback" role="status">{message}</p>}
      {selectedListing && (
        <div
          className="product-detail-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedListing(null);
          }}
        >
          <section aria-labelledby="approved-product-title" aria-modal="true" className="product-detail-dialog" role="dialog">
            <button aria-label="Close product details" className="demo-auth-close" onClick={() => setSelectedListing(null)} type="button">×</button>
            <div className={`marketplace-listing-art ${selectedListing.color} approved-detail-art`} role="img" aria-label={`Illustrative ${selectedListing.category} product preview`}>
              <span className="listing-art-shape" />
              <span className="listing-approved">✓ APPROVED FOR SALE · DEMO</span>
              <span className="image-watermark">MAKELIFEEASY · MOCK LISTING</span>
            </div>
            <div className="product-detail-copy approved-detail-copy">
              <div className="concept-meta">
                <span>DEMO STORE · {selectedListing.category.toUpperCase()}</span>
                <span className="progress-pill available"><i />Available · example</span>
              </div>
              <h2 id="approved-product-title">Example {selectedListing.category} product</h2>
              <p className="approved-seller-credit">Seller profile: <strong>Demo seller · placeholder</strong></p>
              <p>This is a mock approved listing so you can preview how a finished product&apos;s details will appear. The seller will provide the real product title, description, images, and specifications.</p>
              <div className="approved-product-facts">
                <div><span>Sale status</span><strong>Admin approved · demo</strong></div>
                <div><span>Availability</span><strong>Available · demo</strong></div>
                <div><span>Price</span><strong>Not configured</strong></div>
                <div><span>Shipping / returns</span><strong>Not configured</strong></div>
              </div>
              <button
                className="button button-dark detail-support-button"
                onClick={() =>
                  requestAccess("continue to checkout", purchaseRoles, () =>
                    setMessage("Demo sign-in succeeded. Checkout is not live; no order or payment was created."),
                  )
                }
                type="button"
              >
                Continue to buying flow
              </button>
              <small>Guest visitors can view this detail preview. Sign-in is required to preview checkout; payments are disabled.</small>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
