"use client";

import { useEffect, useState } from "react";
import { LANGUAGES } from "@/lib/languages";

// Free language chooser. Nothing is sent to Google until the visitor picks a language.
// After a pick, Google's translate script loads and translates the page text in the browser.
const KEY = "sk_lang";
const NO_TRANSLATE = ".ss-count, .social-strip > button, .social-strip-btn, .loader-alt, .fmap-cards b, .fmap-cards span, .fmap-chosen li, .leaflet-container, .skydive-thanks strong, .nav-logo, .fuel-tip, [data-keep]";

function setCookie(value) {
  const base = "googtrans=" + value + "; path=/; max-age=31536000; SameSite=Lax";
  document.cookie = base;
}
function cookieLang() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([A-Za-z-]+)/);
  return m ? m[1] : null;
}
function clearCookies() {
  const host = location.hostname;
  [`googtrans=; path=/; max-age=0`, `googtrans=; path=/; max-age=0; domain=${host}`, `googtrans=; path=/; max-age=0; domain=.${host}`].forEach((c) => (document.cookie = c));
}

// A visitor who lands with ?lang=en must be able to get out of a stored language.
// Clear the cookie and the stored choice, then stand on the clean URL so it cannot loop.
let resetDone = false;
function resetFromQuery() {
  try {
    if (resetDone) return false;
    if (!/[?&]lang=en(&|$)/.test(location.search)) return false;
    resetDone = true;
    clearCookies();
    try {
      localStorage.removeItem(KEY);
      Object.keys(localStorage).forEach((k) => { if (k.indexOf("sk_tr_") === 0) localStorage.removeItem(k); });
    } catch (e) {}
    try { location.replace(location.pathname); } catch (e) { location.href = location.pathname; }
    return true;
  } catch (e) { return false; }
}

function protect() {
  document.querySelectorAll(NO_TRANSLATE).forEach((el) => { if (!el.hasAttribute("translate")) el.setAttribute("translate", "no"); });
}

// Desktop only: sit the pill inside the navbar, at its right end and on the bar's centre line.
// The inset matches the bar's own inner padding (1.2rem + 1px border) plus a little breathing room,
// and the pill never crowds the last nav link on narrow desktop widths.
// The phone layout stays exactly as globals.css defines it.
function alignPill() {
  const bar = document.getElementById("navbar");
  const pill = document.querySelector(".lang-pill");
  if (!bar || !pill) return;
  // On scroll the globe is the top item of the floating cluster on the right edge.
  const cluster = document.querySelector(".float-cluster.on");
  if (cluster) {
    const r = cluster.getBoundingClientRect();
    pill.style.left = "auto";
    pill.style.bottom = "auto";
    pill.style.right = Math.round(window.innerWidth - r.right) + "px";
    pill.style.top = Math.round(r.top - pill.offsetHeight - 10) + "px";
    return;
  }
  pill.style.left = "";
  pill.style.bottom = "";
  if (!window.matchMedia("(min-width: 641px)").matches) {
    pill.style.top = "";
    pill.style.right = "";
    return;
  }
  const linksBar = bar.querySelector(".nav-inner");
  // Centre on whichever row of the toolbar is showing: links bar at rest, action row once scrolled.
  const row = (bar.classList.contains("scrolled") ? bar.querySelector(".nav-inner-2") : linksBar) || bar;
  const r = row.getBoundingClientRect();
  pill.style.top = Math.round(r.top + r.height / 2 - pill.offsetHeight / 2) + "px";
  // Right end of the toolbar: inset by the bar's inner padding (1.2rem + 1px border) plus 4px.
  const barRect = (linksBar || bar).getBoundingClientRect();
  const cs = getComputedStyle(linksBar || bar);
  const inner = Math.round(parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth) + 4);
  const last = bar.querySelector(".nav-links li:last-child");
  const room = last ? barRect.right - last.getBoundingClientRect().right - 8 - pill.offsetWidth : Infinity;
  const inset = Math.min(inner, Math.max(8, room));
  pill.style.right = Math.round(Math.max(0, document.documentElement.clientWidth - barRect.right + inset)) + "px";
}

export default function LangPicker() {
  const [lang, setLang] = useState("en");
  useEffect(() => { resetFromQuery(); }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => { raf = 0; alignPill(); };
    const soon = () => { if (!raf) raf = requestAnimationFrame(tick); };
    soon();
    const t1 = setTimeout(soon, 250);
    const t2 = setTimeout(soon, 1200);
    window.addEventListener("scroll", soon, { passive: true });
    window.addEventListener("resize", soon);
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      const bar = document.getElementById("navbar");
      if (bar) { ro = new ResizeObserver(soon); ro.observe(bar); }
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", soon);
      window.removeEventListener("resize", soon);
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    // The stored choice can be missing while the cookie survives (private windows, cleared
    // storage), and the cookie can be missing while the choice survives. Read both.
    let saved = "en";
    try { saved = localStorage.getItem(KEY) || ""; } catch {}
    if (!saved) saved = cookieLang() || "en";
    if (saved === "en") return;
    setLang(saved);
    setCookie(`/en/${saved}`);
    // Google rewrites text nodes; keep React from crashing when it updates around them.
    const rm = Node.prototype.removeChild;
    Node.prototype.removeChild = function (child) { if (child.parentNode !== this) return child; return rm.apply(this, arguments); };
    const ib = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function (n, ref) { if (ref && ref.parentNode !== this) return n; return ib.apply(this, arguments); };
    // Drive the widget's own select once it exists. The cookie alone is not enough on every
    // browser, and the widget only builds its select after the script has run, so wait for it.
    let tries = 0;
    const applyLang = () => {
      const combo = document.querySelector("select.goog-te-combo");
      if (!combo) { if (tries++ < 40) setTimeout(applyLang, 250); return; }
      if (combo.value !== saved) {
        combo.value = saved;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };
    window.skTranslateInit = () => {
      protect();
      new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
      setTimeout(applyLang, 300);
    };
    const mo = new MutationObserver(() => protect());
    mo.observe(document.body, { childList: true, subtree: true });
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=skTranslateInit";
    s.async = true;
    document.head.appendChild(s);
    // The widget may already be on the page (a reload after a pick), so drive it either way.
    setTimeout(applyLang, 1500);
    setTimeout(applyLang, 4000);
    return () => mo.disconnect();
  }, []);

  const onChange = (e) => {
    const v = e.target.value;
    try { localStorage.setItem(KEY, v); } catch {}
    if (v === "en") clearCookies(); else setCookie(`/en/${v}`);
    window.location.reload();
  };

  return (
    <div className="lang-pill notranslate" translate="no">
      <label className="btn-fund lang-label">
        <svg aria-hidden="true" className="lang-globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>
        <span className="sr-only">Language</span>
        <select value={lang} onChange={onChange} aria-label="Choose language" className="lang-select">
          <option value="en">English</option>
          {LANGUAGES.map(([c, n, en]) => <option key={c} value={c}>{n} ({en})</option>)}
        </select>
      </label>
      <div id="google_translate_element" aria-hidden="true" style={{ position: "fixed", top: 0, left: "-9999px", width: "1px", height: "1px", overflow: "hidden", opacity: 0, pointerEvents: "none" }} />
    </div>
  );
}
