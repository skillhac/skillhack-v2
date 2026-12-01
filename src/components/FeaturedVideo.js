"use client";

const stats = [
  { label: "Surgeries", value: "16" },
  { label: "Years of", highlight: "Dialysis", value: "3" },
  { label: "Right Leg", highlight: "Amputation" },
  { label: "Kidney Transplant", highlight: "Survivor" },
  { label: "Lifelong", highlight: "Clean Intermittent Catheterisation" },
];

export default function FeaturedVideo() {
  return (
    <>
      {/* Stats ticker bar */}
      <div className="stats-ticker-bar">
        <div className="stats-ticker-track">
          {/* Render twice for seamless loop */}
          {[...stats, ...stats].map((stat, i) => (
            <span key={i} className="stats-ticker-item">
              {stat.value && (
                <span className="stats-ticker-value">{stat.value}</span>
              )}{" "}
              {stat.label && !stat.highlight && (
                <span>{stat.label}</span>
              )}
              {stat.label && stat.highlight && (
                <>
                  <span className="stats-ticker-yellow">{stat.label}</span>{" "}
                  <span>{stat.highlight}</span>
                </>
              )}
              {!stat.label && stat.highlight && (
                <span className="stats-ticker-yellow">{stat.highlight}</span>
              )}
              <span className="stats-ticker-dot">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured still (replaces the featured video, same section look) */}
      <section className="featured-video-section">
        <div className="featured-video-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="featured-video-player"
            src="/images/featured-poster.jpg"
            alt="Syam Kumar S S"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
