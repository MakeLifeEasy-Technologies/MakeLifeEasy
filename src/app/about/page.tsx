import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import { domainBridgeProject, productStoreProject } from "../project-status";

export const metadata: Metadata = {
  title: "About Us — MakeLifeEasy Technologies",
  description:
    "Learn about MakeLifeEasy Technologies, its product work, and the current status of its projects.",
};

const futureProjects = [
  { number: "03", name: "TraceForge Edge AI", description: "A planned automotive AI device monitoring and benchmarking platform." },
  { number: "04", name: "Resto", description: "A specialised AI billing app for iOS." },
  { number: "05", name: "IdeaStoreTN", description: "A planned platform concept for collecting and developing ideas." },
  { number: "06", name: "CleverFox AI Domain Model", description: "A planned AI domain model focused on fluid mechanics and related mathematics." },
  { number: "07", name: "NeverMind AI Business Office Suite", description: "A planned AI business office suite." },
];

export default function AboutPage() {
  return (
    <main className="store-homepage about-page">
      <header className="store-site-header">
        <Link aria-label="MakeLifeEasy Technologies home" className="store-brand" href="/">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span className="store-brand-company">Technologies</span>
          </span>
        </Link>
        <SiteNavigation items={[
          { href: "/#projects", label: "Projects" },
          { href: "/#contact", label: "Contact" },
          { href: "/about", label: "About Us", current: true },
        ]} />
        <Link className="store-header-link" href="/#projects">View our projects <span aria-hidden="true">↗</span></Link>
      </header>

      <section aria-labelledby="about-hero-title" className="about-hero-section">
        <div className="page-shell about-hero-grid">
          <div className="about-hero-copy">
            <div className="store-eyebrow"><span /> ABOUT THE COMPANY</div>
            <h1 id="about-hero-title">MakeLifeEasy Technologies</h1>
            <p>
              An early-stage product company building for local commerce and
              domain-focused business workflows. One project is live, with another in progress.
            </p>
            <div className="about-hero-actions">
              <Link className="about-primary-link" href="#projects">See projects <span aria-hidden="true">↘</span></Link>
              <a className="about-secondary-link" href="mailto:info@makelifeeasy.co.in">info@makelifeeasy.co.in</a>
            </div>
            <div className="about-founder-note">
              <span>FOUNDER</span>
              <strong>Aravindh Raam Maharajan</strong>
              <span>Founder, CEO &amp; CTO</span>
            </div>
          </div>

          <aside aria-label="Current project status" className="about-northstar">
            <div className="about-northstar-topline"><span>CURRENT WORK</span><span aria-hidden="true" className="about-northstar-mark">02</span></div>
            <p className="about-northstar-quote">One project live. One in progress.</p>
            <p className="about-northstar-copy">ProductStore TN is live. DomainBridge AI remains in progress.</p>
            <div className="about-build-loop"><span>ProductStore TN</span><i aria-hidden="true">·</i><span>DomainBridge AI</span></div>
            <span className="about-northstar-caption">FIVE PROJECTS PLANNED</span>
          </aside>
        </div>
      </section>

      <section aria-labelledby="projects-title" className="about-projects-section" id="projects">
        <div className="page-shell">
          <div className="about-section-heading">
            <div>
              <div className="store-eyebrow"><span /> PROJECTS</div>
              <h2 id="projects-title">Current work and planned projects.</h2>
            </div>
            <p>ProductStore TN is live; DomainBridge AI is in progress. Projects 03–07 are planned and not in development.</p>
          </div>
          <div className="about-project-grid">
            <article className="about-project-card about-project-card-primary">
              <div className="about-project-meta"><span>01 / LIVE</span><span>FOUNDER-LED</span></div>
              <div className="about-project-monogram" aria-hidden="true">01</div>
              <h3>{productStoreProject.name}</h3>
              <p>The founder’s dream project: regional product discovery across Tamil Nadu.</p>
              <a href={productStoreProject.url} target="_blank" rel="noreferrer">Visit live store <span aria-hidden="true">↗</span></a>
            </article>
            <article className="about-project-card about-project-card-secondary">
              <div className="about-project-meta"><span>02 / IN PROGRESS</span><span>TEAM PROJECT</span></div>
              <div className="about-project-monogram" aria-hidden="true">02</div>
              <h3>{domainBridgeProject.name}</h3>
              <p>A domain-focused AI project exploring practical workflows shaped by real operational needs.</p>
              <div className="about-project-attribution">
                <span>PROJECT ROLE</span>
                <strong>{domainBridgeProject.architectName}</strong>
                <p>{domainBridgeProject.architectRole}</p>
              </div>
              <a href={domainBridgeProject.url} target="_blank" rel="noreferrer">Open deployed prototype <span aria-hidden="true">↗</span></a>
            </article>
            {futureProjects.map((project) => (
              <article className="about-project-card about-project-card-future" key={project.number}>
                <div className="about-project-meta"><span>{project.number} / PLANNED</span></div>
                <div className="about-project-monogram" aria-hidden="true">{project.number}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
          <p className="about-project-disclaimer">Project plans may change as work develops.</p>
        </div>
      </section>

      <section aria-labelledby="project-team-title" className="about-people-section">
        <div className="page-shell about-people-content">
          <div className="about-section-heading about-people-heading">
            <div>
              <div className="store-eyebrow"><span /> PROJECT LEADERSHIP</div>
              <h2 id="project-team-title">People responsible for the current work.</h2>
            </div>
            <p>Aravindh Raam Maharajan is Founder, CEO &amp; CTO. Pavin Sankar is Co-Founder &amp; Business Head. Kavin Dharmalingam is Solution Architect for DomainBridge AI.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-contact-title" className="about-cta-section">
        <div className="page-shell about-cta-content">
          <div>
            <span>CONTACT</span>
            <h2 id="about-contact-title">MakeLifeEasy Technologies</h2>
            <p>For general enquiries, contact the company at:</p>
          </div>
          <a className="about-cta-link" href="mailto:info@makelifeeasy.co.in">info@makelifeeasy.co.in <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <Link aria-label="MakeLifeEasy home" className="store-brand store-footer-brand" href="/">
            <span aria-hidden="true" className="store-brand-mark">m</span><span>make<span>life</span>easy</span>
          </Link>
          <p>MakeLifeEasy Technologies</p>
          <nav aria-label="Footer navigation"><Link href="/#projects">Projects</Link><Link href="/#contact">Contact</Link><Link href="/about">About Us</Link></nav>
        </div>
        <div className="page-shell store-footer-bottom"><span>© 2026 MakeLifeEasy Technologies. All rights reserved.</span><span>Company and project information.</span></div>
      </footer>
    </main>
  );
}
