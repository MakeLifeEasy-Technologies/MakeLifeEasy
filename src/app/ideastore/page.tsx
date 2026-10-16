import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import InitialProducts from "../components/initial-products";
import StoreMotion from "../components/store-motion";
import FounderProfile from "../components/founder-profile";

export const metadata: Metadata = {
  title: "IdeaStore — Future Concept at MakeLifeEasy",
  description:
    "Explore MakeLifeEasy's future IdeaStore concept for community ideas, prototype discovery, and voluntary creator sponsorship.",
};

const discoveryLevels = [
  {
    number: "01",
    label: "REGIONAL DISCOVERY",
    title: "Start with the community around you.",
    description:
      "A regional spotlight could help people find contributors and prototypes gaining attention close to home.",
    place: "Selected region",
  },
  {
    number: "02",
    label: "TAMIL NADU DISCOVERY",
    title: "Let promising work travel further.",
    description:
      "A statewide view could introduce makers and their work to people across Tamil Nadu.",
    place: "Tamil Nadu overall",
  },
];

export default function IdeaStorePage() {
  return (
    <main className="store-homepage">
      <header className="store-site-header">
        <Link aria-label="MakeLifeEasy home" className="store-brand" href="/">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span>make<span>life</span>easy</span>
        </Link>
        <SiteNavigation
          items={[
            { href: "/", label: "Product Store TN" },
            { href: "/how-we-differ", label: "How we differ" },
            { href: "/#inventstore", label: "InventStore" },
            { href: "/about", label: "About Us" },
            { href: "#how-it-could-work", label: "How it could work" },
            { href: "#prototype-preview", label: "Prototype preview" },
          ]}
        />
        <span className="idea-route-status"><i /> FUTURE CONCEPT</span>
      </header>

      <section className="idea-route-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> MAKE LIFE EASY · A FUTURE CONCEPT</div>
          <h1>Ideas deserve<br />a path to <em>becoming.</em></h1>
          <p>
            IdeaStore is a future concept we are exploring: a place to discover community ideas,
            see ready prototypes, and help creators connect with people interested in voluntary
            sponsorship.
          </p>
          <div className="idea-route-actions">
            <a className="store-primary-button" href="#how-it-could-work">Explore the concept <span aria-hidden="true">↓</span></a>
            <Link className="store-secondary-link" href="/">Back to Product Store TN <span aria-hidden="true">↗</span></Link>
          </div>
          <span className="idea-route-disclaimer">Concept preview only · IdeaStore is not live</span>
        </div>
      </section>

      <section aria-labelledby="ideastore-discovery-title" className="idea-discovery-section" id="how-it-could-work">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> CONTRIBUTION BEFORE CONNECTION</div>
              <h2 id="ideastore-discovery-title">Useful ideas can travel<br /><em>from local to statewide.</em></h2>
            </div>
            <p>
              Community members could build InventScore through participation. Regional and
              Tamil Nadu-wide discovery could then help others find contributors and their work.
            </p>
          </div>
          <div className="idea-discovery-grid">
            {discoveryLevels.map((level) => (
              <article className="idea-discovery-card" key={level.number}>
                <div className="idea-discovery-card-top">
                  <span>{level.number}</span>
                  <span className="idea-discovery-place">{level.place}</span>
                </div>
                <span className="idea-discovery-label">{level.label} · PREVIEW</span>
                <h3>{level.title}</h3>
                <p>{level.description}</p>
                <div className="idea-discovery-member">
                  <span aria-hidden="true">C</span>
                  <div><strong>Community member preview</strong><small>High InventScore · illustrative profile</small></div>
                  <b>↗</b>
                </div>
              </article>
            ))}
          </div>
          <p className="idea-route-note">
            InventScore is intended to reflect community contribution. No scoring formula,
            member ranking, or regional list is live.
          </p>
        </div>
      </section>

      <section aria-labelledby="ideastore-journey-title" className="idea-journey-section">
        <div className="page-shell idea-journey-layout">
          <div>
            <div className="store-eyebrow"><span /> A POSSIBLE CREATOR JOURNEY</div>
            <h2 id="ideastore-journey-title">From a community need<br />to a prototype <em>shared.</em></h2>
            <p>
              InventStore gives people a place to post needs and product suggestions. If a
              creator develops a prototype, IdeaStore could give them a way to present it,
              build visibility, and hear from potential sponsors.
            </p>
          </div>
          <div className="idea-journey-steps">
            <article><span>01</span><div><h3>Share a need or idea</h3><p>People post suggestions, respond, and repost ideas that could help others.</p></div></article>
            <article><span>02</span><div><h3>Develop a prototype</h3><p>A maker can prepare a prototype and share what they have built when ready.</p></div></article>
            <article><span>03</span><div><h3>Explore sponsorship</h3><p>Interested people may choose to speak with the creator about support.</p></div></article>
            <p className="idea-sponsor-note">Sponsorship is voluntary, arranged with the creator, and never guaranteed.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="prototype-preview-title" className="idea-prototype-section page-shell" id="prototype-preview">
        <div className="idea-route-section-heading">
          <div>
            <div className="store-eyebrow"><span /> A GLIMPSE OF WORK IN PROGRESS</div>
            <h2 id="prototype-preview-title">Prototypes can tell<br /><em>their own story.</em></h2>
          </div>
          <p>
            These are MakeLifeEasy founder prototypes, shown to illustrate the kind of work a
            creator might share. The images and ideas are not active IdeaStore listings.
          </p>
        </div>
        <InitialProducts />
        <FounderProfile />
      </section>

      <section className="idea-route-cta">
        <div className="page-shell idea-route-cta-inner">
          <div>
            <span className="idea-route-status"><i /> IN DEVELOPMENT</span>
            <h2>A direction we’re exploring,<br />not a live service.</h2>
            <p>For now, IdeaStore is a preview of a possible next step for MakeLifeEasy.</p>
          </div>
          <Link className="store-primary-button" href="/">Return to Product Store TN <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <Link aria-label="MakeLifeEasy home" className="store-brand store-footer-brand" href="/">
            <span aria-hidden="true" className="store-brand-mark">m</span>
            <span>make<span>life</span>easy</span>
          </Link>
          <p>Thoughtful products. Closer communities.</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Product Store TN</Link>
            <Link href="/how-we-differ">How we differ</Link>
            <Link href="/#inventstore">InventStore</Link>
            <Link href="/about">About Us</Link>
            <a href="#prototype-preview">Prototype preview</a>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies India Private Limited. All rights reserved.</span>
          <span>IdeaStore, InventScore rankings, prototype uploads, and sponsorship connections are not live.</span>
        </div>
      </footer>
      <StoreMotion />
    </main>
  );
}
