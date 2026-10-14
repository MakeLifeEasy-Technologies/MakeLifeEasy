import RegionalStorePreview from "./components/regional-store-preview";
import MarketplacePagesPreview from "./components/marketplace-pages-preview";
import ProfilePagesPreview from "./components/profile-pages-preview";
import GuidedTour from "./components/guided-tour";
import StoreMotion from "./components/store-motion";
import Link from "next/link";

const storeFeatures = [
  {
    number: "01",
    title: "Choose your city",
    text: "Start by choosing a city in Tamil Nadu. Product Store TN is designed to help you find participating local shops and the products they share.",
  },
  {
    number: "02",
    title: "Find shops and products",
    text: "See local vendors, learn about their shops, and browse their products. Explore is designed to help you look beyond your city across Tamil Nadu.",
  },
  {
    number: "03",
    title: "Follow, browse, or share",
    text: "Follow vendors for their latest updates, explore products from any shop, or share a need or suggestion. Vendors can introduce their shop and products through a profile.",
  },
];

export default function Home() {
  return (
    <main className="store-homepage">
      <header className="store-site-header">
        <a aria-label="MakeLifeEasy Technologies India Private Limited home" className="store-brand" href="#top">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span aria-label="MakeLifeEasy Technologies India Private Limited" className="store-brand-company">Technologies India Private Limited</span>
          </span>
        </a>
        <nav aria-label="Main navigation" className="store-nav">
          <a href="#local-store">Product Store TN</a>
          <a href="#store-screens">Store screens</a>
          <a href="#community">Community</a>
          <a href="#inventstore">InventStore</a>
          <Link href="/ideastore">IdeaStore</Link>
          <a href="#profile-pages">Profiles</a>
          <Link href="/about">About Us</Link>
        </nav>
        <a className="store-header-link" href="#local-store">
          Explore the experience
          <svg aria-hidden="true" className="store-header-link-arrow" fill="none" viewBox="0 0 16 16">
            <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" />
          </svg>
        </a>
      </header>

      <section className="store-hero page-shell" id="top">
        <div className="store-hero-copy">
          <p className="store-company-attribution">By MakeLifeEasy Technologies India Private Limited</p>
          <div className="store-eyebrow"><span /> MADE FOR TAMIL NADU</div>
          <h1>Your city.<br />Your finds.<br /><em>Your local store.</em></h1>
          <p>
            <strong className="store-hero-promise">Share what you need today. Help inspire what local shops might offer tomorrow.</strong>
            Product Store TN brings shoppers and Tamil Nadu vendors closer—with InventStore planned as a place to share needs and suggestions.
          </p>
          <div className="store-hero-actions">
            <GuidedTour />
            <a className="store-secondary-link" href="#community">See how people take part <span aria-hidden="true">↓</span></a>
          </div>
          <div className="store-hero-note"><span aria-hidden="true">✳</span> A more connected way to discover what’s close to home.</div>
        </div>
        <RegionalStorePreview />
      </section>

      <div aria-label="Product Store TN principles" className="store-principles">
        <div className="page-shell store-principles-inner">
          <span>PRODUCT STORE TN</span>
          <span><i aria-hidden="true">⌖</i> Choose your city</span>
          <span><i aria-hidden="true">◎</i> Discover regional vendors</span>
          <span><i aria-hidden="true">↗</i> Support local discovery</span>
        </div>
      </div>

      <section aria-labelledby="regional-growth-title" className="regional-growth-section">
        <div className="page-shell regional-growth-layout">
          <div className="regional-growth-mark" aria-hidden="true">
            <span>TN</span><i>→</i><span className="regional-growth-dots">•••</span>
          </div>
          <div className="regional-growth-copy">
            <span className="regional-growth-kicker">A LOCAL BEGINNING, WITH ROOM TO GROW</span>
            <h2 id="regional-growth-title">Rooted in Tamil Nadu.<br /><em>Open to every community.</em></h2>
            <p>
              For Tamil Nadu vendors, the idea is one shared regional storefront: help nearby
              shoppers discover local shops, while statewide exploration can make it easier to
              find vendors beyond one city. Each shop keeps its own identity; InventStore may
              help vendors notice what people are asking for, but it cannot promise reach, demand,
              or sales.
            </p>
            <p>
              Tamil Nadu is our starting point, not a boundary. If future MakeLifeEasy experiences
              are built for Andhra Pradesh, Kerala, or other regions, each should be shaped with
              its local vendors and communities—growing alongside Tamil Nadu, with respect for
              every place’s language, culture, and identity.
            </p>
          </div>
          <span className="regional-growth-status">STARTING IN TAMIL NADU</span>
        </div>
      </section>

      <section aria-labelledby="local-store-title" className="store-overview page-shell" id="local-store">
        <div className="store-section-heading">
          <div>
            <div className="store-eyebrow"><span /> PRODUCT STORE TN · THE SIMPLE GUIDE</div>
            <h2 id="local-store-title">How it works, in three simple steps.</h2>
          </div>
          <p>
            For shoppers looking for local products—and vendors introducing their shops to
            people nearby—the journey starts with a city and grows from there.
          </p>
        </div>
        <div className="store-feature-grid">
          {storeFeatures.map((feature) => (
            <article className="store-feature-card" key={feature.number}>
              <span className="store-feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <MarketplacePagesPreview />

      <section aria-labelledby="community-title" className="community-section" id="community">
        <div className="page-shell">
          <div className="store-section-heading community-heading">
            <div>
              <div className="store-eyebrow"><span /> CUSTOMER & VENDOR PROFILES</div>
              <h2 id="community-title">Two ways to take part.<br /><em>One local community.</em></h2>
            </div>
            <p>
              Everyone can browse as a customer. Vendors have a dedicated profile to introduce
              their shop and build relationships over time.
            </p>
          </div>
          <div className="community-card-grid">
            <article className="community-card customer-card">
              <div className="community-card-icon" aria-hidden="true">◎</div>
              <span className="community-card-label">FOR CUSTOMERS</span>
              <h3>Keep the things you care about close.</h3>
              <p>
                Follow vendors, see their latest products in your home feed, and shape your own
                profile around the shops and ideas you want to keep up with.
              </p>
              <ul>
                <li>Profile with followers and your shared activity</li>
                <li>Planned InventScore for ideas, likes, and reposts—not spending</li>
                <li>Needs and product suggestions have a place to be heard</li>
              </ul>
            </article>
            <article className="community-card vendor-card">
              <div className="community-card-icon" aria-hidden="true">↗</div>
              <span className="community-card-label">FOR VENDORS</span>
              <h3>Let your work and your community speak.</h3>
              <p>
                Build a vendor profile with products, followers, and a Seller Score based on
                likes across your products. InventStore suggestions may also help you notice
                what local shoppers are asking for—not guarantee demand or sales.
              </p>
              <ul>
                <li>Show product counts and individual product performance</li>
                <li>See product sales when that information is available</li>
                <li>Reach local shoppers and grow across Tamil Nadu</li>
              </ul>
            </article>
          </div>
          <div className="verification-callout">
            <span aria-hidden="true" className="verification-check">✓</span>
            <div>
              <strong>Trust should be easy to recognize.</strong>
              <p>
                Vendors who complete the required verification can display a green verified
                tick. Incomplete verification means no tick—so the signal stays meaningful.
              </p>
            </div>
            <span className="verification-preview-label">PLANNED EXPERIENCE</span>
          </div>
        </div>
      </section>

      <ProfilePagesPreview />

      <section aria-labelledby="inventstore-title" className="inventstore-section" id="inventstore">
        <div className="page-shell inventstore-layout">
          <div className="inventstore-copy">
            <div className="store-eyebrow"><span /> A COMMUNITY SPACE INSIDE THE STORE</div>
            <h2 id="inventstore-title">Your everyday needs could<br /><em>inspire what comes next.</em></h2>
            <p>
              InventStore is planned as a community space inside Product Store TN. Customers
              could share a need, suggest an improvement, or describe something they wish existed.
              Likes and reposts could help useful ideas reach more people.
            </p>
            <p>
              Each person’s profile could bring contributions together. InventScore is intended
              to reflect ideas, likes, and reposts—not purchasing power. Its scoring formula is
              not finalized.
            </p>
            <div aria-label="Potential InventStore benefits" className="inventstore-benefits">
              <article>
                <span>FOR SHOPPERS</span>
                <strong>Make your needs visible.</strong>
                <p>Share ideas, find people who relate, and help useful suggestions travel.</p>
              </article>
              <article>
                <span>FOR VENDORS</span>
                <strong>Listen for local needs.</strong>
                <p>Notice what people suggest as one possible signal—not a guarantee of demand or sales.</p>
              </article>
            </div>
            <Link className="store-secondary-link" href="/ideastore">See the next chapter <span aria-hidden="true">↗</span></Link>
          </div>
          <div aria-label="Illustration of the InventStore idea feed" className="inventstore-preview">
            <div className="inventstore-preview-top">
              <div><span className="inventstore-preview-mark">i</span><strong>InventStore</strong></div>
              <span>COMMUNITY PREVIEW</span>
            </div>
            <div className="inventstore-prompt">What would make your everyday easier?</div>
            <div className="inventstore-suggestion">
              <span className="suggestion-category">HYPOTHETICAL EXAMPLE · NOT A REAL POST</span>
              <p>“I wish more everyday products were easier for people with limited grip strength to open.”</p>
              <div><span>♡ Like</span><span>↻ Repost</span><span>Visible on your profile</span></div>
            </div>
            <div className="inventstore-score-row"><span>Planned InventScore</span><strong>Ideas · likes · reposts</strong></div>
            <p className="inventstore-disclaimer">Illustrative concept only. No real post, member, vendor response, or score is shown. Score formula is not finalized.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="leaderboard-title" className="leaderboard-section">
        <div className="page-shell leaderboard-layout">
          <div>
            <div className="store-eyebrow"><span /> VENDOR LEADERBOARDS · PLANNED</div>
            <h2 id="leaderboard-title">Recognize vendors<br /><em>nearby and statewide.</em></h2>
          </div>
          <div>
            <p>
              Planned leaderboards will highlight the top three vendors in a selected region
              and across Tamil Nadu. Seller Score is based on likes across a vendor’s products.
              Rankings will appear when real community activity is available.
            </p>
            <span className="leaderboard-note">REGIONAL + STATEWIDE · PLANNED FEATURE</span>
          </div>
        </div>
      </section>

      <section aria-label="Explore IdeaStore" className="idea-store-teaser">
        <div className="page-shell idea-store-teaser-inner">
          <div>
            <span className="idea-store-teaser-kicker">THE NEXT CHAPTER · IN DEVELOPMENT</span>
            <h2>From a useful idea<br />to a prototype worth sharing.</h2>
            <p>See how IdeaStore could connect community contributions, regional discovery, and voluntary sponsorship.</p>
          </div>
          <Link className="idea-store-teaser-link" href="/ideastore">Explore the IdeaStore preview <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <a aria-label="MakeLifeEasy home" className="store-brand store-footer-brand" href="#top">
            <span aria-hidden="true" className="store-brand-mark">m</span>
            <span>make<span>life</span>easy</span>
          </a>
          <p>Thoughtful products. Closer communities.</p>
          <nav aria-label="Footer navigation">
            <a href="#local-store">Product Store TN</a>
            <a href="#community">Community</a>
            <a href="#inventstore">InventStore</a>
            <Link href="/ideastore">IdeaStore</Link>
            <Link href="/about">About Us</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies India Private Limited. All rights reserved.</span>
          <span>Product Store TN and community features are presented as a product concept; live marketplace data and transactions are not connected.</span>
        </div>
      </footer>
      <StoreMotion />
    </main>
  );
}
