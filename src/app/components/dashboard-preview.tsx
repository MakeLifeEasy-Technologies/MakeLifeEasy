"use client";

import { useState } from "react";

type DashboardView = "customer" | "vendor";

export default function DashboardPreview() {
  const [view, setView] = useState<DashboardView>("customer");

  return (
    <section aria-labelledby="dashboard-preview-title" className="dashboard-showcase">
      <div className="dashboard-showcase-copy">
        <div className="store-eyebrow"><span /> A CLEAR PLACE TO PICK UP WHERE YOU LEFT OFF</div>
        <h2 id="dashboard-preview-title">Your local life,<br /><em>all in one view.</em></h2>
        <p>
          A customer dashboard helps you keep up with followed vendors and your InventStore
          activity. A vendor dashboard brings your profile, products, and community signals
          together.
        </p>
        <div aria-label="Choose a dashboard preview" className="dashboard-view-tabs" role="group">
          <button
            aria-controls="dashboard-panel"
            aria-pressed={view === "customer"}
            className={view === "customer" ? "active" : ""}
            id="customer-dashboard-tab"
            onClick={() => setView("customer")}
            type="button"
          >
            Customer view
          </button>
          <button
            aria-controls="dashboard-panel"
            aria-pressed={view === "vendor"}
            className={view === "vendor" ? "active" : ""}
            id="vendor-dashboard-tab"
            onClick={() => setView("vendor")}
            type="button"
          >
            Vendor view
          </button>
        </div>
      </div>
      <div
        aria-labelledby={view === "customer" ? "customer-dashboard-tab" : "vendor-dashboard-tab"}
        className="dashboard-mock"
        id="dashboard-panel"
        role="region"
        tabIndex={0}
      >
        <div className="dashboard-mock-topbar">
          <span aria-hidden="true" className="dashboard-mock-mark">m</span>
          <strong>My dashboard</strong>
          <span className="dashboard-mock-preview">ILLUSTRATIVE PREVIEW</span>
        </div>
        {view === "customer" ? (
          <>
            <div className="dashboard-greeting">
              <span>CUSTOMER PROFILE</span>
              <h3>Your community, at a glance.</h3>
            </div>
            <div className="dashboard-stat-grid customer-stat-grid">
              <article><span>YOUR CITY</span><strong>Choose your city</strong><small>Set your local discovery area</small></article>
              <article><span>FOLLOWING</span><strong>Your vendors</strong><small>Latest products in one feed</small></article>
              <article><span>INVENTSCORE</span><strong>Your contributions</strong><small>Ideas, likes & reposts</small></article>
            </div>
            <div className="dashboard-mock-lower">
              <div className="dashboard-mock-panel">
                <span className="dashboard-panel-label">YOUR HOME FEED</span>
                <strong>New from vendors you follow</strong>
                <p>Product updates and community posts, latest first.</p>
              </div>
              <div className="dashboard-mock-panel dashboard-accent-panel">
                <span className="dashboard-panel-label">INVENTSTORE</span>
                <strong>Your ideas stay with you</strong>
                <p>Needs and suggestions gathered on your profile.</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="dashboard-greeting vendor-dashboard-greeting">
              <span>VENDOR PROFILE</span>
              <h3>Your shop, growing with its community.</h3>
              <span className="dashboard-verified-example"><i aria-hidden="true">✓</i> Green tick shown after verification</span>
            </div>
            <div className="dashboard-stat-grid vendor-stat-grid">
              <article><span>PRODUCTS</span><strong>Your catalog</strong><small>Product count at a glance</small></article>
              <article><span>FOLLOWERS</span><strong>Your community</strong><small>People keeping up with your shop</small></article>
              <article><span>SELLERSCORE</span><strong>Product likes</strong><small>Community response across products</small></article>
            </div>
            <div className="dashboard-mock-lower">
              <div className="dashboard-mock-panel">
                <span className="dashboard-panel-label">PRODUCT OVERVIEW</span>
                <strong>See each product’s response</strong>
                <p>Open a product to review its community activity.</p>
              </div>
              <div className="dashboard-mock-panel dashboard-accent-panel">
                <span className="dashboard-panel-label">SALES</span>
                <strong>Understand what’s moving</strong>
                <p>Sales details appear when available in the live service.</p>
              </div>
            </div>
          </>
        )}
      </div>
      <p className="dashboard-preview-disclaimer">
        Illustrative dashboard concept only. No accounts, activity, scores, product totals, or
        sales data are connected.
      </p>
    </section>
  );
}
