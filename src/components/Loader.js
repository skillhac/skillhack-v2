"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check if loader has already been shown in this session
    const hasSeenLoader = sessionStorage.getItem("hasSeenLoader");
    if (hasSeenLoader) {
      setIsVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    // Wait for the whole page to load and for the hero videos (home page) to be
    // ready to play through. Long fallback so a blocked or failed video can never
    // trap a visitor on this screen.
    const FALLBACK_MS = 30000;
    const MIN_MS = 1000;
    const startedAt = Date.now();
    let finished = false;
    let unmountTimeout;

    const finish = () => {
      if (finished) return;
      finished = true;
      setIsDone(true);
      document.body.style.overflow = "";
      sessionStorage.setItem("hasSeenLoader", "true");
      unmountTimeout = setTimeout(() => setIsVisible(false), 1000);
    };

    const ready = () => {
      if (document.readyState !== "complete") return false;
      const vids = document.querySelectorAll("video.hero-video, video.featured-video-player");
      for (const v of vids) {
        if (v.error) continue;
        if (v.readyState < 4) return false;
      }
      return true;
    };

    const poll = setInterval(() => {
      const waited = Date.now() - startedAt;
      if (waited >= FALLBACK_MS || (waited >= MIN_MS && ready())) {
        clearInterval(poll);
        finish();
      }
    }, 250);

    return () => {
      clearInterval(poll);
      clearTimeout(unmountTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      id="loader" 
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
        <video
          className="loader-video"
          src="/videos/loading.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/loading-poster.webp"
          aria-hidden="true"
        ></video>
        <div className="char-shadow"></div>
      </div>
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
