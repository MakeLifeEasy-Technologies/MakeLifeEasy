"use client";

import { useEffect, useRef } from "react";

export default function SiteScrollProgress() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - root.clientHeight;
      const progress = maxScroll > 0 ? root.scrollTop / maxScroll : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(
          1,
          Math.max(0, progress),
        )})`;
      }
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateProgress);
    resizeObserver?.observe(document.documentElement);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);
    updateProgress();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("load", updateProgress);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-scroll-progress">
      <span ref={progressRef} />
    </div>
  );
}
