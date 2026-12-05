"use client";

import { slowLink } from "@/lib/videoTier";
import { useEffect, useState } from "react";
import FallingChar from "./FallingChar";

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
        <FallingChar uid="ld" className="loader-video" />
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
