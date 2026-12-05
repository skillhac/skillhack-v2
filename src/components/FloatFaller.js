"use client";
import { useEffect, useRef, useState } from "react";
import FallingChar from "./FallingChar";

// Decorative skydiver. Scrolling starts a slow fall from the top of the screen to a hover point a little below
// the middle, where it floats. After about half a screen of further scrolling it restarts from the top.
// CSS transform transition only (no layout work), passive scroll listener, pointer-events none.
export default function FloatFaller() {
  const ref = useRef(null);
  const dragRef = useRef(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [grab, setGrab] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastY = null; // scroll position when the current fall started
    let falls = 0;
    const hoverY = () => window.innerHeight * 0.58 - (el.offsetHeight || 70) / 2;
    const start = () => {
      lastY = window.scrollY;
      const size = el.offsetHeight || 70;
      if (reduce) {
        el.style.transition = "none";
        el.style.transform = "translate3d(0," + hoverY().toFixed(1) + "px,0)";
        el.style.opacity = "1";
        return;
      }
      el.style.transition = "none";
      el.style.opacity = "0";
      el.style.transform = "translate3d(0," + (-size * 1.4).toFixed(1) + "px,0)";
      void el.offsetHeight; // commit the start position
      const dur = falls === 0 ? 9 : 10 + (falls % 3) * 2.5; // 9 s first, then 10 to 15 s
      falls += 1;
      el.style.opacity = "1";
      el.style.transition = "transform " + dur + "s cubic-bezier(0.25, 0.6, 0.35, 1), opacity 0.4s ease";
      el.style.transform = "translate3d(0," + hoverY().toFixed(1) + "px,0)";
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (lastY === null || Math.abs(window.scrollY - lastY) >= window.innerHeight) start();
      });
    };
    const onResize = () => { if (lastY !== null && (reduce || true)) { el.style.transition = "none"; el.style.transform = "translate3d(0," + hoverY().toFixed(1) + "px,0)"; } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const curY = () => {
    const m = getComputedStyle(ref.current).transform;
    if (!m || m === "none") return 0;
    const v = m.match(/matrix.*\((.+)\)/);
    return v ? parseFloat(v[1].split(",")[5]) || 0 : 0;
  };
  const limitTop = () => window.innerHeight * 0.9 - (ref.current.offsetHeight || 70) / 2;
  const down = (e) => {
    const el = ref.current;
    const y = curY();
    el.style.transition = "none";
    el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
    dragRef.current = { sx: e.clientX, sy: e.clientY, bx: off.x, by: y };
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrab(true);
  };
  const move = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const el = ref.current;
    const maxX = window.innerWidth / 2 - el.offsetWidth / 2 - 4;
    const ny = Math.max(4, Math.min(limitTop(), d.by + e.clientY - d.sy));
    el.style.transform = "translate3d(0," + ny.toFixed(1) + "px,0)";
    setOff({ x: Math.max(-maxX, Math.min(maxX, d.bx + e.clientX - d.sx)), y: 0 });
  };
  const up = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setGrab(false);
    const el = ref.current;
    void el.offsetHeight;
    // wherever it is dropped, it floats down to the resting limit (about 90% of the screen) and never below it
    el.style.transition = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 6s cubic-bezier(0.25, 0.6, 0.35, 1)";
    el.style.transform = "translate3d(0," + limitTop().toFixed(1) + "px,0)";
  };
  return (
    <div ref={ref} className="float-faller notranslate" translate="no" aria-hidden="true">
      <div
        className={`float-faller-drag${grab ? " grabbing" : ""}`}
        style={{ transform: "translate(" + off.x + "px," + off.y + "px)" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <FallingChar uid="ff" className="float-faller-char" />
      </div>
    </div>
  );
}
