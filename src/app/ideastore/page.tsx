import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import StoreMotion from "../components/store-motion";

export const metadata: Metadata = {
  title: "IdeaStoreTN — Planned Project at MakeLifeEasy India Private Limited",
  description:
    "Explore MakeLifeEasy's planned IdeaStoreTN concept for community ideas, prototype discovery, and voluntary creator sponsorship.",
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
            { href: "/", label: "Home" },
            { href: "/how-we-differ", label: "Project scope" },
            { href: "/about", label: "About Us" },
            { href: "#how-it-could-work", label: "How it could work" },
            { href: "#project-status", label: "Project status" },
          ]}
        />
        <span className="idea-route-status"><i /> PLANNED</span>
      </header>

      <section className="idea-route-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> PLANNED PROJECT · IDEASTORETN</div>
          <h1>Ideas deserve<br />a path to <em>becoming.</em></h1>
          <p>
            IdeaStoreTN is a future concept we are exploring: a place to discover community ideas,
            see ready prototypes, and help creators connect with people interested in voluntary
            sponsorship.
          </p>
          <div className="idea-route-actions">
            <a className="store-primary-button" href="#how-it-could-work">Explore the concept <span aria-hidden="true">↓</span></a>
            <Link className="store-secondary-link" href="/">Back to MakeLifeEasy <span aria-hidden="true">↗</span></Link>
          </div>
          <span className="idea-route-disclaimer">Concept preview only · IdeaStoreTN is not live</span>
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
              A future community feature could let people share needs and product suggestions. If a
              creator develops a prototype, IdeaStoreTN could give them a way to present it,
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

      <section aria-labelledby="prototype-preview-title" className="idea-prototype-section page-shell" id="project-status">
        <div className="idea-route-section-heading">
          <div>
            <div className="store-eyebrow"><span /> PROJECT STATUS</div>
            <h2 id="prototype-preview-title">A concept for a future stage.</h2>
          </div>
          <p>
            IdeaStoreTN is a planned concept and is not currently in development. There are no live
            listings, rankings, prototype uploads, or sponsorship features.
          </p>
        </div>
      </section>

      <section className="idea-route-cta">
        <div className="page-shell idea-route-cta-inner">
          <div>
            <span className="idea-route-status"><i /> PLANNED</span>
            <h2>A planned direction,<br />not a live service.</h2>
            <p>IdeaStoreTN is not currently in development.</p>
          </div>
          <Link className="store-primary-button" href="/">Return to MakeLifeEasy <span aria-hidden="true">↗</span></Link>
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
            <Link href="/">Home</Link>
            <Link href="/how-we-differ">Project scope</Link>
            <Link href="/about">About Us</Link>
            <a href="#project-status">Project status</a>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy India Private Limited. All rights reserved.</span>
          <span>IdeaStoreTN, InventScore rankings, prototype uploads, and sponsorship connections are not live.</span>
        </div>
      </footer>
      <StoreMotion />
    </main>
  );
}
