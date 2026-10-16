import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNavigation from "../components/site-navigation";
import { domainBridgeProject } from "../project-status";

export const metadata: Metadata = {
  title: "DomainBridge AI — Project Preview | MakeLifeEasy",
  description:
    "Explore DomainBridge AI, an in-development procurement workflow prototype with its project team, proposed technical architecture, and subscription concepts.",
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
            <span className="store-brand-company">Technologies India Private Limited</span>
          </span>
        </Link>
        <SiteNavigation
          items={[
            { href: "/#projects", label: "Our projects" },
            { href: "/how-we-differ", label: "How we differ" },
            { href: "#business-workflow", label: "Business workflow" },
            { href: "#how-to-use", label: "How to use" },
            { href: "#architecture", label: "Technical design" },
            { href: "#plans", label: "Demo & plans" },
            { href: "/about#careers", label: "Work with us" },
            { href: "/about", label: "About Us" },
          ]}
        />
        <span className="idea-route-status"><i /> IN DEVELOPMENT</span>
      </header>

      <section className="idea-route-hero domainbridge-hero">
        <div className="page-shell idea-route-hero-inner">
          <div className="store-eyebrow"><span /> PROJECT 02 · FOUNDER-ORIGINATED</div>
          <h1>DomainBridge AI<br /><em>workflows shaped around real work.</em></h1>
          <p>
            DomainBridge AI is in development as a focused AI-assisted workflow project shaped
            around a team’s domain, context, and operating data. Its current prototype explores one
            practical business problem—purchase-order and supplier follow-up.
          </p>
          <div className="idea-route-actions">
            <a className="store-primary-button" href="#business-workflow">Explore the business workflow <span aria-hidden="true">↓</span></a>
            <a className="store-secondary-link" href="#plans">See demo and subscription notes <span aria-hidden="true">↘</span></a>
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
            <div className="domainbridge-contributor-portrait">
              <Image
                alt={`${domainBridgeProject.architectName}, ${domainBridgeProject.architectRole}`}
                height={531}
                sizes="(max-width: 760px) 64px, 76px"
                src={domainBridgeProject.portrait}
                width={413}
              />
            </div>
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

      <section aria-labelledby="architecture-title" className="domainbridge-architecture-section" id="architecture">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> RECOMMENDED TECHNICAL BLUEPRINT</div>
              <h2 id="architecture-title">Deterministic where it matters.<br /><em>AI-assisted where it helps.</em></h2>
            </div>
            <p>
              This is a proposed production architecture, not a claim about what the current
              prototype already delivers.
            </p>
          </div>

          <div className="domainbridge-architecture-grid">
            <article>
              <span>01 · EXPERIENCE</span>
              <h3>Business workspace</h3>
              <p>Role-aware web app for procurement, operations, approvers, and administrators; guided CSV import with schema validation and clear error reports.</p>
            </article>
            <article>
              <span>02 · APPLICATION</span>
              <h3>Workflow orchestration</h3>
              <p>Versioned workflow definitions, deterministic rules for reminders and risk signals, idempotent jobs, and explicit human-approval gates.</p>
            </article>
            <article>
              <span>03 · AI LAYER</span>
              <h3>Provider-neutral model gateway</h3>
              <p>
                We plan to publish a free, general-purpose MakeLifeEasy model for the Free Pack;
                it is not released or integrated yet. Domain-specific workflows would add their own
                data, rules, and evaluation, with provider adapters as appropriate.
              </p>
            </article>
            <article>
              <span>04 · BUSINESS DATA</span>
              <h3>Tenant-scoped records</h3>
              <p>Separate customer workspaces for purchase orders, supplier preferences, workflow runs, policy settings, and audit events.</p>
            </article>
            <article>
              <span>05 · DOMAIN PACKS</span>
              <h3>Reusable, not one-size-fits-all</h3>
              <p>Each domain gets its own data schema, approved sources, workflow rules, evaluation set, and explicit capability boundaries.</p>
            </article>
            <article>
              <span>06 · CONNECTIVITY</span>
              <h3>Controlled integrations</h3>
              <p>Start with CSV import/export. Add ERP, email, or messaging connectors only after consent, permissions, delivery logs, and approval behavior are defined.</p>
            </article>
            <article>
              <span>07 · OPERATIONS</span>
              <h3>Observable and testable</h3>
              <p>Run-level logs, redacted traces, quality evaluations, latency and failure monitoring, and a way to replay representative test cases.</p>
            </article>
          </div>

          <div className="domainbridge-reference-stack">
            <div>
              <span className="domainbridge-architecture-kicker">SUGGESTED REFERENCE STACK · CHOOSE AFTER PILOT NEEDS ARE KNOWN</span>
              <h3>Keep the first release boring, modular, and supportable.</h3>
            </div>
            <dl>
              <div><dt>Web workspace</dt><dd>Next.js + TypeScript; server-side sessions and role-aware routes.</dd></div>
              <div><dt>Workflow API</dt><dd>FastAPI service with typed request/response schemas and versioned rules.</dd></div>
              <div><dt>Business records</dt><dd>PostgreSQL with tenant scoping; enforce isolation in the data layer, not just the UI.</dd></div>
              <div><dt>Background work</dt><dd>Managed queue and workers for imports, long-running model calls, retries, and scheduled reminders.</dd></div>
              <div><dt>Files and secrets</dt><dd>Private object storage for temporary uploads; a managed secrets vault for provider credentials.</dd></div>
              <div><dt>Quality and operations</dt><dd>Structured logs, metrics, traces, and an evaluation set for each workflow/domain pack.</dd></div>
            </dl>
          </div>

          <div className="domainbridge-security-panel">
            <div>
              <span className="domainbridge-architecture-kicker">SECURITY BASELINE BEFORE CUSTOMER DATA</span>
              <h3>Trust is designed into the workflow.</h3>
            </div>
            <ul>
              <li>Encrypt traffic in transit and stored business data at rest.</li>
              <li>Keep provider credentials in a server-side secret store; never expose keys in browser code or logs.</li>
              <li>Document each model provider’s data-retention terms and prefer no-training settings where available.</li>
              <li>Enforce workspace isolation, least-privilege roles, and auditable administrative actions.</li>
              <li>Set documented retention, export, and deletion controls before onboarding real records.</li>
              <li>Require human approval before any external message or consequential business action.</li>
              <li>Evaluate prompt injection, malformed uploads, hallucinations, and provider failures before release.</li>
            </ul>
          </div>

          <p className="domainbridge-architecture-disclaimer">
            Suggested implementation path: validate one procurement workflow with synthetic data,
            then add authentication and tenant boundaries, persisted runs and audit events, provider
            secret management, evaluations, and only then carefully scoped integrations.
          </p>
        </div>
      </section>

      <section aria-labelledby="plans-title" className="domainbridge-plans-section" id="plans">
        <div className="page-shell">
          <div className="idea-route-section-heading">
            <div>
              <div className="store-eyebrow"><span /> PROPOSED COMMERCIAL MODEL · NOT LIVE</div>
              <h2 id="plans-title">Start small. Price for<br /><em>useful work, not hype.</em></h2>
            </div>
            <p>
              Suggested India-first monthly pricing for discussion and validation. Prices and
              limits are recommendations—not current offers or implemented entitlements.
            </p>
          </div>
          <div className="domainbridge-plan-grid">
            <article className="domainbridge-plan-card">
              <span className="domainbridge-plan-label">LEARN THE WORKFLOW</span>
              <h3>Free Pack</h3>
              <p className="domainbridge-plan-price">₹0 <span>/ month</span></p>
              <p className="domainbridge-plan-summary">For individuals exploring the workflow with synthetic or sample data.</p>
              <ul>
                <li>1 user · 1 workspace</li>
                <li>Planned access to our free, general-purpose model—not released yet</li>
                <li>Proposed fair-use workflow limit, to be validated before launch</li>
                <li>Manual entry and CSV import/export</li>
                <li>No domain-specific model, live integrations, or automated messaging</li>
                <li>7-day run history</li>
              </ul>
            </article>
            <article className="domainbridge-plan-card domainbridge-plan-highlight">
              <span className="domainbridge-plan-label">RECOMMENDED FIRST PAID TIER</span>
              <h3>Builder</h3>
              <p className="domainbridge-plan-price">₹1,499 <span>/ workspace / month</span></p>
              <p className="domainbridge-plan-summary">For a small team validating one repeatable operational workflow.</p>
              <ul>
                <li>Up to 3 users · 1 workspace</li>
                <li>Up to 500 workflow runs / month</li>
                <li>Up to 3 configured workflows</li>
                <li>Bring your own model-provider key</li>
                <li>30-day run history and basic exports</li>
                <li>Human review queue and email support</li>
              </ul>
            </article>
            <article className="domainbridge-plan-card">
              <span className="domainbridge-plan-label">FOR ACTIVE OPERATIONS TEAMS</span>
              <h3>Business</h3>
              <p className="domainbridge-plan-price">₹5,999 <span>/ workspace / month</span></p>
              <p className="domainbridge-plan-summary">For teams coordinating supplier follow-ups across a shared operation.</p>
              <ul>
                <li>Up to 10 users · 1 workspace</li>
                <li>Up to 3,000 workflow runs / month</li>
                <li>Up to 10 configured workflows</li>
                <li>Role-based access and approval policies</li>
                <li>90-day history, audit export, and usage view</li>
                <li>Priority support during business hours</li>
              </ul>
            </article>
            <article className="domainbridge-plan-card domainbridge-enterprise-card">
              <span className="domainbridge-plan-label">FOR COMPLEX OR REGULATED NEEDS</span>
              <h3>Scale</h3>
              <p className="domainbridge-plan-price">Custom <span>/ scoped proposal</span></p>
              <p className="domainbridge-plan-summary">For larger deployments that need integration, governance, and rollout planning.</p>
              <ul>
                <li>Custom users, workspaces, and run volumes</li>
                <li>Integration and deployment discovery</li>
                <li>Security and data-processing review</li>
                <li>Retention, support, and service targets agreed in writing</li>
                <li>Pricing after technical discovery and scope</li>
              </ul>
            </article>
          </div>
          <p className="domainbridge-pricing-note">
            <strong>Pricing assumptions to validate:</strong> Indicative INR list prices, billed monthly
            per workspace; applicable taxes extra. The Free Pack is intended to use a general-purpose
            model published by MakeLifeEasy, subject to a fair-use limit; publication, hosting, license,
            and quotas are future work, not available today. Paid tiers may use a customer-provided
            model-provider key. No automatic overage: pause new runs at the plan limit and let the
            workspace owner upgrade or wait for reset. Annual discounts,
            free trials, and final run definitions should be tested with pilot users before launch.
            If validated, begin with month-to-month billing and owner-controlled cancellation; publish
            the renewal and cancellation terms before collecting payment.
          </p>
          <div className="domainbridge-plan-footnotes">
            <p><strong>“Workflow run” proposal:</strong> One accepted business record processed through one published workflow, with one final reviewed result. Retries caused by platform errors should not count against the allowance.</p>
            <p><strong>Prototype reality:</strong> The current UI only exposes “Free Demo” and “Premium Mock” toggles and mentions “Ultra” for custom tools. It has no live billing, subscription entitlements, user accounts, usage metering, or plan-limit enforcement.</p>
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
              workspace, or proof of performance claims in this prototype. The architecture and
              subscription tiers above are recommendations for future validation—not implemented
              capabilities. The planned free general-purpose model has not been published or
              integrated. A future deployment would need a clearly scoped use case, appropriate
              data controls, and human review.
            </p>
          </div>
        </div>
      </section>

      <section className="domainbridge-cta-section">
        <div className="page-shell domainbridge-cta-inner">
          <div>
            <span className="idea-route-status"><i /> IN DEVELOPMENT</span>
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
          <p>Thoughtful products. Closer communities.</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Company home</Link>
            <Link href="/how-we-differ">How we differ</Link>
            <a href="#business-workflow">Business workflow</a>
            <a href="#plans">Demo &amp; plans</a>
            <Link href="/about">About Us</Link>
          </nav>
        </div>
        <div className="page-shell store-footer-bottom">
          <span>© 2026 MakeLifeEasy Technologies India Private Limited. All rights reserved.</span>
          <span>DomainBridge AI is in prototype development; its delivery target is not set. Architecture and subscription tiers are proposed only, and no plans are available for purchase.</span>
        </div>
      </footer>
    </main>
  );
}
