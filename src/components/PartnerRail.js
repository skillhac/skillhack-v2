"use client";
import { useEffect, useRef, useState } from "react";
import { BENEFITS, VISIBILITY, EXPECTED, TOTAL } from "@/lib/partnerBenefits";

const keyFor = { "Official endorsements": "Official endorsement", "Prosthetics and engineering partners": "Prosthetic engineering partners", "Foundations and charities": "Foundations and CSR partners", "Medical and research partners": "Medical research partners" };

export default function PartnerRail({ groups }) {
  const [open, setOpen] = useState(null);
  const [totalOpen, setTotalOpen] = useState(false);
  const railRef = useRef(null);
  const st = useRef({ hover: false, touch: false, drag: false, open: false, idleUntil: 0 });
  st.current.open = open !== null || totalOpen;

  // Slow auto-scroll left to right (content moves right). Visitors can drag or scroll by hand either way.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // static, swipeable row
    const half = () => el.scrollWidth / 2;
    el.scrollLeft = half();
    let pos = el.scrollLeft, last = performance.now(), raf;
    const wrap = () => { const h = half(); if (el.scrollLeft <= 0) { el.scrollLeft += h; pos = el.scrollLeft; } else if (el.scrollLeft >= h * 2 - el.clientWidth - 1) { el.scrollLeft -= h; pos = el.scrollLeft; } };
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const s = st.current;
      const busy = s.hover || s.touch || s.drag || s.open || now < s.idleUntil || document.hidden;
      if (busy) pos = el.scrollLeft;
      else if (!reduce) { pos -= 46 * dt; el.scrollLeft = Math.round(pos); wrap(); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onScroll = () => { if (st.current.hover || st.current.touch || st.current.drag) wrap(); };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); el.removeEventListener("scroll", onScroll); };
  }, []);

  const drag = useRef({ x: 0, sl: 0, moved: false, id: null });
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { x: e.clientX, sl: railRef.current.scrollLeft, moved: false, id: e.pointerId };
    st.current.drag = true;
  };
  const onPointerMove = (e) => {
    if (!st.current.drag) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    railRef.current.scrollLeft = drag.current.sl - dx;
  };
  const endDrag = () => { st.current.drag = false; st.current.idleUntil = performance.now() + 1500; };
  const onClickCapture = (e) => { if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; } };
  const sel = open !== null ? groups[open] : null;
  const b = sel ? BENEFITS.find((x) => x[0] === (keyFor[sel[0]] || sel[0])) : null;
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const chip = (g, i, hidden) => (
    <button
      key={(hidden ? "h" : "v") + i}
      type="button"
      className={"partner-chip" + (open === i ? " is-open" : "")}
      onClick={() => setOpen(open === i ? null : i)}
      aria-expanded={open === i}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden ? "true" : undefined}
    >
      <span className="partner-chip-title">{g[0]}</span>
      <span className="partner-chip-desc">{g[1]}</span>
      <span className="partner-chip-logos">{[0, 1, 2].map((k) => <span key={k}>Logo space</span>)}</span>
      <span className="partner-chip-more">{BENEFITS.some((x) => x[0] === (keyFor[g[0]] || g[0])) ? "In return" : "\u00a0"}</span>
    </button>
  );
  return (
    <div className="partner-rail-wrap">
      <div
        ref={railRef}
        className="partner-rail"
        aria-label="Partner types"
        onMouseEnter={() => { st.current.hover = true; }}
        onMouseLeave={() => { st.current.hover = false; }}
        onTouchStart={() => { st.current.touch = true; }}
        onTouchEnd={() => { st.current.touch = false; st.current.idleUntil = performance.now() + 2500; }}
        onTouchCancel={() => { st.current.touch = false; st.current.idleUntil = performance.now() + 2500; }}
        onFocus={() => { st.current.hover = true; }}
        onBlur={() => { st.current.hover = false; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
      >
        <div className="partner-track">
          {groups.map((g, i) => chip(g, i, false))}
          {groups.map((g, i) => chip(g, i, true))}
        </div>
      </div>
      {sel && (
        <div className="partner-panel" role="region" aria-live="polite" aria-label={sel[0] + " in return"}>
          <button type="button" className="partner-panel-close" onClick={() => setOpen(null)} aria-label="Close">Close</button>
          <h3 style={{ margin: '0 0 0.5rem', paddingRight: '4.5rem', fontSize: '1.25rem', color: '#000000' }}>{sel[0]}</h3>
          {b ? (
            <>
              <p style={{ margin: '0 0 0.2rem', fontWeight: 700, color: '#000000' }}>In return</p>
              <p style={{ margin: '0 0 0.6rem', fontWeight: 600, color: '#000000' }}>{cap(b[2].replace(/^In return: /, ''))}</p>
              <p style={{ margin: '0 0 0.6rem' }}>{b[1]}</p>
              <p style={{ margin: '0 0 0.25rem', fontWeight: 700, color: '#000000' }}>Visibility so far</p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{VISIBILITY[b[0]].map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
              <p style={{ margin: '0.6rem 0 0.25rem', fontWeight: 700, color: '#000000' }}>Expected visibility (an estimate, not a promise)</p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{EXPECTED[b[0]].map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
            </>
          ) : (
            <p style={{ margin: 0 }}>{sel[1]}</p>
          )}
        </div>
      )}
      <div className={"partner-total" + (totalOpen ? " is-open" : "")}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setTotalOpen(true); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setTotalOpen(false); }}>
        <button type="button" className="partner-total-btn" aria-expanded={totalOpen} onClick={() => setTotalOpen(!totalOpen)}>
          <span className="partner-chip-title">Total in return</span>
        </button>
        {totalOpen && (
          <div className="partner-total-body">
            <div className="partner-total-tiles">
              {TOTAL.highlights.map(([n, l, src]) => (
                <div key={l} className="partner-total-tile">
                  <div className="partner-total-num">{n}</div>
                  <div className="partner-total-label">{l}</div>
                  <div className="partner-total-src">{src}</div>
                </div>
              ))}
            </div>
            <p style={{ margin: '0.7rem 0 0.5rem', fontSize: '0.85rem' }}>{TOTAL.audience}</p>
            <p style={{ margin: '0 0 0.5rem', fontWeight: 600 }}>{TOTAL.inReturn}</p>
            <p style={{ margin: '0 0 0.25rem', fontWeight: 700 }}>Visibility so far</p>
            <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{TOTAL.visibility.map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
            <p style={{ margin: '0.6rem 0 0.25rem', fontWeight: 700 }}>Expected visibility (an estimate, not a promise)</p>
            <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{TOTAL.expected.map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
