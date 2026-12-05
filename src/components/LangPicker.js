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
function clearCookies() {
  const host = location.hostname;
  [`googtrans=; path=/; max-age=0`, `googtrans=; path=/; max-age=0; domain=${host}`, `googtrans=; path=/; max-age=0; domain=.${host}`].forEach((c) => (document.cookie = c));
}

function protect() {
  document.querySelectorAll(NO_TRANSLATE).forEach((el) => { if (!el.hasAttribute("translate")) el.setAttribute("translate", "no"); });
}

export default function LangPicker() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    let saved = "en";
    try { saved = localStorage.getItem(KEY) || "en"; } catch {}
    if (saved === "en") return;
    setLang(saved);
    setCookie(`/en/${saved}`);
    // Google rewrites text nodes; keep React from crashing when it updates around them.
    const rm = Node.prototype.removeChild;
    Node.prototype.removeChild = function (child) { if (child.parentNode !== this) return child; return rm.apply(this, arguments); };
    const ib = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function (n, ref) { if (ref && ref.parentNode !== this) return n; return ib.apply(this, arguments); };
    window.skTranslateInit = () => {
      protect();
      new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
    const mo = new MutationObserver(() => protect());
    mo.observe(document.body, { childList: true, subtree: true });
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=skTranslateInit";
    s.async = true;
    document.head.appendChild(s);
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
      <div id="google_translate_element" style={{ display: "none" }} />
    </div>
  );
}
