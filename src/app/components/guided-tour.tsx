"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const tourSteps = [
  { label: "Your city", eyebrow: "START CLOSE TO HOME", title: "Choose the city that feels like yours." },
  { label: "Explore", eyebrow: "SHOP YOUR WAY", title: "Find local shops. Explore further when you like." },
  { label: "Vendors", eyebrow: "A LOCAL SHOP DESERVES TO BE DISCOVERED", title: "Show your shop. Learn what shoppers are looking for." },
  { label: "Customers", eyebrow: "EVERYONE HAS A PLACE", title: "Browse freely. Follow what interests you." },
  { label: "InventStore", eyebrow: "MORE THAN A STORE · A PLACE FOR YOUR VOICE", title: "Wish it existed? Say so. Help local shops listen." },
  { label: "IdeaStore", eyebrow: "THE NEXT CHAPTER · IN DEVELOPMENT", title: "A path from community ideas to prototypes." },
] as const;

function TourStepContent({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div aria-label="Illustrative city selection preview" className="tour-preview tour-city-preview">
        <span className="tour-preview-label">PICK A CITY IN TAMIL NADU</span>
        <div className="tour-city-options">
          <span>Chennai</span><span className="selected">Coimbatore <b aria-hidden="true">✓</b></span><span>Madurai</span>
        </div>
        <p>Start with vendors and products near you. Your city can be changed at any time.</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div aria-label="Illustrative browsing options" className="tour-preview">
        <div className="tour-browse-tabs"><span className="selected">Home · Vendors you follow</span><span>Explore · Across Tamil Nadu</span></div>
        <div className="tour-browse-result"><span className="tour-result-avatar">V</span><span><strong>Local vendor profile</strong><small>Products shared by a nearby shop</small></span><span className="tour-result-arrow" aria-hidden="true">↗</span></div>
        <p>Customers and vendors can both browse. Home puts followed vendors first; Explore opens the wider marketplace.</p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div aria-label="Illustrative vendor profile" className="tour-preview tour-profile-preview">
        <span className="tour-result-avatar large">V</span>
        <div><span className="tour-preview-label">VENDOR PROFILE · CONCEPT</span><strong>Put your shop and products in view</strong><small>Build local visibility · understand community response</small></div>
        <span aria-label="Illustrative green verification tick" className="tour-green-tick">✓</span>
        <p>Planned Seller Score: likes across a vendor’s products, helping show what shoppers respond to. Product suggestions could also reveal what local people are looking for. Profiles, scores, and verification are concepts—not live tools.</p>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div aria-label="Illustrative customer profile" className="tour-preview tour-customer-preview">
        <div><span className="tour-preview-label">CUSTOMER PROFILE · CONCEPT</span><strong>Your follows and shared ideas, together.</strong></div>
        <div className="tour-score"><strong>InventScore</strong><span>Planned score for ideas, likes, and reposts—not spending.</span></div>
        <p>Follow local shops, keep up with their products, and share a need or product idea of your own. InventScore is intended to reflect community contributions, not purchasing power. The scoring formula is not finalized.</p>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div aria-label="Illustrative InventStore post" className="tour-preview tour-idea-preview">
        <span className="tour-preview-label">INVENTSTORE · A PLANNED COMMUNITY FEATURE</span>
        <strong>“I wish this everyday product worked a little better.”</strong>
        <div className="tour-idea-actions"><span>♡ Like</span><span>↻ Repost</span><span>Share a suggestion</span></div>
        <div className="tour-idea-benefits">
          <div><strong>For you</strong><span>Turn a need or idea into a community conversation.</span></div>
          <div><strong>For local vendors</strong><span>Discover what shoppers are asking for and where new ideas may be welcome.</span></div>
        </div>
        <p>InventStore could help useful suggestions get noticed. It is a planned concept—not a live posting or feedback service.</p>
      </div>
    );
  }

  return (
    <div aria-label="Illustrative IdeaStore concept" className="tour-preview tour-next-preview">
      <span className="tour-preview-label">IDEASTORE · IN DEVELOPMENT</span>
      <div className="tour-prototype-path"><span>Community idea</span><i aria-hidden="true">→</i><span>Prototype</span><i aria-hidden="true">→</i><span>Voluntary sponsor interest</span></div>
      <p>Creators may be able to share concept work or prototypes and connect with potential sponsors. Sponsorship is voluntary, separate from membership, and never guaranteed.</p>
      <Link className="tour-idea-link" href="/ideastore">See the IdeaStore concept <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

export default function GuidedTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const openTour = (step = 0) => {
    setActiveStep(step);
    setIsOpen(true);
  };

  const closeTour = () => setIsOpen(false);
  const step = tourSteps[activeStep];
  const isLastStep = activeStep === tourSteps.length - 1;

  return (
    <>
      <button className="store-primary-button store-guide-button" onClick={() => openTour()} type="button">
        <span aria-hidden="true" className="store-guide-arrow">↓</span>
        <span>Take the guided tour</span>
      </button>

      <aside aria-label="InventStore community feature preview" className="hero-inventstore-invite">
        <span aria-hidden="true" className="hero-inventstore-symbol">✳</span>
        <div className="hero-inventstore-copy">
          <span>MORE THAN SHOPPING · INVENTSTORE</span>
          <strong>Your needs could inspire what comes next.</strong>
          <p>Shoppers share what they need. Vendors discover what local people are looking for.</p>
        </div>
        <div className="hero-inventstore-actions">
          <button aria-label="See how InventStore could help customers and vendors" className="hero-inventstore-open" onClick={() => openTour(4)} type="button">See how it helps <span aria-hidden="true">↗</span></button>
          <span className="hero-inventstore-status">PLANNED</span>
        </div>
      </aside>

      <button aria-label="Open the Product Store TN guided tour" className="tour-floating-launcher" onClick={() => openTour()} type="button">
        <span aria-hidden="true" className="tour-launcher-icon">✳</span>
        <span>Take a quick tour</span>
        <svg aria-hidden="true" className="tour-launcher-arrow" fill="none" focusable="false" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" />
        </svg>
      </button>

      <dialog
        aria-labelledby="guided-tour-title"
        className="guided-tour-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeTour();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeTour();
        }}
        onClose={() => setIsOpen(false)}
        ref={dialogRef}
      >
        <div className="guided-tour-shell">
          <header className="guided-tour-header">
            <div className="guided-tour-brand"><span aria-hidden="true">m</span><div><strong>Product Store TN</strong><small>A quick guided tour</small></div></div>
            <button aria-label="Close guided tour" className="guided-tour-close" onClick={closeTour} ref={closeButtonRef} type="button">×</button>
          </header>

          <div aria-label={`Step ${activeStep + 1} of ${tourSteps.length}`} className="guided-tour-progress">
            <div className="guided-tour-progress-track"><span style={{ width: `${((activeStep + 1) / tourSteps.length) * 100}%` }} /></div>
            <span>{String(activeStep + 1).padStart(2, "0")} <i>/</i> {String(tourSteps.length).padStart(2, "0")}</span>
          </div>

          <div className="guided-tour-content" key={activeStep}>
            <div className="guided-tour-copy">
              <span className="guided-tour-eyebrow"><i aria-hidden="true" />{step.eyebrow}</span>
              <h2 id="guided-tour-title">{step.title}</h2>
              <TourStepContent step={activeStep} />
            </div>
          </div>

          <footer className="guided-tour-footer">
            <div aria-label="Tour steps" className="guided-tour-step-dots">
              {tourSteps.map((tourStep, index) => (
                <button
                  aria-current={activeStep === index ? "step" : undefined}
                  aria-label={`Go to step ${index + 1}: ${tourStep.label}`}
                  className={activeStep === index ? "active" : ""}
                  key={tourStep.label}
                  onClick={() => setActiveStep(index)}
                  type="button"
                />
              ))}
            </div>
            <div className="guided-tour-controls">
              <button className="guided-tour-skip" onClick={closeTour} type="button">Close tour</button>
              <button
                aria-label={activeStep === 0 ? "Begin the tour" : `Go back to ${tourSteps[activeStep - 1].label}`}
                className="guided-tour-back"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
                type="button"
              >
                {activeStep === 0 ? "Back" : "← Back"}
              </button>
              <button
                className="guided-tour-next"
                onClick={() => isLastStep ? closeTour() : setActiveStep((current) => current + 1)}
                type="button"
              >
                {isLastStep ? "Finish tour" : "Next"} <span aria-hidden="true">{isLastStep ? "✓" : "→"}</span>
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
