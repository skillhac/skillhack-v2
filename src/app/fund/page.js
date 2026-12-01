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
        <Link href="/" className="top-nav-logo" aria-label="Home"><img src="/images/let-him-fly-logo.png" alt="Let Him Fly" style={{ height: "44px", width: "44px", borderRadius: "50%" }} /></Link>
        <Link href="/" className="top-nav-back">← Back to site</Link>
      </nav>

      <main className="fund-page-main">
        <div className="fund-card">
          <div className="fund-badge">Mission Fundraiser</div>

          <h1 className="fund-heading">
            Help Syam <span>Reach<br />The Sky</span>
          </h1>
          <p className="fund-subtext">
            Syam Kumar is building toward a wingsuit jump from 41,000 ft, the edge of
            space, with a prosthetic leg designed and built by his own team. Your
            support fuels the engineering that gets him there.
          </p>

          <a
            href="https://buymeacoffee.com/skillhace"
            target="_blank"
            rel="noopener noreferrer"
            className="donate-cta"
            style={{ display: 'inline-block', textDecoration: 'none' }}
          >
            Fuel my dream <span className="arrow">→</span>
          </a>

          <p style={{ marginTop: '1.1rem', fontSize: '0.98rem', opacity: 0.85 }}>
            For larger contributions or partnerships, <a href="mailto:skillhac@gmail.com" style={{ color: 'inherit', textDecoration: 'underline' }}>write to us by email</a>.
          </p>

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
