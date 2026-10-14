import type { Metadata } from "next";
import Link from "next/link";
import StoreMotion from "../components/store-motion";

export const metadata: Metadata = {
  title: "About Us — MakeLifeEasy Technologies India Private Limited",
  description:
    "Learn about MakeLifeEasy's mission to build useful products for everyday problems and help local vendors reach more customers.",
};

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
        <nav aria-label="Main navigation" className="store-nav">
          <Link href="/">Product Store TN</Link>
          <Link href="/#inventstore">InventStore</Link>
          <Link href="/ideastore">IdeaStore</Link>
          <Link aria-current="page" href="/about">About Us</Link>
        </nav>
        <Link className="store-header-link" href="/#local-store">
          Explore Product Store TN
          <svg aria-hidden="true" className="store-header-link-arrow" fill="none" viewBox="0 0 16 16">
            <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" />
          </svg>
        </Link>
      </header>

      <section aria-labelledby="founder-story-title" className="founder-story-section">
        <div className="page-shell founder-story-layout">
          <div className="founder-story-copy">
            <div className="store-eyebrow"><span /> THE PERSON AND PURPOSE BEHIND THE PRODUCT</div>
            <h1 id="founder-story-title">Built by listening to everyday life.</h1>
            <p>
              I’m <strong>Aravindh Raam M.</strong>, Founder and CEO of MakeLifeEasy Technologies
              India Private Limited. After studying computer science with an Information
              Technology specialization at SRM Institute of Science and Technology, I worked as a
              Generative AI Developer at KPIT Technologies in Pune, building experience in Python,
              model validation, and full-stack engineering.
            </p>
            <p>
              Moving between places, working in Pune, and meeting people from different
              backgrounds has shaped how I think about products. I enjoy listening to people and
              noticing the practical problems they face—from daily needs to small local businesses
              that have good products but limited ways to reach more customers.
            </p>
            <p>
              Our mission is to build useful products around real, everyday problems—not only
              problems faced by large companies. Product Store TN is our first planned product: a
              regional platform intended to help customers discover local vendors and give those
              vendors a clearer way to present their products.
            </p>
            <div className="founder-product-approach">
              <strong>Why start product-first?</strong>
              <p>
                With a small team and limited early resources, we’re focusing on one product at a
                time, learning from the people it is meant to serve, and improving it in stages.
                IdeaStore and prototype development are possible future chapters. Services may be
                considered later if the team and resources are there; they are not our initial
                focus.
              </p>
            </div>
            <a className="founder-contact-link" href="mailto:info@makelifeeasy.co.in">
              Contact MakeLifeEasy <span aria-hidden="true">↗</span>
            </a>
          </div>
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
