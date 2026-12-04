"use client";

import { useEffect, useRef, useState } from "react";
import SiteNavigation from "./components/site-navigation";
import { domainBridgeProject, productStoreProject } from "./project-status";

const projects = [
  { number: "01", name: productStoreProject.name, description: "Local product discovery across Tamil Nadu.", status: productStoreProject.status, label: "Founder-led · Dream project", link: productStoreProject.url },
  { number: "02", name: domainBridgeProject.name, description: "AI for business workflows.", status: domainBridgeProject.status, label: "Team project", link: domainBridgeProject.url },
  { number: "03", name: "TraceForge Edge AI", description: "Automotive AI device monitoring and benchmark runs.", status: "Planned", label: "Founder-led · Dream project" },
  { number: "04", name: "Resto", description: "AI billing for iOS.", status: "Planned" },
  { number: "05", name: "IdeaStoreTN", description: "A home for ideas.", status: "Planned", link: "/ideastore", linkLabel: "Explore planned concept" },
  { number: "06", name: "CleverFox AI Domain Model", description: "Fluid mechanics and mathematical modelling.", status: "Planned" },
  { number: "07", name: "NeverMind AI Business Office Suite", description: "An AI business office suite.", status: "Planned" },
];
const showcaseProjects = projects.filter((project) => project.status !== "Planned");
const plannedProjects = projects.filter((project) => project.status === "Planned");
const liveProjectCount = projects.filter((project) => project.status === "Live").length;
const inProgressProjectCount = projects.filter((project) => project.status === "In progress").length;
const plannedProjectCount = plannedProjects.length;
const ecosystemPlatforms = [
  { name: "MakeLifeEasy AI", mark: "AI", className: "node-one", href: "https://ai.makelifeeasy.co.in/" },
  { name: "MakeLifeEasy Mail", mark: "M", className: "node-two", href: "https://mail.makelifeeasy.co.in/" },
  { name: "Planform", mark: "P", className: "node-three", href: "https://planform.makelifeeasy.co.in/" },
  { name: "ProductStore TN", mark: "TN", className: "node-four", href: "https://store.makelifeeasy.co.in/" },
  { name: "SalesNote", mark: "S", className: "node-five", href: "https://salesnote.pages.dev/" },
  { name: "Howdy", mark: "H", className: "node-six", href: "https://howdy.makelifeeasy.co.in/" },
] as const;

function ProjectTechArt({ number }: { number: string }) {
  return (
    <div aria-hidden="true" className={`portfolio-tech-art portfolio-tech-art-${number}`}>
      <svg className="portfolio-tech-icon" viewBox="0 0 40 40">
        {number === "01" && <><path d="M7 17h26v17H7zM5 17l3-9h24l3 9"/><path d="M5 17c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0"/><path d="M13 24h7v10h-7zM24 23h5v5h-5z"/></>}
        {number === "02" && <><circle cx="20" cy="8" r="3"/><circle cx="9" cy="28" r="3"/><circle cx="31" cy="28" r="3"/><circle cx="20" cy="20" r="3"/><path d="m18 11-7 14m11-14 7 14M12 28h16m-8-5v-3"/><path d="M26 7h8v7"/></>}
        {number === "03" && <><rect x="11" y="11" width="18" height="18" rx="3"/><path d="M16 16h8v8h-8zM16 4v7m8-7v7m-8 18v7m8-7v7M4 16h7m18 0h7M4 24h7m18 0h7"/></>}
        {number === "04" && <><rect x="11" y="4" width="18" height="32" rx="3"/><path d="M16 9h8m-8 7h8m-8 5h4m-4 9h8"/><path d="m25 23 2 2 4-5"/></>}
        {number === "05" && <><path d="M20 5a11 11 0 0 0-6 20c2 2 3 3 3 5h7c0-2 1-3 3-5a11 11 0 0 0-7-20zM17 34h6m-5-4h4"/><path d="M20 1v2M5 7l2 2m26-2-2 2M3 20h3m28 0h3"/></>}
        {number === "06" && <><path d="M5 12c8-8 22-8 30 0M5 20c8-8 22-8 30 0M5 28c8-8 22-8 30 0"/><path d="m13 8 3 4-4 2m12-6-3 4 4 2m-12 9 3 4-4 2m12-6-3 4 4 2"/><circle cx="20" cy="20" r="2"/></>}
        {number === "07" && <><rect x="5" y="7" width="30" height="27" rx="3"/><path d="M5 14h30M11 11h1m4 0h1m4 0h1"/><rect x="10" y="19" width="8" height="10" rx="1"/><rect x="22" y="19" width="8" height="4" rx="1"/><path d="M22 27h8m-8 3h6"/></>}
      </svg>
      <svg className="portfolio-tech-icon" viewBox="0 0 40 40">
        {number === "01" && <><path d="M20 35s12-11 12-20a12 12 0 1 0-24 0c0 9 12 20 12 20z"/><circle cx="20" cy="15" r="4"/><path d="M6 34h28"/></>}
        {number === "02" && <><rect x="8" y="6" width="24" height="29" rx="3"/><path d="M14 13h12m-12 6h7m-7 8h12"/><path d="m24 23 2 2 5-6"/></>}
        {number === "03" && <><circle cx="12" cy="12" r="4"/><circle cx="28" cy="12" r="4"/><circle cx="20" cy="28" r="4"/><path d="m16 14 3 10m5-10-3 10m-5-12h8"/></>}
        {number === "04" && <><path d="M12 5h16v30H12z"/><path d="M16 12h8m-8 5h8m-8 5h4m-8 5h8m-8 4h8"/><path d="M8 9v25h14"/></>}
        {number === "05" && <><path d="M20 5a11 11 0 0 0-6 20c2 2 3 3 3 5h7c0-2 1-3 3-5a11 11 0 0 0-7-20zM17 34h6m-5-4h4"/><path d="M20 1v2M5 7l2 2m26-2-2 2M3 20h3m28 0h3"/></>}
        {number === "06" && <><path d="M5 12c8-7 22-7 30 0M5 20c8-7 22-7 30 0M5 28c8-7 22-7 30 0"/><path d="m13 8 3 4-4 2m12-6-3 4 4 2m-12 8 3 4-4 2m12-6-3 4 4 2"/><circle cx="20" cy="20" r="3"/></>}
        {number === "07" && <><rect x="6" y="8" width="28" height="25" rx="3"/><path d="M6 15h28m-21-3h1m4 0h1m4 0h1"/><path d="M12 21h5v7h-5zm10 0h7m-7 4h7m-7 3h5"/></>}
      </svg>
      <svg className="portfolio-tech-icon" viewBox="0 0 40 40">
        {number === "01" && <><rect x="5" y="7" width="30" height="25" rx="3"/><path d="M5 14h30M11 11h1m4 0h1m4 0h1M12 20h7m-7 5h4m8-4 3-3 4 4"/><path d="M16 32v4m8-4v4m-11 0h14"/></>}
        {number === "02" && <><path d="M5 20h8m14 0h8M20 5v8m0 14v8"/><circle cx="20" cy="20" r="7"/><circle cx="5" cy="20" r="2"/><circle cx="35" cy="20" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="20" cy="35" r="2"/><path d="m17 20 2 2 4-5"/></>}
        {number === "03" && <><path d="M5 20h8m14 0h8M20 5v8m0 14v8"/><circle cx="20" cy="20" r="7"/><path d="m16 20 3 3 6-7"/><circle cx="5" cy="20" r="2"/><circle cx="35" cy="20" r="2"/></>}
        {number === "04" && <><path d="M8 12h24v19H8zM12 8h16M14 16v11m6-11v11m6-11v11"/><path d="M5 35h30"/></>}
        {number === "05" && <><circle cx="12" cy="12" r="4"/><circle cx="28" cy="12" r="4"/><circle cx="20" cy="28" r="4"/><path d="m16 14 3 10m5-10-3 10m-5-12h8"/></>}
        {number === "06" && <><path d="M5 11c8 0 8 18 16 18s8-18 14-18M5 20c6 0 8 9 16 9s10-9 14-9M5 29c8 0 8-18 16-18s8 18 14 18"/><circle cx="20" cy="20" r="2.5"/></>}
        {number === "07" && <><path d="M7 32V8m0 24h27"/><path d="m11 26 7-7 5 4 9-11"/><path d="M26 12h6v6"/><circle cx="18" cy="19" r="1.5"/><circle cx="23" cy="23" r="1.5"/></>}
      </svg>
    </div>
  );
}

function ProjectArtwork({ number }: { number: string }) {
  return (
    <div className={`portfolio-project-art portfolio-art-${number}`} aria-hidden="true">
      <svg viewBox="0 0 620 300" role="presentation">
        <circle className="art-halo" cx="310" cy="150" r="116" />
        {number === "01" && <g className="art-store"><path d="M220 118h180v116H220z"/><path d="m208 118 18-47h158l18 47z"/><path d="M208 118c0 20 29 20 29 0 0 20 29 20 29 0 0 20 29 20 29 0 0 20 29 20 29 0 0 20 29 20 29 0 0 20 29 20 29 0"/><path d="M247 155h47v79h-47zM321 151h51v39h-51z"/><circle cx="347" cy="170" r="7"/></g>}
        {number === "02" && <g className="art-bridge"><path d="M188 190h244M215 190c0-72 42-113 95-113s95 41 95 113M226 190v-37m42 37v-69m42 69V77m42 113v-69m42 69v-37"/><circle cx="215" cy="190" r="10"/><circle cx="405" cy="190" r="10"/><circle cx="310" cy="77" r="11"/><path d="m226 112 40-27m98 0 40 27"/></g>}
        {number === "03" && <g className="art-traceforge"><rect x="253" y="89" width="114" height="122" rx="13"/><path d="M281 89V73h58v16m-58 122v17h58v-17M310 111v31m0 24v20"/><circle cx="310" cy="154" r="12"/><path d="M278 121h-23v-27h-35m145 27h23V94h35M278 180h-31v30h-27m123-30h31v30h27"/><circle cx="220" cy="94" r="8"/><circle cx="400" cy="94" r="8"/><circle cx="220" cy="210" r="8"/><circle cx="400" cy="210" r="8"/><path d="m304 154 5 5 9-11"/><path d="M277 229h66"/></g>}
        {number === "04" && <g className="art-resto"><path d="M250 56h120l23 27v162H250z"/><path d="M370 56v30h23M279 123h62m-62 28h62m-62 28h30"/><path d="m355 163 8 17 19 3-14 13 4 19-17-10-17 10 4-19-14-13 19-3z"/></g>}
        {number === "05" && <g className="art-idea"><path d="M310 62a69 69 0 0 0-41 124c13 10 17 19 18 33h46c1-14 6-23 19-33a69 69 0 0 0-42-124z"/><path d="M287 230h46m-39 17h32m-23-61-8-42 22 17 20-24-5 49"/><path d="M310 33V17m-85 48-12-12m182 0 12-12M211 132h-17m229 0h-17"/></g>}
        {number === "06" && <g className="art-fluid"><path d="M180 105c45-48 99-48 130 0s82 48 130 0M170 145c55-48 110-48 140 0s85 48 140 0M180 185c45-48 99-48 130 0s82 48 130 0M195 225c40-40 87-40 115 0s74 40 115 0"/><path d="m235 85 20 4-12 17m126-20-20 4 12 17m-153 55 20 4-12 17m159-20-20 4 12 17"/><circle cx="310" cy="145" r="13"/><circle cx="310" cy="145" r="37"/></g>}
        {number === "07" && <g className="art-office"><rect x="200" y="55" width="220" height="190" rx="13"/><path d="M200 94h220M230 73h7m18 0h7m18 0h7"/><rect x="224" y="116" width="74" height="102" rx="6"/><rect x="314" y="116" width="80" height="43" rx="6"/><rect x="314" y="174" width="80" height="44" rx="6"/><path d="M242 193v-29l18-18 18 18v29m-18-47v47m72-56h39m-39 14h26m-26 55h48"/></g>}
        <circle className="art-orbit-dot" cx="465" cy="78" r="8"/><circle className="art-orbit-dot art-orbit-dot-small" cx="172" cy="220" r="5"/>
      </svg>
    </div>
  );
}

function ProjectCard({ project, selected = false }: { project: (typeof projects)[number]; selected?: boolean }) {
  const isCurrent = project.status === "In progress";
  const isLive = project.status === "Live";
  return (
    <article className={`portfolio-project-card ${isCurrent || isLive ? "is-active" : "is-planned"} ${selected ? "is-current-slide" : ""}`}>
      <ProjectArtwork number={project.number} />
      <div className="portfolio-project-copy">
        <span className="portfolio-project-label">{project.label ?? "PLANNED"}</span>
        <div className="portfolio-project-title-row">
          <h3>{project.name}</h3>
          {isCurrent && <span className="portfolio-progress-badge"><i />In progress</span>}
          {isLive && <span className="portfolio-live-badge"><i />Live</span>}
        </div>
        <ProjectTechArt number={project.number} />
        <p>{project.description}</p>
        {"link" in project && project.link && (
          <a
            className="portfolio-project-live-link"
            href={project.link}
            target={project.link.startsWith("http") ? "_blank" : undefined}
            rel={project.link.startsWith("http") ? "noreferrer" : undefined}
          >
            {"linkLabel" in project ? project.linkLabel : project.name === domainBridgeProject.name ? "Open deployed prototype" : "Visit live store"}
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activePlatform, setActivePlatform] = useState<number | null>(null);
  const projectTrackRef = useRef<HTMLDivElement>(null);

  function moveToProject(index: number, userInitiated = false) {
    const track = projectTrackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    if (userInitiated) setCarouselPaused(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trackLeft = track.getBoundingClientRect().left;
    const slideLeft = slide.getBoundingClientRect().left;
    track.scrollTo({
      left: track.scrollLeft + slideLeft - trackLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setActiveProject(index);
  }

  function updateActiveProject() {
    const track = projectTrackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const nearest = slides.reduce((best, slide, index) =>
      Math.abs(slide.getBoundingClientRect().left - track.getBoundingClientRect().left) <
      Math.abs(slides[best].getBoundingClientRect().left - track.getBoundingClientRect().left) ? index : best, 0);
    setActiveProject(nearest);
  }

  useEffect(() => {
    if (carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => moveToProject((activeProject + 1) % showcaseProjects.length), 7200);
    return () => window.clearTimeout(timer);
  }, [activeProject, carouselPaused]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("info@makelifeeasy.co.in");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:info@makelifeeasy.co.in";
    }
  }

  return (
    <main className="store-homepage homepage-page portfolio-home">
      <header className="store-site-header">
        <a aria-label="MakeLifeEasy home" className="store-brand" href="#top">
          <span aria-hidden="true" className="store-brand-mark">m</span>
          <span className="store-brand-copy">
            <span className="store-brand-wordmark">make<span>life</span>easy</span>
            <span className="store-brand-company">Technologies</span>
          </span>
        </a>
        <SiteNavigation items={[
          { href: "#projects", label: "Projects" },
          { href: "#contact", label: "Contact" },
          { href: "/about", label: "About Us" },
        ]} />
        <a className="store-header-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
      </header>

      <section className="portfolio-hero page-shell" id="top">
        <div className="portfolio-hero-copy">
            <div className="store-eyebrow"><span /> MAKELIFEEASY · TECHNOLOGIES</div>
          <h1>Technology that makes work <em>easier.</em></h1>
          <p aria-label="Proudly building from India, #MakeInIndia" className="portfolio-india-slogan">
            <span>PROUDLY BUILDING FROM INDIA</span>
            <strong>#MakeInIndia</strong>
          </p>
            <p>We build practical digital products for commerce, teams and modern businesses.</p>
          <a className="store-primary-button" href="#projects">View projects <span aria-hidden="true">↓</span></a>
          <dl aria-label="Project status overview" className="portfolio-hero-stats">
            <div><dt>Live</dt><dd>{String(liveProjectCount).padStart(2, "0")}</dd></div>
            <div><dt>In progress</dt><dd>{String(inProgressProjectCount).padStart(2, "0")}</dd></div>
            <div><dt>Planned</dt><dd>{String(plannedProjectCount).padStart(2, "0")}</dd></div>
          </dl>
        </div>
        <div
          className="portfolio-orbit"
          role="group"
          aria-label="Explore the MakeLifeEasy ecosystem"
          onPointerLeave={() => setActivePlatform(null)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActivePlatform(null);
          }}
        >
          <div className="portfolio-orbit-topline"><span className="portfolio-orbit-live"><i /> ALL SYSTEMS CONNECTED</span><span>01 — 06</span></div>
          <div className="portfolio-ecosystem-layout">
            <div className="portfolio-ecosystem-company">
              <div className="portfolio-orbit-core">
                <span aria-hidden="true">m</span>
                <div>
                  <strong>MakeLifeEasy</strong>
                  <small>{activePlatform === null ? "PRODUCT COMPANY" : `${ecosystemPlatforms[activePlatform].name} SELECTED`}</small>
                </div>
              </div>
            </div>
            <span aria-hidden="true" className="portfolio-ecosystem-branch" />
            <div className="portfolio-ecosystem-products">
              {ecosystemPlatforms.map((platform, index) => (
                <a
                  aria-label={`Open ${platform.name}`}
                  className={`portfolio-orbit-node ${platform.className}${activePlatform === index ? " is-active" : ""}`}
                  href={platform.href}
                  key={platform.name}
                  onFocus={() => setActivePlatform(index)}
                  onPointerEnter={() => setActivePlatform(index)}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span aria-hidden="true" className="portfolio-orbit-node-mark">{platform.mark}</span>
                  <span className="portfolio-orbit-node-name">{platform.name}</span>
                  <span aria-hidden="true" className="portfolio-orbit-node-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="portfolio-orbit-footer"><span>ONE COMPANY</span><i /><span>CONNECTED PRODUCTS</span></div>
        </div>
      </section>

      <section className="portfolio-projects-section" id="projects" aria-labelledby="portfolio-projects-title">
        <div className="page-shell">
          <div className="portfolio-section-heading">
            <div><div className="store-eyebrow"><span /> LIVE &amp; IN PROGRESS</div><h2 id="portfolio-projects-title">Our projects</h2></div>
          </div>
          <div className="portfolio-carousel-wrap" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={(event) => { if (!window.matchMedia("(pointer: coarse)").matches && !event.currentTarget.contains(document.activeElement)) setCarouselPaused(false); }} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !window.matchMedia("(pointer: coarse)").matches) setCarouselPaused(false); }}>
            <button className="portfolio-carousel-arrow portfolio-carousel-prev" type="button" onClick={() => moveToProject(Math.max(0, activeProject - 1), true)} aria-label="Previous project" disabled={activeProject === 0}>←</button>
            <div className="portfolio-project-track" ref={projectTrackRef} onScroll={updateActiveProject} onTouchStart={() => setCarouselPaused(true)} onWheel={() => setCarouselPaused(true)} role="region" aria-roledescription="carousel" aria-label="Live and in progress projects">
              {showcaseProjects.map((project, index) => <ProjectCard key={project.number} project={project} selected={activeProject === index} />)}
            </div>
            <button className="portfolio-carousel-arrow portfolio-carousel-next" type="button" onClick={() => moveToProject(Math.min(showcaseProjects.length - 1, activeProject + 1), true)} aria-label="Next project" disabled={activeProject === showcaseProjects.length - 1}>→</button>
          </div>
          <div className="portfolio-carousel-controls" aria-label="Choose a project slide" onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !window.matchMedia("(pointer: coarse)").matches) setCarouselPaused(false); }}>
            <div className="portfolio-carousel-dots">{showcaseProjects.map((project, index) => <button key={project.number} className={activeProject === index ? "is-current" : ""} onClick={() => moveToProject(index, true)} type="button" aria-label={`Show project ${project.number}: ${project.name}`} aria-current={activeProject === index ? "true" : undefined} />)}</div>
            <span><strong>{String(activeProject + 1).padStart(2, "0")}</strong> / {String(showcaseProjects.length).padStart(2, "0")}</span>
          </div>
          <div className="portfolio-team-note"><p>Aravindh Raam Maharajan · Founder<br />Pavin Sankar · Co-Founder &amp; Business Head<br />Kavin Dharmalingam · Solution Architect, DomainBridge AI</p></div>
          <div className="portfolio-platforms" aria-labelledby="portfolio-platforms-title">
            <div className="portfolio-platforms-heading">
              <span>THE MAKELIFEEASY ECOSYSTEM</span>
              <h2 id="portfolio-platforms-title">Explore our platforms</h2>
              <p>Open a platform to explore the products and tools we’re building.</p>
            </div>
            <div className="portfolio-platform-links">
              <a href="https://ai.makelifeeasy.co.in/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">AI</span><span className="portfolio-platform-name">MakeLifeEasy AI</span><span className="portfolio-platform-url">ai.makelifeeasy.co.in</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
              <a href="https://mail.makelifeeasy.co.in/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">M</span><span className="portfolio-platform-name">MakeLifeEasy Mail</span><span className="portfolio-platform-url">mail.makelifeeasy.co.in</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
              <a href="https://planform.makelifeeasy.co.in/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">P</span><span className="portfolio-platform-name">Planform</span><span className="portfolio-platform-url">planform.makelifeeasy.co.in</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
              <a href="https://store.makelifeeasy.co.in/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">TN</span><span className="portfolio-platform-name">ProductStore TN</span><span className="portfolio-platform-url">store.makelifeeasy.co.in</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
              <a href="https://salesnote.pages.dev/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">S</span><span className="portfolio-platform-name">SalesNote</span><span className="portfolio-platform-url">salesnote.pages.dev</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
              <a href="https://howdy.makelifeeasy.co.in/" target="_blank" rel="noreferrer"><span className="portfolio-platform-icon" aria-hidden="true">H</span><span className="portfolio-platform-name">Howdy</span><span className="portfolio-platform-url">howdy.makelifeeasy.co.in</span><span className="portfolio-platform-arrow" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-planned-section" aria-labelledby="planned-projects-title">
        <div className="page-shell">
          <div className="portfolio-section-heading">
            <div><div className="store-eyebrow"><span /> PLANNED RELEASES</div><h2 id="planned-projects-title">Release order</h2></div>
          </div>
          <div className="portfolio-planned-grid">
            {plannedProjects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </div>
      </section>

      <section className="portfolio-contact-section" id="contact" aria-labelledby="portfolio-contact-title">
        <div className="page-shell portfolio-contact-inner">
          <div className="store-eyebrow"><span /> CONNECT WITH OUR TEAM</div>
          <h2 id="portfolio-contact-title">Business Enquiries &amp; Hiring</h2>
          <p className="portfolio-contact-intro">For partnerships, business enquiries and career opportunities, contact our team.</p>
          <div className="portfolio-contact-grid">
            <div className="portfolio-contact-details">
              <a className="portfolio-contact-method" href="tel:+919629786034">
                <span className="portfolio-contact-icon" aria-hidden="true">☎</span>
                <span><small>CALL OUR TEAM</small><strong>+91 96297 86034</strong></span>
                <span className="portfolio-contact-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="portfolio-contact-method portfolio-contact-email">
                <span className="portfolio-contact-icon" aria-hidden="true">✉</span>
                <span><small>EMAIL US</small><a href="mailto:info@makelifeeasy.co.in">info@makelifeeasy.co.in</a></span>
                <button type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? "Copied ✓" : "Copy"}</button>
              </div>
              <span aria-live="polite" className="portfolio-copy-feedback">{copied ? "Email address copied to clipboard." : ""}</span>
            </div>
            <aside className="portfolio-instagram-card" aria-label="Connect with MakeLifeEasy">
              <div className="portfolio-instagram-copy"><span className="portfolio-instagram-kicker">STAY IN THE LOOP</span><strong>Follow what<br />we’re building.</strong><span>Meet the team, see what’s new, or start a conversation.</span></div>
              <div className="portfolio-social-links">
                <a className="portfolio-social-link portfolio-social-instagram" href="https://www.instagram.com/makelifeeasy_technologies/" target="_blank" rel="noreferrer"><span><small>FOLLOW US ON</small><strong>Instagram</strong></span><span aria-hidden="true">↗</span></a>
                <a className="portfolio-social-link portfolio-social-whatsapp" href="https://wa.me/919629786034?text=Hello%20MakeLifeEasy%2C%20I%E2%80%99d%20like%20to%20connect." target="_blank" rel="noreferrer"><span><small>MESSAGE US ON</small><strong>WhatsApp</strong></span><span aria-hidden="true">↗</span></a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="store-footer">
        <div className="page-shell store-footer-main">
          <a aria-label="MakeLifeEasy Technologies home" className="store-brand store-footer-brand" href="#top"><span aria-hidden="true" className="store-brand-mark">m</span><span>make<span>life</span>easy</span></a>
          <p>MakeLifeEasy Technologies</p>
          <nav aria-label="Footer navigation"><a href="#projects">Projects</a><a href="#contact">Contact</a><a href="/about">About Us</a></nav>
        </div>
        <div className="page-shell store-footer-bottom"><span>© 2026 MakeLifeEasy Technologies</span></div>
      </footer>
    </main>
  );
}
