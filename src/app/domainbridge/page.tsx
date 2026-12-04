import type { Metadata } from "next";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import { domainBridgeProject } from "../project-status";

export const metadata: Metadata = {
  title: "DomainBridge AI — Project Preview | MakeLifeEasy",
  description:
    "Explore DomainBridge AI, an in-progress procurement workflow prototype focused on purchase-order and supplier follow-up.",
};

const workflowSteps = [
  {
    number: "01",
    title: "Bring in the purchase-order context",
    description:
      "Enter order details manually or upload a CSV/text file with purchase-order and supplier information.",
  },
  {
    number: "02",
    title: "Set supplier and follow-up rules",
    description:
      "Review the supplier contact, preferred channel and language, reminder timing, escalation setting, and human-approval preference.",
  },
  {
    number: "03",
    title: "Choose the demo or model setup",
    description:
      "Use the built-in demo behavior, or configure an OpenAI-compatible provider and model for a connected prototype run.",
  },
  {
    number: "04",
    title: "Run and review the result",
    description:
      "Inspect the follow-up decision, risk reasons, and suggested supplier message before anyone takes action.",
  },
];

export default function DomainBridgePage() {
  return (
    <main className="store-homepage domainbridge-page">
      <header className="store-site-header">
        <Link aria-label="MakeLifeEasy home" className="store-brand" href="/">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span className="store-brand-company">Technologies</span>
          </span>
        </Link>
        <SiteNavigation
          items={[
            { href: "/#projects", label: "Our projects" },
            { href: "/how-we-differ", label: "Project scope" },
            { href: "#business-workflow", label: "Business workflow" },
            { href: "#how-to-use", label: "How to use" },
            { href: "#plans", label: "Pricing status" },
            { href: "/#contact", label: "Contact" },
            { href: "/about", label: "About Us" },
          ]}
        />
        <span className="idea-route-status"><i /> IN PROGRESS</span>
      </header>

      <section className="idea-route-hero domainbridge-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> PROJECT 02 · TEAM PROJECT</div>
          <h1>DomainBridge AI<br /><em>workflows shaped around real work.</em></h1>
          <p>
            DomainBridge AI is in progress as a focused AI-assisted workflow project shaped
            around a team’s domain, context, and operating data. Its current prototype explores one
            practical business problem—purchase-order and supplier follow-up.
          </p>
          <div className="idea-route-actions">
            <a className="store-primary-button" href="#business-workflow">Explore the business workflow <span aria-hidden="true">↓</span></a>
            <a className="store-secondary-link" href="#plans">Pricing status <span aria-hidden="true">↘</span></a>
            <a className="store-secondary-link domainbridge-live-link" href={domainBridgeProject.url} target="_blank" rel="noreferrer">Open deployed prototype <span aria-hidden="true">↗</span></a>
          </div>
          <span className="idea-route-disclaimer">
            Prototype walkthrough · Not a live production service · No subscription checkout
          </span>
        </div>
      </section>

      <section
        aria-labelledby="domainbridge-contributor-name"
        className="domainbridge-contribution-section"
      >
        <div className="page-shell">
          <article className="domainbridge-contribution-card">
            <div aria-hidden="true" className="domainbridge-contributor-mark">KD</div>
            <div className="domainbridge-contributor-copy">
              <div className="store-eyebrow"><span /> PROJECT 02 · PROJECT TEAM</div>
              <h2 id="domainbridge-contributor-name">{domainBridgeProject.architectName}</h2>
              <p className="domainbridge-contributor-role">{domainBridgeProject.architectRole}</p>
              <p className="domainbridge-project-contribution">{domainBridgeProject.architectSummary}</p>
              <p className="domainbridge-project-phase">
                Phase · {domainBridgeProject.phase} <span aria-hidden="true">·</span> {domainBridgeProject.delivery}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="business-workflow-title" className="domainbridge-business-section" id="business-workflow">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> BUSINESS VIEW · PROCUREMENT OPERATIONS</div>
              <h2 id="business-workflow-title">Keep supplier follow-up<br /><em>clear, timely, and reviewable.</em></h2>
            </div>
            <p>
              The current business prototype focuses on repetitive coordination around purchase
              orders—not autonomous procurement or automatic supplier messaging.
            </p>
          </div>

          <div className="domainbridge-workflow-preview">
            <div className="domainbridge-preview-top">
              <div>
                <span className="domainbridge-preview-kicker">ILLUSTRATIVE BUSINESS WORKFLOW</span>
                <h3>Purchase-order follow-up</h3>
              </div>
              <span className="domainbridge-preview-status">SAMPLE DATA</span>
            </div>
            <div className="domainbridge-process-grid">
              <article>
                <span>01 · INPUT</span>
                <strong>Order + supplier context</strong>
                <p>PO status, items, delivery date, contact preferences, and business priority.</p>
              </article>
              <span aria-hidden="true" className="domainbridge-process-arrow">→</span>
              <article>
                <span>02 · REVIEW</span>
                <strong>Follow-up and risk checks</strong>
                <p>Check for missing acknowledgement, delivery delay, urgency, and escalation rules.</p>
              </article>
              <span aria-hidden="true" className="domainbridge-process-arrow">→</span>
              <article>
                <span>03 · HUMAN ACTION</span>
                <strong>Review a suggested next step</strong>
                <p>Inspect the decision and draft message; a person decides what to send or change.</p>
              </article>
            </div>
            <p className="domainbridge-preview-disclaimer">
              This is a product-flow illustration, not a live dashboard. The prototype does not
              send email, WhatsApp, or purchase orders.
            </p>
          </div>

          <div className="domainbridge-value-grid">
            <article>
              <span>FOR PROCUREMENT TEAMS</span>
              <h3>Less repeated checking.</h3>
              <p>Bring order facts, supplier preferences, and reminder rules into one review flow.</p>
            </article>
            <article>
              <span>FOR OPERATIONS LEADS</span>
              <h3>Earlier visibility into risk.</h3>
              <p>Surface acknowledgement gaps and delivery concerns for a human to assess.</p>
            </article>
            <article>
              <span>FOR SUPPLIERS</span>
              <h3>More consistent follow-up.</h3>
              <p>Prepare clear, context-aware messages without claiming the system contacts suppliers itself.</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-to-use-title" className="domainbridge-guide-section" id="how-to-use">
        <div className="page-shell domainbridge-guide-layout">
          <div className="domainbridge-guide-intro">
            <div className="store-eyebrow"><span /> PROTOTYPE WALKTHROUGH</div>
            <h2 id="how-to-use-title">How to use<br /><em>the current demo.</em></h2>
            <p>
              The working prototype presents one dashboard with configuration panels, file input,
              and an agent result preview.
            </p>
          </div>
          <ol className="domainbridge-step-list">
            {workflowSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="page-shell domainbridge-safety-note">
          <span aria-hidden="true">i</span>
          <p>
            Use synthetic or approved test data in a demo. A configured model provider may process
            the data you submit under that provider’s terms; no security review, production
            deployment, or data-retention controls are represented here.
          </p>
        </div>
      </section>

      <section aria-labelledby="plans-title" className="domainbridge-plans-section" id="plans">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> COMMERCIAL MODEL · NOT SET</div>
              <h2 id="plans-title">Pricing is<br /><em>not set.</em></h2>
            </div>
            <p>
              The current demo has no subscriptions, billing, or plan limits. Pricing will be
              considered after the workflow has been validated.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-title" className="domainbridge-scope-section">
        <div className="page-shell domainbridge-scope-layout">
          <div>
            <div className="store-eyebrow"><span /> HONEST SCOPE</div>
            <h2 id="scope-title">A focused prototype,<br /><em>not a finished platform.</em></h2>
          </div>
          <div>
            <p>
              The current prototype demonstrates procurement follow-up decisions and can call a
              configured OpenAI-compatible model. The business workflow is to review order and
              supplier context, identify follow-up triggers, and prepare a suggested message for
              human review.
            </p>
            <p>
              There is no production billing, supplier messaging integration, persistent business
              workspace, or verified performance data. Future scope and pricing remain undecided
              pending workflow validation.
            </p>
          </div>
        </div>
      </section>

      <section className="domainbridge-cta-section">
        <div className="page-shell domainbridge-cta-inner">
          <div>
            <span className="idea-route-status"><i /> IN PROGRESS</span>
            <h2>Have a similar workflow<br />worth exploring?</h2>
            <p>We are open to conversations about a small, clearly scoped pilot with a real operational problem.</p>
          </div>
          <Link className="store-primary-button" href="/about">Meet MakeLifeEasy <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <Link aria-label="MakeLifeEasy home" className="store-brand store-footer-brand" href="/">
            <span aria-hidden="true" className="store-brand-mark">m</span>
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
          </Link>
          <p>MakeLifeEasy Technologies</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Company home</Link>
            <Link href="/how-we-differ">Project scope</Link>
            <a href="#business-workflow">Business workflow</a>
            <a href="#plans">Pricing status</a>
            <a href={domainBridgeProject.url} target="_blank" rel="noreferrer">Open deployed prototype</a>
            <Link href="/about">About Us</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies. All rights reserved.</span>
          <span>DomainBridge AI is an in-progress prototype. Its delivery target is not set, and pricing is not available.</span>
        </div>
      </footer>
    </main>
  );
}
