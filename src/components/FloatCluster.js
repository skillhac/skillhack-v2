"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Once the page scrolls, the four actions leave the bar and pin to the right edge as one
// vertical stack, top to bottom: globe (the language pill sits above this stack), Fuel my
// dream, Book Now, home logo. They slide in from the right and slide back out on scroll up.
// This component is the same on a phone and on a laptop: the buttons are real, so their
// width and height can be measured instead of taken from elements the nav hides.
export default function FloatCluster() {
  const [on, setOn] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const measure = () => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const root = document.documentElement;
      root.style.setProperty("--cluster-w", Math.round(r.width) + "px");
      root.style.setProperty("--cluster-h", Math.round(r.height) + "px");
    };
    const tick = () => {
      const s = window.scrollY > 60;
      setOn((p) => (p === s ? p : s));
    };
    tick();
    measure();
    const t = window.setTimeout(measure, 800);
    const soon = () => window.requestAnimationFrame(measure);
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", soon);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", soon);
    };
  }, []);

  return (
    <div ref={ref} className={`float-cluster${on ? " on" : ""}`} aria-hidden={!on}>
      <a
        href="https://buymeacoffee.com/skillhace"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-fund cluster-btn"
        tabIndex={on ? 0 : -1}
      >
        Fuel my dream
      </a>
      <Link href="/speaking" className="btn-fund cluster-btn" tabIndex={on ? 0 : -1}>
        Book Now
      </Link>
      <Link href="/" className="cluster-home" aria-label="Home" tabIndex={on ? 0 : -1}>
        <img src="/images/let-him-fly-logo.webp" alt="Let Him Fly" />
      </Link>
    </div>
  );
}
