import MarketplacePreview from "./marketplace-preview";

export default function StorefrontPreview() {
  return (
    <section aria-labelledby="storefront-title" className="store-section" id="marketplace">
      <div className="page-shell">
        <div className="section-heading store-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> THE MAKELIFEEASY STORE</div>
            <h2 id="storefront-title">A multi-purpose store for everyday discovery.</h2>
            <p>
              Shop finished, admin-approved products across categories. Explore the initial
              innovations too—or discover concept-stage ideas further down the page.
            </p>
          </div>
          <span className="store-status">SHOP · DISCOVER · SUPPORT</span>
        </div>
        <div aria-label="Store categories" className="store-categories">
          <span>Beauty</span>
          <span>Home essentials</span>
          <span>Trendy</span>
          <span>More categories as the store grows</span>
        </div>
        <MarketplacePreview />
      </div>
    </section>
  );
}
