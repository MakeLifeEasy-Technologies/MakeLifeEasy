"use client";

import { useState } from "react";

type ProfileType = "customer" | "vendor";

export default function ProfilePagesPreview() {
  const [profileType, setProfileType] = useState<ProfileType>("customer");

  return (
    <section aria-labelledby="profile-pages-title" className="profile-pages-section" id="profile-pages">
      <div className="page-shell">
        <div className="profile-pages-heading">
          <div>
            <div className="store-eyebrow"><span /> A PROFILE THAT REFLECTS HOW YOU TAKE PART</div>
            <h2 id="profile-pages-title">See the person<br /><em>behind the activity.</em></h2>
          </div>
          <p>
            Switch between a customer profile, with their InventStore ideas and inventions,
            and a vendor profile, with the shop and products they share.
          </p>
        </div>

        <div aria-label="Choose a profile preview" className="profile-type-switch" role="group">
          <button
            aria-pressed={profileType === "customer"}
            className={profileType === "customer" ? "active" : ""}
            onClick={() => setProfileType("customer")}
            type="button"
          >
            Customer profile
          </button>
          <button
            aria-pressed={profileType === "vendor"}
            className={profileType === "vendor" ? "active" : ""}
            onClick={() => setProfileType("vendor")}
            type="button"
          >
            Vendor profile
          </button>
        </div>

        <div aria-live="polite" className="public-profile-preview">
          <div className="public-profile-main">
            <div className="public-profile-identity">
              <span aria-hidden="true" className={`public-profile-avatar ${profileType === "vendor" ? "vendor" : ""}`}>
                {profileType === "customer" ? "C" : "V"}
              </span>
              <div>
                <span className="public-profile-kicker">
                  {profileType === "customer" ? "CUSTOMER · PROFILE PREVIEW" : "VENDOR · PROFILE PREVIEW"}
                </span>
                <h3>{profileType === "customer" ? "Demo community member" : "Demo regional vendor"}</h3>
                <p>{profileType === "customer" ? "Coimbatore · Sharing ideas and everyday needs" : "Coimbatore · Local shop introduction"}</p>
              </div>
              {profileType === "vendor" && (
                <span aria-label="Illustrative verification tick" className="screen-verification-tick">✓</span>
              )}
              <button className="public-profile-follow" type="button">
                {profileType === "customer" ? "Follow" : "Follow vendor"}
              </button>
            </div>

            {profileType === "customer" ? (
              <>
                <div className="public-profile-numbers">
                  <span><strong>24</strong> illustrative followers</span>
                  <span><strong>18</strong> followed vendors · demo</span>
                  <span><strong>2</strong> sample InventStore entries</span>
                </div>
                <div className="customer-inventscore-card">
                  <div>
                    <span className="inventscore-label">INVENTSCORE</span>
                    <strong>Community contribution score</strong>
                    <small>Reflects participation through ideas, likes, and reposts.</small>
                  </div>
                  <div className="inventscore-value">
                    <strong>128</strong>
                    <span>ILLUSTRATIVE DEMO SCORE</span>
                  </div>
                </div>
                <div className="public-profile-entry-heading">
                  <div><span>INVENTSTORE ACTIVITY</span><strong>Ideas and inventions from this profile</strong></div>
                  <span>Latest first</span>
                </div>
                <article className="public-invention-entry">
                  <div className="entry-type-mark" aria-hidden="true">↗</div>
                  <div className="public-entry-copy">
                    <span className="public-entry-category">PRODUCT SUGGESTION · SAMPLE</span>
                    <strong>A community member’s product need</strong>
                    <p>A preview of how a customer could share a need or suggest an improvement.</p>
                    <div className="public-entry-actions"><span>♡ Likes help ideas travel</span><span>↻ Repost to share</span></div>
                  </div>
                </article>
                <article className="public-invention-entry">
                  <div className="entry-type-mark prototype" aria-hidden="true">✳</div>
                  <div className="public-entry-copy">
                    <span className="public-entry-category">INVENTION · PROTOTYPE PREVIEW</span>
                    <strong>A member’s invention or prototype</strong>
                    <p>IdeaStore could give creators a place to show work and explore voluntary sponsorship.</p>
                    <div className="public-entry-actions"><span>♡ Community response</span><span>↻ Repost to share</span></div>
                  </div>
                </article>
                <p className="public-profile-footnote">
                  InventScore and profile entries are illustrative. Score values are not actual
                  member data or a published scoring formula.
                </p>
              </>
            ) : (
              <>
                <div className="vendor-profile-score-strip">
                  <span><strong>8</strong> product previews · sample</span>
                  <span><strong>146</strong> followers · illustrative</span>
                  <span><strong>328</strong> product likes · demo Seller Score</span>
                </div>
                <div className="public-profile-entry-heading">
                  <div><span>PRODUCTS</span><strong>Shared by this vendor</strong></div>
                  <span>Product previews</span>
                </div>
                <div className="profile-vendor-product-list">
                  <article className="profile-vendor-product">
                    <div aria-hidden="true" className="profile-product-art"><span /></div>
                    <div><span>PRODUCT PREVIEW · SAMPLE</span><strong>Vendor product preview</strong><small>Product card links to its vendor profile</small></div>
                  </article>
                  <article className="profile-vendor-product">
                    <div aria-hidden="true" className="profile-product-art second"><span /></div>
                    <div><span>PRODUCT PREVIEW · SAMPLE</span><strong>Vendor product preview</strong><small>Sales details are visible to the vendor when available</small></div>
                  </article>
                </div>
                <p className="public-profile-footnote">
                  Profile, products, verification, followers, and Seller Score are a concept
                  preview—not connected vendor data.
                </p>
              </>
            )}
          </div>
          <aside className="profile-benefit-note">
            <span>{profileType === "customer" ? "FOR CUSTOMERS" : "FOR VENDORS"}</span>
            <strong>{profileType === "customer" ? "Ideas have a home, too." : "Your shop has a face."}</strong>
            <p>
              {profileType === "customer"
                ? "A customer profile can gather needs, suggestions, and invention or prototype entries in one place—so useful contributions are easier to discover."
                : "A vendor profile helps shoppers understand who posted a product, browse that vendor’s other products, and follow their updates."}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
