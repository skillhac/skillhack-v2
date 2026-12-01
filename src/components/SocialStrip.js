"use client";
import { useEffect, useRef, useState } from "react";

// Hidden until the owner confirms the YouTube channel is his.
const SHOW_YOUTUBE = false;
const STORAGE_KEY = "sk-strip-pos";
const DRAG_THRESHOLD = 6;
const EDGE_MARGIN = 6;

function clampPos(x, y, el) {
  const w = el ? el.offsetWidth : 44;
  const h = el ? el.offsetHeight : 44;
  return {
    x: Math.min(Math.max(x, EDGE_MARGIN), Math.max(EDGE_MARGIN, window.innerWidth - w - EDGE_MARGIN)),
    y: Math.min(Math.max(y, EDGE_MARGIN), Math.max(EDGE_MARGIN, window.innerHeight - h - EDGE_MARGIN)),
  };
}

export default function SocialStrip() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null); // null = default CSS docked position
  const [dragging, setDragging] = useState(false);
  const [stats, setStats] = useState({});
  const stripRef = useRef(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const suppressClick = useRef(false);

  // Counts: stats.json is refreshed periodically; Bluesky is fetched live from its public API.
  useEffect(() => {
    let alive = true;
    fetch("/stats.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (alive && d) setStats((p) => ({ ...d, ...p })); })
      .catch(() => {});
    fetch("https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=skillhac.bsky.social")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (alive && d && typeof d.followersCount === "number") setStats((p) => ({ ...p, bluesky: d.followersCount })); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const count = (k) => {
    const v = stats[k];
    if (v === undefined || v === null || v === 0 || v === "0" || v === "") return null;
    if (typeof v === "number") {
      return v >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : v >= 1e4 ? Math.round(v / 1e3) + "K" : v >= 1e3 ? (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(v);
    }
    return String(v);
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved.x === "number" && typeof saved.y === "number") {
        setPos(clampPos(saved.x, saved.y, stripRef.current));
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!pos) return;
    const onResize = () => setPos((p) => (p ? clampPos(p.x, p.y, stripRef.current) : p));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos]);

  const onPointerDown = (e) => {
    const el = stripRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rect.left,
      baseY: rect.top,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
    }
    setPos(clampPos(d.baseX + dx, d.baseY + dy, stripRef.current));
  };

  const onPointerUp = (e) => {
    const d = drag.current;
    d.active = false;
    if (d.moved) {
      d.moved = false;
      setDragging(false);
      suppressClick.current = true; // swallow the click that follows a drag
      setPos((p) => {
        if (p) {
          try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch {}
        }
        return p;
      });
    }
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setOpen((o) => !o);
  };

  const style = pos
    ? { left: pos.x, top: pos.y, right: "auto", transform: "none" }
    : undefined;
  const dropUp = pos && typeof window !== "undefined" && pos.y > window.innerHeight - 430;

  return (
    <div
      ref={stripRef}
      className={`social-strip${open ? " open" : ""}${dragging ? " dragging" : ""}${pos ? " free" : ""}${!pos || dropUp ? " drop-up" : ""}${pos && pos.x < 200 ? " align-left" : ""}`}
      style={style}
      aria-label="Social links"
    >
      <button
        type="button"
        className="social-strip-toggle"
        aria-label="Open social links. Drag to move."
        aria-expanded={open}
        title="Social links - drag to move"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={onClick}
        onPointerCancel={() => { drag.current.active = false; setDragging(false); }}
      >
        SK
      </button>
      <div className="social-strip-icons">
        <span className="social-strip-head">Follow for more</span>
        <a href="https://wa.me/917907424988" target="_blank" rel="noopener" aria-label="WhatsApp - Connect" title="WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41z"/></svg>
          <span className="ss-label">Connect</span>
        </a>
        {SHOW_YOUTUBE && (
        <a href="https://www.youtube.com/@skillhac?sub_confirmation=1" target="_blank" rel="noopener" aria-label="YouTube - Subscribe" title="YouTube">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.27 3.6-6.27 3.6z"/></svg>
          <span className="ss-label">Subscribe</span>
          {count("youtube") && <span className="ss-count">{count("youtube")}</span>}
        </a>
        )}
        <a href="https://bsky.app/profile/skillhac.bsky.social" target="_blank" rel="noopener" aria-label="Bluesky - Follow" title="Bluesky">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.272.04-.408.058-4.03.58-7.547 2.203-7.547 7.797 0 5.645 3.941 6.084 6.665-.053 1.084-2.432 1.901-5.432 1.268-4.557-.633.875 2.244 6.737 1.268 4.557 2.724 6.137 6.665 5.698 6.665.053 0-5.594-3.517-7.217-7.547-7.797-.136-.018-.27-.036-.408-.058.14.017.279.036.415.056 2.67.296 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/></svg>
          <span className="ss-label">Follow</span>
          {count("bluesky") && <span className="ss-count">{count("bluesky")}</span>}
        </a>
        <a href="https://x.com/skillhac" target="_blank" rel="noopener" aria-label="X - Follow" title="X">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
          <span className="ss-label">Follow</span>
          {count("x") && <span className="ss-count">{count("x")}</span>}
        </a>
        <a href="https://www.instagram.com/skillhac/" target="_blank" rel="noopener" aria-label="Instagram - Follow" title="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          <span className="ss-label">Follow</span>
          {count("instagram") && <span className="ss-count">{count("instagram")}</span>}
        </a>
        <a href="https://www.linkedin.com/in/syam-kumar-s-s-016279266/" target="_blank" rel="noopener" aria-label="LinkedIn - Connect" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
          <span className="ss-label">Connect</span>
        </a>
      </div>
    </div>
  );
}
