"use client";
import FallingChar from "./FallingChar";
import { useEffect, useRef, useState } from "react";

// YouTube row enabled: owner confirmed the channel.
const SHOW_YOUTUBE = true;
const STORAGE_KEY = "sk-strip-pos";
const DRAG_THRESHOLD = 10;
const EDGE_MARGIN = 6;

export default function SocialStrip() {
  const [open, setOpen] = useState(false);
  const [x, setX] = useState(null); // null = docked at the right edge; set once dragged
  const [up, setUp] = useState(true); // panel opens above the character when true
  const [leftAlign, setLeftAlign] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [stats, setStats] = useState({});
  const stripRef = useRef(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const suppressClick = useRef(false);

  // Counts: stats.json is refreshed at build time for YouTube and by hand for the
  // rest, each with the date it was read; Bluesky is fetched live from its public API.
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

  // A count is only shown while its read date is recent. Bluesky is live and
  // Instagram is the rounded figure Syam keeps himself, so neither is date-checked.
  const READ_KEY = { youtube: "youtube_read", facebook: "facebook_read", fbcommunity: "fbcommunity_read", linkedin: "linkedin_read" };
  const FRESH_MS = 7 * 24 * 60 * 60 * 1000;
  const fresh = (k) => {
    const rk = READ_KEY[k];
    if (!rk) return true;
    const read = Date.parse(stats[rk]);
    if (!isFinite(read)) return false;
    return Date.now() - read <= FRESH_MS;
  };

  const count = (k) => {
    const v = stats[k];
    if (v === undefined || v === null || v === "" || v === 0) return null;
    if (!fresh(k)) return null;
    if (typeof v === "number") {
      return v >= 1e6 ? (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : v >= 1e4 ? Math.round(v / 1e3) + "K" : v >= 1e3 ? (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : String(v);
    }
    return String(v);
  };

  const openRef = useRef(false);
  const lastY = useRef(null);
  const falls = useRef(0);
  const reduce = useRef(false);
  const restY = () => { const h = stripRef.current ? stripRef.current.offsetHeight : 44; return Math.max(4, Math.min(window.innerHeight * 0.9 - h / 2, window.innerHeight - h - 18)); };
  const curY = () => {
    const m = getComputedStyle(stripRef.current).transform;
    const v = m && m !== "none" ? m.match(/matrix.*\((.+)\)/) : null;
    return v ? parseFloat(v[1].split(",")[5]) || 0 : 0;
  };
  const place = (y, transition) => {
    const el = stripRef.current;
    if (!el) return;
    el.style.transition = transition || "none";
    el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
  };
  // The character rests at 90% of the screen. Each viewport of scroll sends it back to the top for a slow fall.
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    place(restY());
    const startFall = () => {
      lastY.current = window.scrollY;
      if (reduce.current) { place(restY()); return; }
      place(-(el.offsetHeight || 44) * 1.4);
      void el.offsetHeight;
      const dur = falls.current === 0 ? 9 : 10 + (falls.current % 3) * 2.5;
      falls.current += 1;
      place(restY(), "transform " + dur + "s cubic-bezier(0.25, 0.6, 0.35, 1)");
    };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (openRef.current || drag.current.active) return;
        if (lastY.current === null || Math.abs(window.scrollY - lastY.current) >= window.innerHeight) startFall();
      });
    };
    const onResize = () => {
      if (!drag.current.active) place(restY());
      setX((v) => (v === null ? v : Math.min(Math.max(v, 6), Math.max(6, window.innerWidth - el.offsetWidth - 6))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
  }, []);

  // Tap vs drag: a press that moves less than DRAG_THRESHOLD px is a tap (opens the panel).
  // A press that moves further is a drag (moves the character, and the click that follows is ignored).
  const onPointerDown = (e) => {
    const el = stripRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const y = curY();
    place(y);
    suppressClick.current = false;
    drag.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, baseX: rect.left, baseY: y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!d.moved) { d.moved = true; setDragging(true); setOpen(false); openRef.current = false; }
    const el = stripRef.current;
    setX(Math.min(Math.max(d.baseX + dx, 6), Math.max(6, window.innerWidth - el.offsetWidth - 6)));
    place(Math.min(Math.max(d.baseY + dy, 4), restY()));
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    const wasTap = d.active && !d.moved;
    d.active = false;
    if (wasTap && e && e.pointerType && e.pointerType !== "mouse") { tapDone.current = Date.now(); toggle(); }
    if (d.moved) {
      d.moved = false;
      setDragging(false);
      suppressClick.current = true; // swallow the click that follows a drag
      setTimeout(() => { suppressClick.current = false; }, 400); // phones may send no click after a drag
      void stripRef.current.offsetHeight;
      // wherever it is dropped, it floats down to the 90% limit and never below it
      place(restY(), reduce.current ? "none" : "transform 6s cubic-bezier(0.25, 0.6, 0.35, 1)");
    }
  };
  const toggle = () => {
    const el = stripRef.current;
    const r = el.getBoundingClientRect();
    setUp(r.top > window.innerHeight - r.bottom);
    setLeftAlign(r.left + r.width / 2 < window.innerWidth / 2);
    setOpen((o) => { openRef.current = !o; return !o; });
  };
  const tapDone = useRef(0);
  const onClick = () => {
    if (Date.now() - tapDone.current < 600) return; // a touch tap was already handled on release
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    const el = stripRef.current;
    const r = el.getBoundingClientRect();
    // open the panel on the side with more room, kept on screen
    setUp(r.top > window.innerHeight - r.bottom);
    setLeftAlign(r.left + r.width / 2 < window.innerWidth / 2);
    setOpen((o) => { openRef.current = !o; return !o; });
  };

  // tapping anywhere outside the character and its panel closes the panel
  useEffect(() => {
    const away = (e) => {
      if (!openRef.current) return;
      if (stripRef.current && stripRef.current.contains(e.target)) return;
      openRef.current = false;
      setOpen(false);
    };
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, []);

  const style = x !== null ? { left: x, right: "auto" } : undefined;

  return (
    <div
      ref={stripRef}
      className={`social-strip${open ? " open" : ""}${dragging ? " dragging" : ""}${x !== null ? " free" : ""}${up ? " drop-up" : ""}${leftAlign ? " align-left" : ""}`}
      style={style}
      aria-label="Social links"
    >
      <button
        type="button"
        className="social-strip-toggle notranslate" translate="no"
        aria-label="Open social links. Drag to move."
        aria-expanded={open}
        title="Social links - drag to move"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={onClick}
        onPointerCancel={() => { drag.current.active = false; drag.current.moved = false; setDragging(false); }}
      >
        <span className="sk-glow" aria-hidden="true" />
        <span className="sk-wind" aria-hidden="true">{Array.from({ length: 14 }, (_, k) => <i key={k} />)}</span>
        <FallingChar uid="sk" className="sk-char" />
      </button>
      <div className="social-strip-icons">
        <span className="social-strip-head">Follow for more</span>
        <a href="https://chat.whatsapp.com/De2JPdXEj9aJ28CmUFjcyV" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp group invite" title="WhatsApp">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          <span className="ss-label">Message</span>
        </a>
        {SHOW_YOUTUBE && (
        <a href="https://www.youtube.com/@skillhac?sub_confirmation=1" target="_blank" rel="noopener" aria-label="YouTube - Subscribe" title="YouTube">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          <span className="ss-label">Subscribe</span>
          {count("youtube") && <span className="ss-count" translate="no">{count("youtube")}</span>}
        </a>
        )}
        <a href="https://bsky.app/profile/skillhac.bsky.social" target="_blank" rel="noopener" aria-label="Bluesky - Follow" title="Bluesky">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#0285FF" d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/></svg>
          <span className="ss-label">Follow</span>
          {count("bluesky") && <span className="ss-count" translate="no">{count("bluesky")}</span>}
        </a>
        <a href="https://x.com/skillhac" target="_blank" rel="noopener" aria-label="X - Follow" title="X">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#FFFFFF" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
          <span className="ss-label">Follow</span>
          {count("x") && <span className="ss-count" translate="no">{count("x")}</span>}
        </a>
        <a href="https://www.instagram.com/skillhac/" target="_blank" rel="noopener" aria-label="Instagram - Follow" title="Instagram">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true"><defs><radialGradient id="ig-g" cx="0.3" cy="1.05" r="1.2"><stop offset="0" stopColor="#FFD600"/><stop offset="0.25" stopColor="#FF7A00"/><stop offset="0.5" stopColor="#FF0069"/><stop offset="0.8" stopColor="#D300C5"/><stop offset="1" stopColor="#7638FA"/></radialGradient></defs><path fill="url(#ig-g)" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>
          <span className="ss-label">Follow</span>
          {count("instagram") && <span className="ss-count" translate="no">{count("instagram")}</span>}
        </a>
        <a href="https://www.facebook.com/syam.kumarss.777" target="_blank" rel="noopener noreferrer" aria-label="Facebook - Follow" title="Facebook">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span className="ss-label">Follow</span>
          {count("facebook") && <span className="ss-count" translate="no">{count("facebook")}</span>}
        </a>
        <a href="https://www.facebook.com/people/Skillhac/61559655601726/" target="_blank" rel="noopener noreferrer" aria-label="Facebook community - Join" title="Facebook community">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span className="ss-label">Community</span>
          {count("fbcommunity") && <span className="ss-count" translate="no">{count("fbcommunity")}</span>}
        </a>
        <a href="https://www.linkedin.com/in/syam-kumar-s-s-016279266/" target="_blank" rel="noopener" aria-label="LinkedIn - Connect" title="LinkedIn">
          <svg viewBox="0 0 24 24" className="ss-icon" aria-hidden="true" ><path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          <span className="ss-label">Connect</span>
          {count("linkedin") && <span className="ss-count" translate="no">{count("linkedin")}</span>}
        </a>
      </div>
    </div>
  );
}
