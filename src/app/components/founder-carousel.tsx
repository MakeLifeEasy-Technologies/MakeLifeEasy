"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/founder/founder-ceo-cto-portrait.jpeg",
    alt: "Portrait of MakeLifeEasy founder Aravindh Raam Maharajan.",
    label: "OUR PURPOSE",
    title: "Building technology that makes life easier.",
    description: "We are an early-stage technology company focused on practical ideas and real-world needs.",
    position: "center 42%",
  },
  {
    image: "/images/founder/co-founder-business-head.jpeg",
    alt: "Portrait of MakeLifeEasy Co-Founder and Business Head Pavin Sankar.",
    label: "FOUNDING LEADERSHIP",
    title: "Pavin Sankar · Co-Founder & Business Head.",
    description: "A member of the founding leadership team at MakeLifeEasy Technologies India Private Limited.",
    position: "center 38%",
  },
  {
    image: "/images/founder/founder-journey-outdoors.jpeg",
    alt: "Aravindh Raam outdoors, reflecting on ideas and learning.",
    label: "OUR JOURNEY",
    title: "From curiosity to creation.",
    description: "A lasting interest in technology and problem-solving shaped the beginning of MakeLifeEasy.",
    position: "center 45%",
  },
  {
    image: "/images/founder/team-collaboration-review.jpeg",
    alt: "MakeLifeEasy founder discussing an idea with colleagues.",
    label: "COLLABORATION",
    title: "Better ideas come from working together.",
    description: "We value open discussion, different perspectives, and thoughtful collaboration.",
    position: "center 52%",
  },
  {
    image: "/images/founder/founder-product-development.jpeg",
    alt: "MakeLifeEasy founder collaborating with a colleague on a laptop.",
    label: "BUILDING",
    title: "Turning ideas into practical solutions.",
    description: "We are developing products step by step, with attention to the people they are intended to serve.",
    position: "center 48%",
  },
  {
    image: "/images/founder/team-balance-badminton.jpeg",
    alt: "The founder playing badminton with friends.",
    label: "BALANCE",
    title: "Growth happens beyond the workplace.",
    description: "Shared interests and time away from work help us build perspective, wellbeing, and stronger connections.",
    position: "center 38%",
  },
  {
    image: "/images/founder/founder-continuous-learning.jpeg",
    alt: "Aravindh Raam at the beach.",
    label: "CONTINUOUS LEARNING",
    title: "Stay curious. Keep learning.",
    description: "New experiences help us question assumptions and keep improving how we approach problems.",
    position: "center 42%",
  },
  {
    image: "/images/founder/team-supportive-community.jpeg",
    alt: "A group gathered around a table during a collaborative session.",
    label: "COMMUNITY",
    title: "A supportive community moves ideas forward.",
    description: "We believe meaningful progress comes from listening, sharing knowledge, and supporting one another.",
    position: "center",
    rotate: true,
  },
  {
    image: "/images/founder/founder-vision.jpeg",
    alt: "Aravindh Raam seated on steps, looking ahead.",
    label: "OUR VISION",
    title: "Creating a simpler tomorrow.",
    description: "Our aim is to build useful, human-centred technology that makes everyday experiences easier.",
    position: "center 48%",
  },
];

export default function FounderCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const paused = hovered || focused || userPaused;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const slide = slides[activeIndex];

  return (
    <section
      aria-label="The MakeLifeEasy story"
      aria-roledescription="carousel"
      className="founder-carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
        if (event.key === "ArrowRight") showSlide(activeIndex + 1);
      }}
    >
      <div className="founder-carousel-frame" aria-live="off">
        <div className="founder-carousel-image-panel">
          <Image
            key={slide.image}
            alt={slide.alt}
            className={`founder-carousel-image${slide.rotate ? " founder-carousel-image-rotated" : ""}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 760px) 100vw, 58vw"
            src={slide.image}
            style={{ objectPosition: slide.position }}
          />
        </div>
        <div className="founder-carousel-content-panel">
          <div className="founder-carousel-topline">
            <span>MAKELIFEEASY TECHNOLOGIES</span>
            <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(slides.length).padStart(2, "0")}</span>
          </div>
          <div aria-live="polite" className="founder-carousel-caption" key={`caption-${activeIndex}`}>
            <span className="founder-carousel-label">{slide.label}</span>
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
            {activeIndex === 0 && <span className="founder-carousel-role">ARAVINDH RAAM MAHARAJAN <i>·</i> FOUNDER, CEO &amp; CTO</span>}
          </div>
        </div>
        <button
          aria-label="Show previous story slide"
          className="founder-carousel-arrow founder-carousel-previous"
          onClick={() => showSlide(activeIndex - 1)}
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          aria-label="Show next story slide"
          className="founder-carousel-arrow founder-carousel-next"
          onClick={() => showSlide(activeIndex + 1)}
          type="button"
        >
          <span aria-hidden="true">→</span>
        </button>
        <div aria-label="Choose a story slide" className="founder-carousel-dots">
          {slides.map((item, index) => (
            <button
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`Show slide ${index + 1}: ${item.label.toLowerCase()}`}
              className={index === activeIndex ? "is-active" : ""}
              key={item.label}
              onClick={() => showSlide(index)}
              type="button"
            />
          ))}
        </div>
      </div>
      <div className="founder-carousel-footer">
        <span>OUR STORY, IN MOMENTS</span>
        <span>Use the arrows or select a marker to explore</span>
        <button
          aria-pressed={userPaused}
          className="founder-carousel-toggle"
          onClick={() => setUserPaused((current) => !current)}
          type="button"
        >
          {userPaused ? "Resume slides" : "Pause slides"}
        </button>
      </div>
    </section>
  );
}
