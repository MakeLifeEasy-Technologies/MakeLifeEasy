import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import { domainBridgeProject, productStoreProject } from "../project-status";

export const metadata: Metadata = {
  title: "Project Scope — MakeLifeEasy Technologies",
  description:
    "Current project status for MakeLifeEasy Technologies: ProductStore TN is live, DomainBridge AI is in progress, and five projects are planned.",
};

const plannedProjects = [
  { number: "03", name: "TraceForge Edge AI", description: "Automotive AI device monitoring and benchmark runs." },
  { number: "04", name: "Resto", description: "Specialised AI billing for iOS." },
  { number: "05", name: "IdeaStoreTN", description: "A concept for community ideas and makers." },
  { number: "06", name: "CleverFox AI Domain Model", description: "Fluid mechanics and related mathematics." },
  { number: "07", name: "NeverMind AI Business Office Suite", description: "A planned AI business office suite." },
];

export default function ProjectScopePage() {
  return (
    <main className="store-homepage how-we-differ-page">
      <header className="store-site-header">
        <Link aria-label="MakeLifeEasy home" className="store-brand" href="/">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span className="store-brand-company">Technologies</span>
          </span>
        </Link>
        <SiteNavigation items={[
          { href: "/#projects", label: "Projects" },
          { href: "/how-we-differ", label: "Project scope", current: true },
          { href: "/about", label: "About Us" },
        ]} />
        <Link className="store-header-link" href="/#contact">Contact <span aria-hidden="true">↗</span></Link>
      </header>

      <section aria-labelledby="scope-title" className="idea-route-hero how-we-differ-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> PROJECT STATUS</div>
          <h1 id="scope-title">Project scope.</h1>
          <p>One project live, one in progress. Five planned concepts.</p>
          <div className="idea-route-actions">
            <Link className="store-primary-button" href="/#projects">View projects <span aria-hidden="true">↓</span></Link>
            <Link className="store-secondary-link" href="/#contact">Contact <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="current-projects-title" className="difference-products-section">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> LIVE &amp; IN PROGRESS</div>
              <h2 id="current-projects-title">Current work</h2>
            </div>
          </div>
          <div className="difference-product-list">
            <article className="difference-product-card">
              <div className="difference-product-number">01</div>
              <div className="difference-product-content">
                <span>FOUNDER-LED · LIVE</span>
                <h3>{productStoreProject.name}</h3>
                <p>The founder’s dream project: regional product discovery across Tamil Nadu.</p>
                <a href={productStoreProject.url} target="_blank" rel="noreferrer">Visit live store <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className="difference-product-card">
              <div className="difference-product-number">02</div>
              <div className="difference-product-content">
                <span>TEAM PROJECT · IN PROGRESS</span>
                <h3>{domainBridgeProject.name}</h3>
                <p>Procurement workflow prototype for purchase-order and supplier follow-up.</p>
                <p className="difference-product-note">{domainBridgeProject.architectName} · Solution Architect</p>
                <a href={domainBridgeProject.url} target="_blank" rel="noreferrer">Open deployed prototype <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="planned-projects-title" className="difference-commitments-section">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> PLANNED RELEASES</div>
              <h2 id="planned-projects-title">Release order</h2>
            </div>
            <p>These planned projects are not currently in development.</p>
          </div>
          <div className="difference-commitments-grid">
            {plannedProjects.map((project) => (
              <article key={project.number}>
                <span>{project.number} · PLANNED</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="idea-route-cta difference-cta">
        <div className="page-shell idea-route-cta-inner">
          <div>
            <span className="idea-route-status"><i /> EARLY-STAGE COMPANY</span>
            <h2>MakeLifeEasy Technologies</h2>
          </div>
          <Link className="store-primary-button" href="/#contact">Reach out to us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <Link aria-label="MakeLifeEasy home" className="store-brand store-footer-brand" href="/">
            <span aria-hidden="true" className="store-brand-mark">m</span>
            <span>make<span>life</span>easy</span>
          </Link>
          <p>MakeLifeEasy Technologies</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/about">About Us</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
