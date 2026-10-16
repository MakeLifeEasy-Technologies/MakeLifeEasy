import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FounderCarousel from "../components/founder-carousel";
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
    title: "Make everyday choices easier.",
    description:
      "We want useful products to be easier to discover, understand, and access—without adding more noise to everyday life.",
  },
  {
    number: "02",
    label: "FOR LOCAL BUSINESSES",
    title: "Give good work room to be seen.",
    description:
      "We are exploring better ways for local vendors to present their shops and products, keep their own identity, and reach beyond their immediate neighbourhood.",
  },
  {
    number: "03",
    label: "FOR MAKERS",
    title: "Help promising ideas take a next step.",
    description:
      "Our future concepts are intended to make it easier to share an idea, find useful feedback, and explore a path toward a practical prototype.",
  },
  {
    number: "04",
    label: "FOR COMMUNITIES",
    title: "Build with the place in mind.",
    description:
      "The best solutions grow from local context. We aim to learn from the people closest to a problem and create products that can improve with them.",
  },
];

const principles = [
  {
    number: "01",
    title: "Listen closely",
    description: "Understand the people and the problem before choosing a solution.",
  },
  {
    number: "02",
    title: "Focus the idea",
    description: "Make the first step useful, clear, and small enough to learn from.",
  },
  {
    number: "03",
    title: "Build thoughtfully",
    description: "Use technology where it makes an experience genuinely better.",
  },
  {
    number: "04",
    title: "Keep improving",
    description: "Use what we learn to make the next version more helpful.",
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
              MakeLifeEasy Technologies India Private Limited is an early-stage technology company
              creating thoughtful digital products for everyday needs. We look for real points of
              friction, listen to the people closest to them, and build practical solutions—one
              focused idea at a time.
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
              <h2 id="stakeholder-title">Different lives. Shared opportunity.</h2>
            </div>
            <p>
              Technology matters most when it helps people move forward. We keep the needs of the
              whole ecosystem in view—not just the product.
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
            <h2 id="approach-title">Start with the problem. <em>Stay close to the people.</em></h2>
            <p>
              We believe lasting progress comes from curiosity, collaboration, and honest learning.
              We are building step by step, with care for the people each product is meant to serve.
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
            {productStoreProject.name} is in product development with a two-month target; {domainBridgeProject.name} is in prototype development with no delivery target set. IdeaStore remains a future concept, and marketplace transactions are not connected.
          </p>
        </div>
      </section>

      <section aria-labelledby="about-people-title" className="about-people-section">
        <div className="page-shell about-people-content">
          <div className="about-section-heading about-people-heading">
            <div>
              <div className="store-eyebrow"><span /> THE PEOPLE BEHIND THE PURPOSE</div>
              <h2 id="about-people-title">Built with curiosity. Made stronger together.</h2>
            </div>
            <p>
              A small founding team, a broad set of perspectives, and a shared belief in solving
              useful problems with care.
            </p>
          </div>
          <FounderCarousel />
          <section aria-labelledby="cofounder-title" className="about-cofounder-card">
            <Image
              alt="Portrait of MakeLifeEasy Co-Founder and Business Head Pavin Sankar"
              className="about-cofounder-image"
              height={1350}
              src="/images/founder/co-founder-business-head.jpeg"
              width={1050}
            />
            <div>
              <span>FOUNDING LEADERSHIP</span>
              <h3 id="cofounder-title">Pavin Sankar · Co-Founder &amp; Business Head</h3>
              <p>
                Helping shape MakeLifeEasy’s business direction as the founding team develops its
                first projects.
              </p>
            </div>
          </section>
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
              We welcome freelance collaborators across the roles our products need—from product,
              design, engineering, AI and data to research, quality, operations, communications,
              business development, and other disciplines as needs arise. Opportunities may suit
              junior and senior contributors alike.
            </p>
            <p>
              We aim to assess people fairly on role-related skills, experience, and collaboration,
              without bias based on age, gender, disability, caste, religion, or other non-role-related
              characteristics. A freelance engagement may grow into employment when there is a
              suitable role, business need, and mutual fit; a transition is not guaranteed.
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
            <span>THOUGHTFUL PROGRESS, BUILT TOGETHER</span>
            <h2 id="about-cta-title">The next step is better when we take it together.</h2>
            <p>
              As an early-stage team, we are building carefully and focusing on one meaningful step
              at a time. If our direction resonates, we would welcome a conversation about shared
              ideas, perspectives, or opportunities to collaborate.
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
