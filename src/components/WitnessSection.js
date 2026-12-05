"use client";

import Link from "next/link";

export default function WitnessSection() {
  return (
    <section id="about" className="witness-section">

      {/* Full-width handwritten title at top */}
      <div className="witness-heading-row">
        <h2 className="hero-handwritten witness-main-title">A Life Above Limits</h2>
      </div>

      {/* 3-column body */}
      <div className="witness-body">

        {/* Left Column: My Mission */}
        <div className="witness-box witness-left" onClick={(e) => e.currentTarget.classList.toggle("witness-box-open")}>
          <span className="witness-dot" aria-hidden="true"></span>
          <h3 className="witness-col-title">My Mission</h3>
          <div className="witness-mission-list">
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">World Championships</span> Munich, March 2027 (aiming to compete)
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">FAI Indoor Skydiving</span> World Championship &amp; World Cups
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">Cliff Jump</span> Film Idea
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">41,000 ft</span> Wingsuit Flying
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">Life Story</span> Docufiction
            </div>
          </div>
          <div className="witness-btns">
            <a 
              href="https://buymeacoffee.com/skillhace" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-fund-dream-sm"
            >
              Fuel my dream
            </a>          </div>
        </div>

        {/* Center Column: Photo with yellow splash */}
        <div className="witness-center">
          <div className="kerala-map-container">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="kerala-map-img"
              src="/images/vector.png"
              alt="Kerala state outline map"
            />
          </div>
          <div className="witness-photo-container">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="witness-photo"
              src="/images/highlight-image.webp"
              alt="Syam Kumar S S"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column: Achievements */}
        <div className="witness-box witness-right" onClick={(e) => e.currentTarget.classList.toggle("witness-box-open")}>
          <span className="witness-dot" aria-hidden="true"></span>
          <h3 className="witness-col-title">Achievements</h3>
          <div className="witness-mission-list">
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">100+</span> Solo Skydives
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">2</span> International Book of Records entries
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">B License</span> Skydiver
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">TEDx</span> Speaker
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">1,000 km</span> Cycling in 6 days
            </div>
            <div className="witness-mission-item">
              <span className="witness-mission-highlight">Indoor Para Skydiving</span> World Series 2026, France
            </div>
          </div>
          <div className="witness-achievement-btn">
            <Link href="/journey" className="btn-read-story">Read my story</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
