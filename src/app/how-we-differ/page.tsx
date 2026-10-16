import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import { domainBridgeProject, productStoreProject } from "../project-status";

export const metadata: Metadata = {
  title: "How We Differ — MakeLifeEasy Technologies",
  description:
    "See the choices shaping MakeLifeEasy: people-first problem solving, local-first commerce, focused AI workflows, community ideas, and honest product stages.",
};

const commitments = [
  {
    number: "01",
    title: "Start with a real need",
    description:
      "We look for a specific point of friction, learn from the people closest to it, and shape a focused product idea before adding technology for its own sake.",
  },
  {
    number: "02",
    title: "Design for the whole ecosystem",
    description:
      "Customers, local sellers, suppliers, makers, collaborators, and communities all matter. We consider who benefits, who carries the effort, and what a fair next step looks like.",
  },
  {
    number: "03",
    title: "Match the solution to the work",
    description:
      "A local shop, an operations team, and a community maker do not have the same needs. Our concepts aim for practical choices that fit each context instead of forcing one model everywhere.",
  },
  {
    number: "04",
    title: "Be clear about what exists",
    description:
      "A prototype, a product in development, and a future concept are different things. We label them honestly and avoid presenting a roadmap as a working service.",
  },
];

const productApproaches = [
  {
    id: "product-store",
    number: "01",
    label: "LOCAL COMMERCE · PRODUCT STORE TN",
    title: "A shop-led local storefront, with delivery that can fit the seller.",
    description:
      "Instead of designing only for one broad, uniform shopping journey, Product Store TN starts with regional discovery and the identity of individual vendors. Customers should be able to find local shops, follow their work, and share needs that may help shape what comes next.",
    points: [
      "Planned Free seller pack: sellers choose a nearby delivery radius, within a maximum kilometre cap that is still to be defined.",
      "The intended experience shows a listing as locally deliverable only to shoppers whose delivery location is within that seller’s radius.",
      "A proposed paid option could let sellers offer broader coverage, including across Tamil Nadu or farther, wherever they can fulfil.",
      "Local delivery is meant to give small sellers a lower-cost way to serve nearby customers; broader reach remains the seller’s choice, not a sales guarantee.",
    ],
    note:
      "Seller packs, distance controls, and delivery coverage are plans—not live features. Orders and payments are not connected.",
    href: "/#why-product-store",
    linkLabel: "See the Product Store TN concept",
  },
  {
    id: "domainbridge",
    number: "02",
    label: "FOCUSED AI · DOMAINBRIDGE AI",
    title: "AI shaped around a workflow—not a claim to solve every domain today.",
    description:
      "The current demonstrator explores purchase-order and supplier follow-up. The broader idea is to adapt workflows to each domain’s relevant context, appropriately sourced data, rules, and evaluation—not to treat one model response as a complete solution.",
    points: [
      "A person reviews suggested decisions and messages before any consequential action.",
      "Future domain packs would need suitable data permissions, clear limits, and testing against representative cases.",
      "A free, general-purpose MakeLifeEasy model is a future intention; it has not been released or integrated.",
      "Technical architecture and subscription tiers on the project preview are recommendations for discussion, not a production service or active offer.",
    ],
    note:
      "The current prototype is a demonstration, not a live universal AI platform. It does not send supplier messages or connect to production procurement systems.",
    href: "/domainbridge",
    linkLabel: "Explore the DomainBridge AI preview",
  },
  {
    id: "ideastore",
    number: "03",
    label: "COMMUNITY IDEAS · IDEASTORE",
    title: "Let people’s needs inform what gets made next.",
    description:
      "InventStore and the future IdeaStore concept explore a path from sharing a need, to finding community interest, to developing a prototype that a maker can present. IdeaStore grew from a college team concept supported by the ACM Student Chapter at SRM. The goal is to make contribution and useful feedback visible—not to equate value with spending.",
    points: [
      "Community ideas could attract feedback and travel from local discovery to a wider regional audience.",
      "A future contribution score is intended to reflect participation, not purchasing power; its formula is not finalized.",
      "IdeaStore is a future concept. Idea rankings, maker connections, and sponsorship features are not live.",
      "Any future sponsorship would be voluntary and discussed directly with the creator; it is not promised or required.",
    ],
    note:
      "These are early concepts, not an active marketplace for ideas, prototypes, or sponsorship.",
    href: "/ideastore",
    linkLabel: "See the IdeaStore concept",
  },
];

export default function HowWeDifferPage() {
  return (
    <main className="store-homepage how-we-differ-page">
      <header className="store-site-header">
        <Link aria-label="MakeLifeEasy home" className="store-brand" href="/">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span className="store-brand-company">Technologies India Private Limited</span>
          </span>
        </Link>
        <SiteNavigation
          items={[
            { href: "/", label: "Home" },
            { href: "/#projects", label: "Our projects" },
            { href: "/how-we-differ", label: "How we differ", current: true },
            { href: "/about", label: "About Us" },
          ]}
        />
        <Link className="store-header-link" href="/about#careers">
          Work with us <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section aria-labelledby="difference-hero-title" className="idea-route-hero how-we-differ-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> OUR POINT OF VIEW · OUR PRODUCT CHOICES</div>
          <h1 id="difference-hero-title">Different by design.<br /><em>Honest about what’s next.</em></h1>
          <p>
            MakeLifeEasy is an early-stage technology company exploring practical ways to solve
            real-world problems. What sets our direction apart is the care we put into the problem,
            the people affected by it, and the stage of the solution—not a claim that we have
            everything figured out.
          </p>
          <div className="idea-route-actions">
            <Link className="store-primary-button" href="#product-approaches">
              Explore our choices <span aria-hidden="true">↓</span>
            </Link>
            <Link className="store-secondary-link" href="/#projects">
              Meet the projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="idea-route-disclaimer">
            Our intended approach · Project stages and availability are shown transparently
          </span>
        </div>
      </section>

      <section aria-labelledby="commitments-title" className="difference-commitments-section">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> HOW WE CHOOSE TO BUILD</div>
              <h2 id="commitments-title">A few deliberate choices<br /><em>behind every idea.</em></h2>
            </div>
            <p>
              We want the experience to work for the people involved—not only to look impressive
              in a demo. These principles guide what we explore and what we choose not to promise.
            </p>
          </div>
          <div className="difference-commitments-grid">
            {commitments.map((commitment) => (
              <article key={commitment.number}>
                <span>{commitment.number}</span>
                <h3>{commitment.title}</h3>
                <p>{commitment.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="product-approaches-title" className="difference-products-section" id="product-approaches">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> HOW IT SHOWS UP IN OUR WORK</div>
              <h2 id="product-approaches-title">Different problems.<br /><em>Purpose-built directions.</em></h2>
            </div>
            <p>
              We are not building one product and stretching it to fit everyone. Each project has
              a distinct audience, a specific problem, and a clearly stated stage.
            </p>
          </div>
          <div className="difference-product-list">
            {productApproaches.map((product) => (
              <article className="difference-product-card" id={product.id} key={product.id}>
                <div className="difference-product-number">{product.number}</div>
                <div className="difference-product-content">
                  <span>{product.label}</span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <ul>
                    {product.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <p className="difference-product-note">{product.note}</p>
                  <Link className="store-secondary-link" href={product.href}>
                    {product.linkLabel} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="work-together-title" className="difference-work-section">
        <div className="page-shell difference-work-layout">
          <div>
            <div className="store-eyebrow"><span /> PEOPLE AND OPPORTUNITY</div>
            <h2 id="work-together-title">Make room for skills<br /><em>at every career stage.</em></h2>
          </div>
          <div>
            <p>
              We welcome freelance collaborators across the roles our work needs, including
              junior and senior contributors. Our aim is to assess people on role-related skills,
              experience, and collaboration—not unrelated personal characteristics.
            </p>
            <p>
              Founder-led work is supported by 10+ mentors. We also value student-team
              collaboration and the support that helps early ideas take shape.
            </p>
            <p>
              As the company grows, a freelance engagement could lead to an employment opportunity
              where a suitable role, business need, and mutual fit exist. That path is an aspiration,
              not a promise of a job or an active opening.
            </p>
            <Link className="store-secondary-link" href="/about#careers">
              Read about working with us <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="stage-title" className="difference-stage-section">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> CLARITY OVER HYPE</div>
              <h2 id="stage-title">What’s real today.<br /><em>What’s still a direction.</em></h2>
            </div>
            <p>
              We want every visitor, collaborator, and potential partner to be able to tell the
              difference between a working demonstration and a future ambition.
            </p>
          </div>
          <div className="difference-stage-grid">
            <article>
              <span>{productStoreProject.status.toUpperCase()} · EST. {productStoreProject.targetDate.toUpperCase()}</span>
              <h3>{productStoreProject.name}</h3>
              <p>A regional product-discovery project led by its founder, CEO and CTO, with project mentoring. Estimated MVP prototype delivery: {productStoreProject.targetDate}; this is not a full product launch date. Live listings, ordering, and seller delivery settings are not connected.</p>
            </article>
            <article>
              <span>{domainBridgeProject.status.toUpperCase()} · DELIVERY TARGET NOT SET</span>
              <h3>{domainBridgeProject.name}</h3>
              <p>A procurement workflow prototype in development with {domainBridgeProject.architectName} as solution architect. It is not a production service, and the proposed model and plans are not live.</p>
            </article>
            <article>
              <span>FUTURE CONCEPT</span>
              <h3>IdeaStore</h3>
              <p>An exploration of community ideas and maker discovery. The concept is not a live platform.</p>
            </article>
          </div>
          <p className="difference-honesty-note">
            These are the priorities we intend to build around—not claims that other companies
            cannot offer similar features. We will keep validating the ideas with the people they
            are meant to serve, and update the scope as we learn.
          </p>
        </div>
      </section>

      <section className="idea-route-cta difference-cta">
        <div className="page-shell idea-route-cta-inner">
          <div>
            <span className="idea-route-status"><i /> EARLY-STAGE COMPANY</span>
            <h2>Real problems deserve<br />thoughtful next steps.</h2>
            <p>Explore the work, see what is still taking shape, and find a project that resonates.</p>
          </div>
          <Link className="store-primary-button" href="/#projects">
            Explore our projects <span aria-hidden="true">↗</span>
          </Link>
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
            <Link href="/#projects">Our projects</Link>
            <Link href="/about">About Us</Link>
            <Link href="/about#careers">Work with us</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies India Private Limited. All rights reserved.</span>
          <span>Project plans, future features, and availability are subject to validation.</span>
        </div>
      </footer>
    </main>
  );
}
