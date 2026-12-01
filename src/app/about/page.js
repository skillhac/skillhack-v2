"use client";

import Navbar from "@/components/Navbar";
import FundCTA from "@/components/FundCTA";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutTimeline from "@/components/AboutTimeline";
import AboutVision from "@/components/AboutVision";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function AboutPage() {
  useScrollAnimations();

  return (
    <div className="about-page">

      <main className="about-content">
        {/* Top Hero Section */}
        <AboutHero />

        {/* Timeline Section */}
        <AboutTimeline />

        {/* Dual Image Divider (Scuba / Skydive) */}
        <section className="about-dual-image-section">
          <div className="dual-image-left">
            <img 
              src="/images/gallery/scuba diving .JPG" 
              alt="Syam scuba diving" 
              className="dual-img"
            />
          </div>
          <div className="dual-image-right">
            <img 
              src="/images/f5c28b894e6208ccd4693cb168026c1801f9742.jpeg" 
              alt="Syam Kumar Skydiving" 
              className="dual-img"
            />
          </div>
        </section>

        {/* TEDx Image Section */}
        <section className="about-tedx-image-section" id="tedx-section">
          <img 
            src="/images/1001198735.jpg.jpeg" 
            alt="Syam at TEDx Kanke" 
            className="about-tedx-image"
          />
        </section>

        {/* Vision Section */}
        <AboutVision />

        {/* Licenses Section */}
        <section id="licenses" style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem 4rem' }}>
          <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.6rem' }}>Licenses and Proofs</h2>
          <p style={{ textAlign: 'center', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
            Licensed skydiver with the United States Parachute Association and trained paragliding pilot with the Billing Paragliding Association (Bir Billing, January 2024). Verified and current.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <a href="/images/new/uspa-license.jpg" target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
              <img src="/images/new/uspa-license.jpg" alt="USPA skydiving license of Syam Kumar" loading="lazy" style={{ width: '100%', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.12)' }} />
              <p style={{ textAlign: 'center', marginTop: '0.6rem', fontSize: '0.95rem', opacity: 0.85 }}>USPA Skydiving License</p>
            </a>
            <a href="/images/new/paragliding-license.jpg" target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
              <img src="/images/new/paragliding-license.jpg" alt="Paragliding pilot certificate of Syam Kumar" loading="lazy" style={{ width: '100%', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.12)' }} />
              <p style={{ textAlign: 'center', marginTop: '0.6rem', fontSize: '0.95rem', opacity: 0.85 }}>Paragliding Pilot Certificate</p>
            </a>
          </div>
        </section>
      </main>

      <FundCTA />
      
      <Footer />
    </div>
  );
}
