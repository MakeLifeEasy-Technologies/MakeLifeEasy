"use client";

import { useEffect } from "react";

const revealSelector = [
  ".regional-growth-section",
  ".store-overview",
  ".store-pages-section",
  ".community-section",
  ".dashboard-showcase-shell",
  ".inventstore-section",
  ".leaderboard-section",
  ".next-products-section",
  ".idea-store-teaser",
  ".founder-story-section",
  ".idea-discovery-section",
  ".idea-journey-section",
  ".idea-prototype-section",
  ".idea-route-cta",
  ".store-feature-card",
  ".community-card",
  ".inventstore-benefits article",
  ".idea-discovery-card",
  ".idea-journey-steps article",
  ".concept-card",
  ".portfolio-orbit",
  ".portfolio-projects-section",
  ".portfolio-planned-section",
  ".portfolio-contact-section",
].join(",");

const staggerSelector = [
  ".store-feature-card",
  ".community-card",
  ".inventstore-benefits article",
  ".idea-discovery-card",
  ".idea-journey-steps article",
  ".concept-card",
].join(",");

export default function StoreMotion() {
  useEffect(() => {
    const root = document.querySelector(".store-homepage");
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const targets = root.querySelectorAll<HTMLElement>(revealSelector);
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("store-motion-visible");
          currentObserver.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -36px 0px" },
    );

    for (const target of targets) {
      if (target.matches(staggerSelector) && target.parentElement) {
        const siblings = Array.from(target.parentElement.children).filter((sibling) =>
          sibling.matches(staggerSelector),
        );
        const siblingIndex = siblings.indexOf(target);
        target.style.setProperty(
          "--store-motion-delay",
          `${Math.min(siblingIndex, 3) * 85}ms`,
        );
      }
      target.classList.add("store-motion-reveal");
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
