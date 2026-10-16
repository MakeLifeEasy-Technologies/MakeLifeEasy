import type { Metadata } from "next";
import Link from "next/link";
import TeamProfiles from "../components/team-profiles";
import SiteNavigation from "../components/site-navigation";
import StoreMotion from "../components/store-motion";
import { domainBridgeProject, productStoreProject } from "../project-status";

export const metadata: Metadata = {
  title: "About Us — MakeLifeEasy Technologies India Private Limited",
  description:
    "MakeLifeEasy Technologies builds thoughtful digital products around real-world needs, with customers, local businesses, makers, and communities in mind.",
};

const stakeholders = [
  {
    number: "01",
    label: "FOR PEOPLE",
    title: "Simpler everyday choices.",
    description: "Useful technology, shaped around everyday realities.",
  },
  {
    number: "02",
    label: "FOR LOCAL BUSINESSES",
    title: "Room to be discovered.",
    description: "Tools that respect each local seller’s identity and reach.",
  },
  {
    number: "03",
    label: "FOR MAKERS",
    title: "Space to take ideas forward.",
    description: "Ideas grow through feedback, collaboration, and practical steps.",
  },
  {
    number: "04",
    label: "FOR COMMUNITIES",
    title: "Progress rooted in place.",
    description: "Listen locally. Build with the people closest to each need.",
  },
];

const principles = [
  {
    number: "01",
    title: "Bold in purpose",
    description: "Choose meaningful problems.",
  },
  {
    number: "02",
    title: "Calm in judgement",
    description: "Think clearly. Build deliberately.",
  },
  {
    number: "03",
    title: "Kind in action",
    description: "Treat people with care and respect.",
  },
  {
    number: "04",
    title: "Committed to community",
    description: "Act responsibly. Keep learning.",
  },
];

export default function AboutPage() {
  return (
    <main className="store-homepage about-page">
      <header className="store-site-header">
        <Link
          aria-label="MakeLifeEasy Technologies India Private Limited home"
          className="store-brand"
          href="/"
        >
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span
              aria-label="MakeLifeEasy Technologies India Private Limited"
              className="store-brand-company"
            >
              Technologies India Private Limited
            </span>
          </span>
        </Link>
        <SiteNavigation
          items={[
            { href: "/", label: "Product Store TN" },
            { href: "/how-we-differ", label: "How we differ" },
            { href: "/#inventstore", label: "InventStore" },
            { href: "/ideastore", label: "IdeaStore" },
            { href: "#careers", label: "Work with us" },
            { href: "/about", label: "About Us", current: true },
          ]}
        />
        <Link className="store-header-link" href="/#local-store">
          Explore Product Store TN
          <svg aria-hidden="true" className="store-header-link-arrow" fill="none" focusable="false" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" />
          </svg>
        </Link>
      </header>

      <section aria-labelledby="about-hero-title" className="about-hero-section">
        <div className="page-shell about-hero-grid">
          <div className="about-hero-copy">
            <div className="store-eyebrow"><span /> A TECHNOLOGY COMPANY BUILT AROUND PEOPLE</div>
            <h1 id="about-hero-title">Good technology starts with real life.</h1>
            <p>
              We are a people-first technology team, building practical answers to real-world needs
              with confidence, care, and responsibility.
            </p>
            <div className="about-hero-actions">
              <Link className="about-primary-link" href="#projects">
                Explore what we are building <span aria-hidden="true">↗</span>
              </Link>
              <a className="about-secondary-link" href="mailto:info@makelifeeasy.co.in">
                Start a conversation
              </a>
            </div>
            <div className="about-founder-note">
              <span>FOUNDED BY</span>
              <strong>Aravindh Raam Maharajan</strong>
              <span>Founder, CEO &amp; CTO</span>
            </div>
          </div>

          <aside aria-label="How we turn real needs into useful products" className="about-northstar">
            <div className="about-northstar-topline">
              <span>OUR NORTH STAR</span>
              <span aria-hidden="true" className="about-northstar-mark">m</span>
            </div>
            <p className="about-northstar-quote">Make everyday progress feel possible.</p>
            <p className="about-northstar-copy">
              People first. Clear thinking. Useful technology. Real problems are our starting point.
            </p>
            <div aria-label="Our approach: notice, understand, build, improve" className="about-build-loop">
              <span>Notice</span><i aria-hidden="true">→</i>
              <span>Understand</span><i aria-hidden="true">→</i>
              <span>Build</span><i aria-hidden="true">→</i>
              <span>Improve</span>
            </div>
            <span className="about-northstar-caption">A PRACTICAL WAY FORWARD</span>
          </aside>
        </div>
      </section>

      <section aria-labelledby="stakeholder-title" className="about-stakeholder-section">
        <div className="page-shell">
          <div className="about-section-heading">
            <div>
              <div className="store-eyebrow"><span /> WHO WE BUILD WITH IN MIND</div>
              <h2 id="stakeholder-title">Different needs. Shared progress.</h2>
            </div>
            <p>
              People, local businesses, makers, and communities all belong in the conversation.
            </p>
          </div>
          <div className="about-stakeholder-grid">
            {stakeholders.map((stakeholder) => (
              <article className="about-stakeholder-card" key={stakeholder.number}>
                <div className="about-stakeholder-card-top">
                  <span>{stakeholder.label}</span>
                  <span aria-hidden="true">{stakeholder.number}</span>
                </div>
                <h3>{stakeholder.title}</h3>
                <p>{stakeholder.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="about-approach-section">
        <div className="page-shell">
          <div className="about-approach-heading">
            <div className="store-eyebrow"><span /> HOW WE THINK AND WORK</div>
            <h2 id="approach-title">Bold ideas. <em>Calm, thoughtful action.</em></h2>
            <p>
              Our ambition is matched by kindness, steady effort, and responsibility to the people
              our work touches.
            </p>
          </div>
          <ol className="about-principles">
            {principles.map((principle) => (
              <li key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="projects-title" className="about-projects-section" id="projects">
        <div className="page-shell">
          <div className="about-section-heading">
            <div>
              <div className="store-eyebrow"><span /> A PORTFOLIO IN PROGRESS</div>
              <h2 id="projects-title">Focused ideas. Built in chapters.</h2>
            </div>
            <p>
              We are an early-stage team. Each project is a chance to explore a real need, test an
              idea, and learn what would make it more useful.
            </p>
          </div>
          <div className="about-project-grid">
            <article className="about-project-card about-project-card-primary">
              <div className="about-project-meta">
                <span>01 / FIRST PROJECT</span>
                <span>{productStoreProject.status.toUpperCase()}</span>
              </div>
              <div className="about-project-monogram" aria-hidden="true">P</div>
              <h3>{productStoreProject.name}</h3>
              <p>
                A regional product-discovery concept designed to help people explore local vendors
                and help businesses present their shops and products across Tamil Nadu.
              </p>
              <div className="about-project-attribution">
                <span>PROJECT LEAD · {productStoreProject.phase.toUpperCase()}</span>
                <strong>{productStoreProject.leadName}</strong>
                <p>{productStoreProject.leadRole} · Full-stack product engineering</p>
                <a href={productStoreProject.mentorProfile} rel="noreferrer" target="_blank">
                  Project mentor: {productStoreProject.mentorName} · Google Scholar <span aria-hidden="true">↗</span>
                </a>
                <p>{productStoreProject.delivery}</p>
                <div className="about-project-research">
                  <strong>Proposed research cohort · {productStoreProject.researchCohort.total} participants</strong>
                  <p>{productStoreProject.researchCohort.sellers} sellers and {productStoreProject.researchCohort.shoppers} shoppers across selected city tiers ({productStoreProject.researchCohort.sellersPerTier} sellers and {productStoreProject.researchCohort.shoppersPerTier} shoppers per tier).</p>
                  <p>Planned targets only—not current users, sellers, or sales.</p>
                </div>
              </div>
              <Link href="/#local-store">Explore the concept <span aria-hidden="true">↗</span></Link>
            </article>
            <article className="about-project-card about-project-card-secondary">
              <div className="about-project-meta">
                <span>02 / SECOND PROJECT</span>
                <span>FOUNDER-ORIGINATED</span>
              </div>
              <div className="about-project-monogram" aria-hidden="true">D</div>
              <h3>{domainBridgeProject.name}</h3>
              <p>
                An in-development prototype exploring practical AI workflows shaped around
                domain-specific context, appropriately sourced data, and real operational needs.
                This is not a live, universal AI platform.
              </p>
              <div className="about-project-attribution">
                <span>{domainBridgeProject.status.toUpperCase()} · {domainBridgeProject.phase.toUpperCase()}</span>
                <strong>{domainBridgeProject.architectName}</strong>
                <p>{domainBridgeProject.architectRole}</p>
                <p>{domainBridgeProject.architectSummary}</p>
                <p>{domainBridgeProject.delivery}</p>
              </div>
              <Link href="/#domainbridge">Explore the concept <span aria-hidden="true">↗</span></Link>
            </article>
            <article className="about-project-card about-project-card-future">
              <div className="about-project-meta">
                <span>FUTURE CONCEPT</span>
                <span>NOT IN DEVELOPMENT</span>
              </div>
              <div className="about-project-monogram" aria-hidden="true">I</div>
              <h3>IdeaStore</h3>
              <p>
                A future-facing idea exploring how community ideas might find feedback, collaborators,
                and a path toward practical prototypes.
              </p>
              <Link href="/ideastore">See the IdeaStore preview <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
          <p className="about-project-disclaimer">
            {productStoreProject.name} is in product development; its estimated MVP prototype delivery target is {productStoreProject.targetDate}, not a full product launch date. {domainBridgeProject.name} is in prototype development with no delivery target set. IdeaStore remains a future concept, and marketplace transactions are not connected.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-people-title" className="about-people-section">
        <div className="page-shell about-people-content">
          <div className="about-section-heading about-people-heading">
            <div>
              <div className="store-eyebrow"><span /> THE PEOPLE BEHIND THE PURPOSE</div>
              <h2 id="about-people-title">One team. One family. A comfortable space for all.</h2>
            </div>
            <p>
              Founders, mentors, teachers, supporters, collaborators—and everyone our work is here
              to serve, learning and building side by side.
            </p>
          </div>
          <TeamProfiles />
          <p className="team-values-ribbon">
            <span>Bold in ambition</span>
            <span>Calm in judgement</span>
            <span>Kind in action</span>
            <span>Steady in effort</span>
            <span>Rooted in community</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="careers-title" className="about-careers-section" id="careers">
        <div className="page-shell about-careers-layout">
          <div>
            <div className="store-eyebrow"><span /> OPEN TO TALENT ACROSS DISCIPLINES</div>
            <h2 id="careers-title">Bring your skills.<br /><em>Grow with the work.</em></h2>
          </div>
          <div className="about-careers-copy">
            <p>
              We welcome contributors across product, design, engineering, AI, research, and more,
              from every background and career stage. We assess role-related skills fairly;
              engagements depend on project needs and mutual fit.
            </p>
            <a className="store-secondary-link" href="mailto:info@makelifeeasy.co.in?subject=Freelance%20or%20career%20opportunity">
              Share your profile or portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-cta-title" className="about-cta-section">
        <div className="page-shell about-cta-content">
          <div>
            <span>ONE TEAM · SHARED PURPOSE</span>
            <h2 id="about-cta-title">There is room to build something meaningful together.</h2>
            <p>
              If this way of working feels like yours, let’s start a conversation.
            </p>
          </div>
          <a className="about-cta-link" href="mailto:info@makelifeeasy.co.in">
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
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
            <Link href="/ideastore">IdeaStore</Link>
            <Link href="/about">About Us</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies India Private Limited. All rights reserved.</span>
          <span>Product Store TN and future product experiences are presented as concepts; marketplace transactions are not connected.</span>
        </div>
      </footer>
      <StoreMotion />
    </main>
  );
}
