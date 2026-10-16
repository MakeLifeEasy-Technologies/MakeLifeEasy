import RegionalStorePreview from "./components/regional-store-preview";
import MarketplacePagesPreview from "./components/marketplace-pages-preview";
import ProfilePagesPreview from "./components/profile-pages-preview";
import SiteNavigation from "./components/site-navigation";
import StoreMotion from "./components/store-motion";
import Image from "next/image";
import Link from "next/link";
import { domainBridgeProject, productStoreProject } from "./project-status";

const storeFeatures = [
  {
    number: "01",
    title: "Choose your city",
    text: "Start by choosing a city in Tamil Nadu. Product Store TN is designed to help you find participating local shops and the products they share.",
  },
  {
    number: "02",
    title: "Find shops and products",
    text: "See local vendors, learn about their shops, and browse their products. Explore beyond your city, with delivery availability shown according to each seller’s coverage.",
  },
  {
    number: "03",
    title: "Follow, browse, or share",
    text: "Follow vendors for their latest updates, explore products from any shop, or share a need or suggestion. Vendors can introduce their shop and products through a profile.",
  },
];

export default function Home() {
  return (
    <main className="store-homepage homepage-page">
      <header className="store-site-header">
        <a aria-label="MakeLifeEasy Technologies India Private Limited home" className="store-brand" href="#top">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span aria-label="MakeLifeEasy Technologies India Private Limited" className="store-brand-company">Technologies India Private Limited</span>
          </span>
        </a>
        <SiteNavigation
          items={[
            { href: "#projects", label: "Our projects" },
            { href: "#our-team", label: "Our team" },
            { href: "/how-we-differ", label: "How we differ" },
            { href: "#why-product-store", label: "Product Store TN" },
            { href: "#domainbridge", label: "DomainBridge AI" },
            { href: "/ideastore", label: "IdeaStore" },
            { href: "/about#careers", label: "Work with us" },
            { href: "/about", label: "About Us" },
          ]}
        />
        <Link className="store-header-link" href="/how-we-differ">
          How we differ
          <svg aria-hidden="true" className="store-header-link-arrow" fill="none" focusable="false" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" />
          </svg>
        </Link>
      </header>

      <section className="store-hero page-shell" id="top">
        <div className="store-hero-copy">
          <p className="store-company-attribution">MakeLifeEasy Technologies India Private Limited · Technology startup</p>
          <div className="store-eyebrow"><span /> COMPANY PORTFOLIO</div>
          <h1>We turn ideas<br />into useful<br /><em>technology products.</em></h1>
          <p className="store-hero-india-tagline">Together, advancing India through technology.</p>
          <div aria-label="Current project teams and delivery outlook" className="store-hero-build-preview">
            <div>
              <strong>01 · {productStoreProject.name}</strong>
              <span>{productStoreProject.leadName} · Founder, CEO &amp; CTO · 2-month target</span>
            </div>
            <div>
              <strong>02 · {domainBridgeProject.name}</strong>
              <span>{domainBridgeProject.architectName} · Solution Architect · delivery target not set</span>
            </div>
            <a href="#behind-the-build-title">Meet the people behind the projects <span aria-hidden="true">↘</span></a>
          </div>
          <p>
            <strong className="store-hero-promise">An early-stage technology company building products around everyday needs.</strong>
            Product Store TN is our first project, and DomainBridge AI is our second project, now in prototype development. IdeaStore remains a future concept. This website introduces our company, the ideas behind our projects, and the people building them.
          </p>
          <div className="store-hero-actions">
            <a className="store-primary-button" href="#projects">Meet our projects <span aria-hidden="true">↓</span></a>
            <a className="store-secondary-link" href="#why-us-title">Why MakeLifeEasy? <span aria-hidden="true">↓</span></a>
            <Link className="store-secondary-link" href="/about">About the company <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="store-hero-note"><span aria-hidden="true">✳</span> Company portfolio · Products in development</div>
        </div>
        <RegionalStorePreview />
      </section>

      <section aria-labelledby="behind-the-build-title" className="behind-build-section">
        <div className="page-shell">
          <div className="behind-build-heading">
            <div>
              <div className="store-eyebrow"><span /> BEHIND THE BUILD</div>
              <h2 id="behind-the-build-title">The people and progress behind each project.</h2>
            </div>
            <p>See who is guiding the work, the phase each project is in, and what is known about timing.</p>
          </div>
          <div className="behind-build-grid">
            <article className="behind-build-card">
              <div className="behind-build-card-top">
                <span>PROJECT 01</span>
                <span>{productStoreProject.status}</span>
              </div>
              <h3>{productStoreProject.name}</h3>
              <p className="behind-build-phase">Phase · {productStoreProject.phase}</p>
              <dl>
                <div>
                  <dt>Project lead</dt>
                  <dd>{productStoreProject.leadName}<span>{productStoreProject.leadRole} · Full-stack engineer</span></dd>
                </div>
                <div>
                  <dt>Mentor</dt>
                  <dd>
                    <a href={productStoreProject.mentorProfile} rel="noreferrer" target="_blank">
                      {productStoreProject.mentorName} · Google Scholar <span aria-hidden="true">↗</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Timing</dt>
                  <dd>{productStoreProject.delivery}</dd>
                </div>
              </dl>
            </article>
            <article className="behind-build-card behind-build-card-domain">
              <div className="behind-build-card-top">
                <span>PROJECT 02</span>
                <span>{domainBridgeProject.status}</span>
              </div>
              <div className="behind-build-domain-intro">
                <Image
                  alt="Arun Pandian J, Solution Architect for the Bridge AI project"
                  height={531}
                  sizes="46px"
                  src={domainBridgeProject.portrait}
                  width={413}
                />
                <div>
                  <h3>{domainBridgeProject.name}</h3>
                  <p className="behind-build-phase">Phase · {domainBridgeProject.phase}</p>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Project architect</dt>
                  <dd>{domainBridgeProject.architectName}<span>{domainBridgeProject.architectRole}</span></dd>
                </div>
                <div>
                  <dt>Timing</dt>
                  <dd>{domainBridgeProject.delivery}</dd>
                </div>
              </dl>
              <Link className="store-secondary-link" href="/domainbridge">
                Meet the project <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="company-purpose-title" className="company-purpose-section">
        <div className="page-shell company-purpose-layout">
          <div className="company-purpose-intro">
            <div className="store-eyebrow"><span /> OUR MISSION &amp; VISION</div>
            <h2 id="company-purpose-title">Technology with purpose.<br /><em>Opportunity for everyone.</em></h2>
            <p>
              Rooted in Tamil Nadu and connected to the wider India, we want progress to feel
              practical, inclusive, and shaped by the people it serves.
            </p>
          </div>
          <div className="company-purpose-cards">
            <article>
              <span>OUR MISSION</span>
              <h3>Bring people, ideas, and technical intelligence together.</h3>
              <p>
                As an Indian technology company, our mission is to apply technical intelligence
                and technology to real-world needs—building useful, responsible solutions with
                people and communities, starting in Tamil Nadu and contributing across India.
              </p>
            </article>
            <article>
              <span>OUR VISION</span>
              <h3>Improve everyday life. Make room for talent everywhere.</h3>
              <p>
                We aspire to grow a technical team and collaborator network across the country,
                bringing together talent from different states, regions, and backgrounds to develop
                technology that supports people and improves quality of life. We want people to
                discover, develop, and contribute their abilities across IT—from software,
                engineering, design, data, and AI to research, product, and beyond.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="projects-title" className="store-overview page-shell" id="projects">
        <div className="store-section-heading">
          <div>
            <div className="store-eyebrow"><span /> OUR PROJECT PORTFOLIO</div>
            <h2 id="projects-title">Ideas grounded in real needs.</h2>
          </div>
          <p>Our portfolio connects practical ideas with real needs, each at its own stage of exploration.</p>
        </div>
        <div className="store-feature-grid portfolio-project-grid">
          <article className="store-feature-card">
            <span className="store-feature-number">01</span>
            <span className="portfolio-stage-label">{productStoreProject.status}</span>
            <h3>{productStoreProject.name}</h3>
            <p>Our first project: a regional product discovery concept connecting customers with local vendors across Tamil Nadu.</p>
            <a className="store-secondary-link" href="#why-product-store">Why it’s different <span aria-hidden="true">↓</span></a>
          </article>
          <article className="store-feature-card domainbridge-card" id="domainbridge">
            <span className="store-feature-number">02</span>
            <span className="portfolio-stage-label">{domainBridgeProject.status}</span>
            <h3>{domainBridgeProject.name}</h3>
            <p>
              A prototype in development exploring practical AI workflows shaped around
              domain-specific context, appropriately sourced data, and real operational needs.
              The current demonstrator focuses on purchase-order and supplier follow-up for
              business operations; this is not a live, universal AI platform. We also plan a
              free, general-purpose model for a future free pack; it is not released yet.
            </p>
            <p className="domainbridge-collaboration-note">
              We are open to scoping focused pilot collaborations with teams working through
              similar problems.
            </p>
            <Link className="store-secondary-link domainbridge-preview-link" href="/domainbridge">
              Explore the project preview <span aria-hidden="true">↗</span>
            </Link>
          </article>
        </div>
        <p className="portfolio-future-note">
          <strong>Looking further ahead:</strong> IdeaStore remains a future concept for helping
          community ideas find feedback, collaborators, and a path toward prototypes.{" "}
          <Link href="/ideastore">Explore the concept <span aria-hidden="true">↗</span></Link>
        </p>
      </section>

      <section aria-labelledby="why-us-title" className="why-us-section">
        <div className="page-shell">
          <div className="store-section-heading why-us-heading">
            <div>
              <div className="store-eyebrow"><span /> WHY MAKE LIFE EASY</div>
              <h2 id="why-us-title">Why MakeLifeEasy?</h2>
            </div>
            <p>
              We bring a people-first, India-rooted approach to developing useful technology. These
              principles guide our projects, partnerships, and the products we aspire to build.
            </p>
          </div>
          <div className="why-us-grid">
            <article>
              <span>01 · PROBLEM FIRST</span>
              <h3>Begin with a real-world need.</h3>
              <p>
                We seek to understand the challenge before choosing an approach, then explore
                focused technology intended to make a practical difference.
              </p>
            </article>
            <article>
              <span>02 · PEOPLE IN VIEW</span>
              <h3>Consider everyone affected.</h3>
              <p>
                Customers, local businesses, teams, makers, and communities all have perspectives
                that can shape a more useful solution.
              </p>
            </article>
            <article>
              <span>03 · FIT-FOR-PURPOSE TECHNOLOGY</span>
              <h3>Apply technical intelligence thoughtfully.</h3>
              <p>
                We explore technology in the context of the work, with clear limits and human
                judgement where it matters.
              </p>
            </article>
            <article>
              <span>04 · INDIA-WIDE POSSIBILITY</span>
              <h3>Make room for talent from everywhere.</h3>
              <p>
                We welcome perspectives across regions, languages, backgrounds, disciplines, and
                career stages, and aspire to build with talent from across India.
              </p>
            </article>
          </div>
          <p className="why-us-note">
            These are the principles behind our work, not a claim that every concept is already
            available. See each project for its current stage and what is still being explored.
            <Link href="/how-we-differ"> How we differ <span aria-hidden="true">↗</span></Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="our-team-title" className="home-team-section" id="our-team">
        <div className="page-shell">
          <div className="home-team-heading">
            <div>
              <div className="store-eyebrow"><span /> THE PEOPLE BUILDING MAKELIFEEASY</div>
              <h2 id="our-team-title">A founding team, building with purpose.</h2>
            </div>
            <p>
              We are an early-stage company shaped by entrepreneurial, technical, and business
              leadership—with a wider circle of mentors and collaborators supporting the journey.
            </p>
          </div>
          <div className="home-team-grid">
            <article>
              <span>FOUNDING LEADERSHIP</span>
              <h3>Aravindh Raam Maharajan</h3>
              <strong>Founder, CEO &amp; CTO</strong>
              <p className="home-team-experience">
                Full-Stack Engineer · Generative AI Developer · Frontend Developer
              </p>
              <p>
                With a computer science background, he brings hands-on experience across multiple
                projects in full-stack engineering, generative AI development, and frontend
                development. A technology enthusiast with a deep passion for coding, he loves
                turning ideas into useful digital experiences.
              </p>
            </article>
            <article>
              <span>FOUNDING LEADERSHIP</span>
              <h3>Pavin Sankar</h3>
              <strong>Business Head</strong>
              <p>
                Helps shape MakeLifeEasy’s business direction as the founding team develops its
                early projects.
              </p>
            </article>
          </div>
          <div className="home-team-support">
            <p><strong>Supported by 10+ mentors.</strong> Their guidance is distinct from the company’s employee and founding-team roles.</p>
            <Link className="store-secondary-link" href="/about#about-people-title">
              More about our people <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="wisdom-title" className="wisdom-section">
        <div className="page-shell">
          <div className="wisdom-heading">
            <div>
              <div className="store-eyebrow"><span /> TIMELESS WORDS · THOUGHTFUL WORK</div>
              <h2 id="wisdom-title">Wisdom for the work ahead.</h2>
            </div>
            <p>Two reflections on considered action and the courage to begin again.</p>
          </div>
          <div className="wisdom-grid">
            <article className="wisdom-card">
              <div className="wisdom-card-top">
                <span>திருக்குறள் · 467</span>
                <svg aria-hidden="true" fill="none" viewBox="0 0 88 64">
                  <path d="M9 10h70M9 27h70M9 44h70M9 61h70M12 7v53M31 7v53M50 7v53M69 7v53" />
                  <path d="m15 49 18-12 13 5 27-23M62 19h11v11" />
                </svg>
              </div>
              <blockquote lang="ta">எண்ணித் துணிக கருமம் துணிந்தபின் எண்ணுவம் என்பது இழுக்கு.</blockquote>
              <p><strong>English</strong> Think before you act; to say “we’ll think after beginning” is folly.</p>
              <p lang="ta"><strong>தமிழ்</strong> செயலைத் தொடங்கும் முன் நன்கு சிந்தித்துத் திட்டமிட வேண்டும்; தொடங்கிய பின் யோசிப்போம் என்பது இழுக்கு.</p>
              <span className="wisdom-visual-note">Illustration idea · A considered route drawn over a blueprint grid.</span>
            </article>
            <article className="wisdom-card">
              <div className="wisdom-card-top">
                <span>भगवद्गीता · २.३</span>
                <svg aria-hidden="true" fill="none" viewBox="0 0 88 64">
                  <path d="M8 53h72M16 53a28 28 0 0 1 56 0M44 11v8M15 24l6 6M73 24l-6 6M8 42h9M71 42h9" />
                  <path d="m37 50 7-13 7 13M44 37v-9" />
                </svg>
              </div>
              <blockquote lang="sa">
                क्लैब्यं मा स्म गमः पार्थ नैतत्त्वय्युपपद्यते ।
                क्षुद्रं हृदयदौर्बल्यं त्यक्त्वोत्तिष्ठ परन्तप ॥
              </blockquote>
              <span className="wisdom-source">Bhagavad Gita · Chapter 2, Verse 3</span>
              <p><strong>English</strong> A call to face discouragement with courage and rise to purposeful action.</p>
              <p lang="ta"><strong>தமிழ்</strong> மனத்தளர்ச்சிக்கு இடம் கொடுக்காமல், துணிவுடன் எழுந்து நோக்கமுள்ள செயலில் ஈடுபட வேண்டும்.</p>
              <span className="wisdom-visual-note">Illustration idea · A quiet dawn horizon with a path rising toward the light.</span>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="mentor-network-title" className="store-overview mentor-network-section">
        <div className="store-section-heading">
          <div>
            <div className="store-eyebrow"><span /> MENTORSHIP</div>
            <h2 id="mentor-network-title">Supported by 10+ mentors.</h2>
          </div>
          <p>Founder-led work is supported by a network of 10+ mentors.</p>
        </div>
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

      <section aria-labelledby="product-store-difference-title" className="product-store-difference-section" id="local-store">
        <div className="page-shell" id="why-product-store">
          <div className="store-section-heading product-store-difference-heading">
            <div>
              <div className="store-eyebrow"><span /> WHY PRODUCT STORE TN</div>
              <h2 id="product-store-difference-title">A local-first way to discover.<br /><em>More choice in how sellers deliver.</em></h2>
            </div>
            <p>
              We are not trying to build another endless national catalogue or promise one-size-fits-all
              shipping. Product Store TN is being designed around local shops, small makers, and the
              communities around them.
            </p>
          </div>

          <div className="product-store-difference-grid">
            <article>
              <span>01 · FOR SHOPPERS</span>
              <h3>Find the people behind the products.</h3>
              <p>
                Discover local vendors through their own shop profiles, follow what they make, and
                share the needs and ideas that matter to your community—not just browse a product tile.
              </p>
            </article>
            <article>
              <span>02 · FOR SMALL SELLERS</span>
              <h3>Start with delivery you can manage.</h3>
              <p>
                Our planned Free seller pack lets a seller choose a nearby delivery radius, up to a
                maximum distance we will define before launch. Products would be shown as locally
                deliverable only to shoppers whose delivery location falls within that radius—helping
                small sellers avoid taking on long-distance shipping they cannot support.
              </p>
            </article>
            <article>
              <span>03 · WHEN A SELLER IS READY</span>
              <h3>Grow delivery reach on your terms.</h3>
              <p>
                A planned paid seller option is intended to let vendors offer delivery beyond their
                local radius, including across Tamil Nadu or farther wherever they can fulfil orders.
                Sellers decide where they can serve; broader reach is not a promise of sales.
              </p>
            </article>
          </div>

          <div className="product-store-difference-answer">
            <span>THE SHORT ANSWER</span>
            <p>
              Broad e-commerce platforms are built for large-scale catalogue shopping. Product Store TN
              is being shaped as a complementary, community-led storefront: local discovery first,
              seller-owned identity, delivery reach that can fit a small business, and a place for
              customers’ needs to inform what comes next.
            </p>
          </div>
          <p className="product-store-difference-note">
            Seller packs, delivery-radius controls, distance cap, and paid delivery reach are planned
            concepts—not live features. The distance limit and operating terms still need to be
            validated; marketplace orders and payments are not connected.
          </p>
        </div>
      </section>

      <section aria-labelledby="local-store-title" className="store-overview page-shell">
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
          <p className="store-footer-public-email">
            Public email: <a href="mailto:info@makelifeeasy.co.in">info@makelifeeasy.co.in</a>
          </p>
          <nav aria-label="Footer navigation">
            <a href="#local-store">Product Store TN</a>
            <a href="#community">Community</a>
            <a href="#inventstore">InventStore</a>
            <Link href="/ideastore">IdeaStore</Link>
            <Link href="/how-we-differ">How we differ</Link>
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
