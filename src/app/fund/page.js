"use client";

import Link from "next/link";

export default function FundPage() {
  return (
    <div className="fund-page-body">
      {/* Decorative blobs */}
      <div className="hero-blob blob-1"></div>
      <div className="hero-blob blob-2"></div>

      {/* Top nav */}
      <nav className="top-nav">
        <Link href="/" className="top-nav-logo">Syam</Link>
        <Link href="/" className="top-nav-back">← Back to site</Link>
      </nav>

      <main className="fund-page-main">
        <div className="fund-card">
          <div className="fund-badge">Mission Fundraiser</div>

          <h1 className="fund-heading">
            Help Syam <span>Reach<br />The Sky</span>
          </h1>
          <p className="fund-subtext">
            Syam Kumar is building toward a wingsuit jump from 41,000 ft - the edge of
            space - with a prosthetic leg designed and built by his own team. Your
            support fuels the engineering that gets him there.
          </p>

          <a
            href="https://buymeacoffee.com/skillhace"
            target="_blank"
            rel="noopener noreferrer"
            className="donate-cta"
            style={{ display: 'inline-block', textDecoration: 'none' }}
          >
            🚀 Support the journey <span className="arrow">→</span>
          </a>

          <a
            href="https://buymeacoffee.com/skillhace"
            target="_blank"
            rel="noopener noreferrer"
            className="donate-cta"
            style={{ display: 'inline-block', textDecoration: 'none', marginTop: '0.75rem', opacity: 0.9 }}
          >
            ☕ Fuel my dream <span className="arrow">→</span>
          </a>

          <p className="fund-note">
            You will be securely redirected to Buy Me a Coffee to complete your support.
          </p>

          <div className="powered-by">
            Payments powered by{" "}
            <a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer">Buy Me a Coffee</a>
          </div>

          {/* Trust badges */}
          <div className="trust-row">
            <div className="trust-item">🔒 Secure payment</div>
          </div>
        </div>
      </main>
    </div>
  );
}
