"use client";

import { useState } from "react";

const tamilNaduCities = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Tiruchirappalli",
  "Salem",
  "Tiruppur",
  "Erode",
  "Tirunelveli",
  "Vellore",
  "Thanjavur",
];

type StoreView = "following" | "explore";

export default function RegionalStorePreview() {
  const [city, setCity] = useState(tamilNaduCities[0]);
  const [view, setView] = useState<StoreView>("following");

  return (
    <section aria-label="Product Store TN interface preview" className="regional-store-preview">
      <div className="regional-preview-header">
        <div>
          <span className="regional-preview-kicker">PRODUCT STORE TN</span>
          <h2>A little closer to home.</h2>
        </div>
        <span className="regional-preview-tag">CONCEPT PREVIEW</span>
      </div>
      <label className="city-picker-label" htmlFor="store-preview-city">Your city</label>
      <div className="city-picker">
        <span aria-hidden="true">⌖</span>
        <select
          id="store-preview-city"
          onChange={(event) => setCity(event.target.value)}
          value={city}
        >
          {tamilNaduCities.map((cityName) => (
            <option key={cityName} value={cityName}>{cityName}</option>
          ))}
        </select>
        <span aria-hidden="true" className="city-picker-chevron">⌄</span>
      </div>
      <div aria-label="Store preview view" className="store-preview-tabs" role="group">
        <button
          aria-pressed={view === "following"}
          className={view === "following" ? "active" : ""}
          onClick={() => setView("following")}
          type="button"
        >
          Following
        </button>
        <button
          aria-pressed={view === "explore"}
          className={view === "explore" ? "active" : ""}
          onClick={() => setView("explore")}
          type="button"
        >
          Explore
        </button>
      </div>
      <div aria-live="polite" className="store-preview-feed">
        <div className="store-preview-feed-heading">
          <div>
            <span>{view === "following" ? "YOUR HOME FEED" : "DISCOVER THE REGION"}</span>
            <strong>{view === "following" ? "Latest from your vendors" : "Explore vendors across Tamil Nadu"}</strong>
          </div>
          <span aria-hidden="true" className="feed-filter-icon">⌘</span>
        </div>
        <div className="vendor-preview-row">
          <span aria-hidden="true" className="vendor-preview-avatar">V</span>
          <div><strong>Vendor profile preview</strong><span>Verified vendor · concept only</span></div>
          <span aria-label="Verified vendor concept marker" className="vendor-preview-check">✓</span>
        </div>
        <div className="vendor-preview-row">
          <span aria-hidden="true" className="vendor-preview-avatar vendor-preview-avatar-alt">V</span>
          <div><strong>Vendor profile preview</strong><span>Verification in progress · concept only</span></div>
        </div>
      </div>
      <p className="regional-preview-note">
        City and tabs demonstrate the planned experience. No real vendor listings or live
        marketplace data are connected.
      </p>
    </section>
  );
}
