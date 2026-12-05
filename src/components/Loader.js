"use client";

import { slowLink } from "@/lib/videoTier";
import { useEffect, useState } from "react";

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isDone, setIsDone] = useState(false);
  const [chute, setChute] = useState("");
  const [feet, setFeet] = useState(14000);

  useEffect(() => {
    // Check if loader has already been shown in this session
    const hasSeenLoader = sessionStorage.getItem("hasSeenLoader");
    if (hasSeenLoader) {
      setIsVisible(false);
      return;
    }

    window.__hyd = true;
    document.body.style.overflow = "hidden";

    // Wait for the whole page to load and for the hero videos (home page) to be
    // ready to play through. Long fallback so a blocked or failed video can never
    // trap a visitor on this screen.
    // The 30 s cap counts from the start of the visit (navigation), not from when this code runs.
    const FALLBACK_MS = Math.max(2500, 29000 - Math.round(performance.now()));
    const MIN_MS = 1000;
    const startedAt = Date.now();
    let finished = false;
    let unmountTimeout;

    const finish = () => {
      if (finished) return;
      finished = true;
      setChute("reach");
      pullTimeout = setTimeout(() => setChute("pull"), 250);
      openTimeout = setTimeout(() => setChute("open"), 550);
      chuteTimeout = setTimeout(reveal, 1150);
    };
    let chuteTimeout;
    let openTimeout;
    let pullTimeout;
    const reveal = () => {
      setIsDone(true);
      document.body.style.overflow = "";
      sessionStorage.setItem("hasSeenLoader", "true");
      unmountTimeout = setTimeout(() => setIsVisible(false), 1000);
    };

    // Other pages are fetched in the background so they open fast later.
    const PAGES = ["/", "/journey/", "/learn/", "/gallery/", "/skydive/", "/news/", "/speaking/", "/about/"];
    let pagesSettled = 0;
    // On slow links skip the background page fetches so the videos and page code get all the bandwidth.
    if (slowLink()) { pagesSettled = PAGES.length; }
    else PAGES.forEach((u) => fetch(u).catch(() => {}).finally(() => { pagesSettled += 1; }));

    const vidState = () => {
      const vids = document.querySelectorAll("video.hero-video, video.featured-video-player");
      if (!vids.length || !navigator.onLine) return { p: 1, ok: true };
      let sum = 0;
      let ok = true;
      vids.forEach((v) => {
        if (v.error || !v.getAttribute("src")) { sum += 1; return; }
        if (v.readyState >= 4) { sum += 1; return; }
        ok = false;
        const d = v.duration;
        let e = 0;
        try { e = v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0; } catch {}
        sum += d && isFinite(d) ? Math.min(0.98, e / d) : 0;
      });
      return { p: sum / vids.length, ok };
    };

    // Real progress 0..1: page load, other pages fetched, hero videos buffered.
    const progress = () => {
      const v = vidState();
      const load = document.readyState === "complete" ? 1 : document.readyState === "interactive" ? 0.5 : 0.1;
      const pg = pagesSettled / PAGES.length;
      return { p: 0.15 * load + 0.25 * pg + 0.6 * v.p, ok: (load === 1 || (slowLink() && load >= 0.5)) && pagesSettled === PAGES.length && v.ok };
    };

    // Altitude: 14,000 ft at the start, 4,500 ft only when everything is loaded.
    let shown = 0;
    const poll = setInterval(() => {
      if (finished) return;
      const waited = Date.now() - startedAt;
      const pr = progress();
      const forced = waited >= FALLBACK_MS;
      const allDone = forced || (waited >= MIN_MS && pr.ok);
      const target = allDone ? 1 : Math.min(pr.p, 0.97);
      if (allDone) shown = Math.min(1, shown + 0.1);
      else if (target > shown) shown = Math.min(target, shown + 0.02);
      setFeet(Math.round((14000 - shown * 9500) / 10) * 10);
      if (shown >= 1) { clearInterval(poll); finish(); }
    }, 100);

    return () => {
      clearInterval(poll);
      clearTimeout(unmountTimeout);
      clearTimeout(chuteTimeout);
      clearTimeout(openTimeout);
      clearTimeout(pullTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      id="loader" translate="no" 
      className={`loader-overlay${isDone ? " done" : ""}`} 
      role="status" 
      aria-label="Loading"
    >
      <div className="loader-streaks" aria-hidden="true">
        <span className="streak s1"></span>
        <span className="streak s2"></span>
        <span className="streak s3"></span>
        <span className="streak s4"></span>
        <span className="streak s5"></span>
        <span className="streak s6"></span>
      </div>
      <div className="loader-character" id="loaderChar">
        <img className="loader-video" src={chute === "reach" || chute === "pull" ? "/images/loading-reach.webp" : "/images/loading-char.webp"} alt="" width="200" height="200" aria-hidden="true" />
        <svg className={`loader-chute${chute ? " " + chute : ""}`} viewBox="0 0 200 200" aria-hidden="true">
          <g className="chute-canopy">
            <path d="M50.0 45.0 L52.9 40.6 L55.8 36.2 L58.8 31.9 L61.7 27.6 L64.6 23.4 L67.5 19.2 L70.4 15.2 L73.4 11.3 L76.3 7.5 L79.2 3.9 L79.2 45 L50.0 45Z" fill="#FFD313" />
            <path d="M79.2 3.9 L82.1 0.4 L85.0 -2.9 L88.0 -6.0 L90.9 -8.9 L93.8 -11.6 L96.7 -14.1 L99.6 -16.3 L102.6 -18.3 L105.5 -20.1 L108.4 -21.6 L108.4 45 L79.2 45Z" fill="#FFFFFF" />
            <path d="M108.4 -21.6 L111.3 -22.8 L114.2 -23.8 L117.2 -24.4 L120.1 -24.9 L123.0 -25.0 L125.9 -24.9 L128.8 -24.4 L131.8 -23.8 L134.7 -22.8 L137.6 -21.6 L137.6 45 L108.4 45Z" fill="#FFD313" />
            <path d="M137.6 -21.6 L140.5 -20.1 L143.4 -18.3 L146.4 -16.3 L149.3 -14.1 L152.2 -11.6 L155.1 -8.9 L158.0 -6.0 L161.0 -2.9 L163.9 0.4 L166.8 3.9 L166.8 45 L137.6 45Z" fill="#FFFFFF" />
            <path d="M166.8 3.9 L169.7 7.5 L172.6 11.3 L175.6 15.2 L178.5 19.2 L181.4 23.4 L184.3 27.6 L187.2 31.9 L190.2 36.2 L193.1 40.6 L196.0 45.0 L196.0 45 L166.8 45Z" fill="#FFD313" />
            <path d="M50.0 45.0 L52.9 40.6 L55.8 36.2 L58.8 31.9 L61.7 27.6 L64.6 23.4 L67.5 19.2 L70.4 15.2 L73.4 11.3 L76.3 7.5 L79.2 3.9 L82.1 0.4 L85.0 -2.9 L88.0 -6.0 L90.9 -8.9 L93.8 -11.6 L96.7 -14.1 L99.6 -16.3 L102.6 -18.3 L105.5 -20.1 L108.4 -21.6 L111.3 -22.8 L114.2 -23.8 L117.2 -24.4 L120.1 -24.9 L123.0 -25.0 L125.9 -24.9 L128.8 -24.4 L131.8 -23.8 L134.7 -22.8 L137.6 -21.6 L140.5 -20.1 L143.4 -18.3 L146.4 -16.3 L149.3 -14.1 L152.2 -11.6 L155.1 -8.9 L158.0 -6.0 L161.0 -2.9 L163.9 0.4 L166.8 3.9 L169.7 7.5 L172.6 11.3 L175.6 15.2 L178.5 19.2 L181.4 23.4 L184.3 27.6 L187.2 31.9 L190.2 36.2 L193.1 40.6 L196.0 45.0 L50.0 45Z" fill="none" stroke="#2b1a0f" strokeWidth="3" strokeLinejoin="round" />
          </g>
          <g className="chute-pilot">
            <path d="M121 111 L108 58" stroke="#2b1a0f" strokeWidth="1.6" fill="none" />
            <circle cx="108" cy="54" r="7" fill="#FFFFFF" stroke="#2b1a0f" strokeWidth="2" />
            <path d="M103 54 A5 5 0 0 1 113 54Z" fill="#FFD313" />
          </g>
          <g className="chute-lines" stroke="#2b1a0f" strokeWidth="1.6" fill="none">
            <path d="M50.0 45 L113 121" /><path d="M123 45 L115 122" /><path d="M196.0 45 L117 122" /><path d="M87 44 L114 121" /><path d="M159 44 L116 121" />
          </g>
        </svg>
        <img className="loader-open" fetchPriority="low" loading="lazy" src="/images/loading-open.webp" alt="" width="156" height="196" aria-hidden="true" />
        <img src="/images/loading-reach.webp" fetchPriority="low" alt="" width="1" height="1" style={{ position: "absolute", opacity: 0, pointerEvents: "none" }} aria-hidden="true" />
        <div className="char-shadow"></div>
      </div>
      <p className="loader-alt" aria-label="Altitude in feet"><span className="loader-alt-num">{feet.toLocaleString("en-US")}</span> <span className="loader-alt-unit">ft</span></p>
      <div className="loader-text-wrap">
        <p className="loader-text">
          Gliding Through the Sky
          <span className="loader-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </div>
  );
}
