"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { attachAdaptive } from "@/lib/videoTier";

export default function HeroSection() {
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    return attachAdaptive(v, "/videos/hero-bg");
  }, []);

  useEffect(() => {
    const heroBg = heroVideoRef.current;
    if (!heroBg) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight * 1.5) {
        heroBg.style.transform = `translateY(${scrollY * 0.2}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="hero">
      {/* Yellow orb decorations */}
      <div className="hero-orb hero-orb-left"></div>
      <div className="hero-orb hero-orb-right"></div>


      {/* Hero background VIDEO */}
      <div className="hero-image-wrap">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
            poster="/images/hero-bg-poster.webp"
          preload="metadata"
          ref={heroVideoRef}
        ></video>
      </div>

      {/* Text overlay */}
      <div className="hero-content">
        <p className="hero-greeting">Hi, I&apos;m</p>
        <h1 className="hero-name">Syam Kumar S&nbsp;S</h1>
        <p className="hero-desc">
          I don&apos;t want my story to inspire sympathy.<br />
          I want it to inspire millions of people to rethink their limits.
        </p>
        <p className="hero-subtitle" style={{ marginTop: '0.9rem', letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.95rem', color: 'var(--yellow)', fontWeight: 600 }}>
          Skydiving. Wingsuit. Edge of space.
        </p>

      </div>


      {/* Stats bar at the bottom */}
      <div className="hero-stats-bar">
        <div className="hero-stats-item">TEDx Speaker</div>
        <div className="hero-stats-item">Licensed Skydiver</div>
        <div className="hero-stats-item">Paragliding Pilot</div>
      </div>
    </section>
  );
}
