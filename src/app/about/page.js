"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import FundCTA from "@/components/FundCTA";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutTimeline from "@/components/AboutTimeline";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function AboutPage() {
  useScrollAnimations();
  const [openCert, setOpenCert] = useState(null);

  return (
    <div className="about-page">

      <main className="about-content">
        {/* Top Hero Section */}
        <AboutHero />

        {/* Timeline Section */}
        <AboutTimeline />

        {/* Licenses Section */}
        <section id="licenses" style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem 4rem' }}>
          <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.6rem' }}>Licenses and Proofs</h2>
          <p style={{ textAlign: 'center', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
            Licensed skydiver with the United States Parachute Association and trained paragliding pilot with the Billing Paragliding Association (Bir Billing, January 2024). Certified fit for high altitude skydives by my nephrologist at KIMS Health after the transplant.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { src: '/images/new/uspa-license.jpg', alt: 'USPA skydiving license of Syam Kumar', label: 'USPA Skydiving License' },
              { src: '/images/new/paragliding-license.jpg', alt: 'Paragliding pilot certificate of Syam Kumar', label: 'Paragliding Pilot Certificate' },
              { src: '/images/new/high-altitude-fitness-cert.png', alt: 'KIMS medical fitness certificate clearing Syam Kumar for high altitude skydives after kidney transplant', label: 'High Altitude Fitness Certificate' },
              { src: '/images/new/aff-training-certificate.jpg', alt: 'KIMS medical certificate for AFF skydiving training, Syam Kumar', label: 'AFF Training Medical Certificate' },
            ].map((cert) => (
              <div key={cert.src}
                onMouseEnter={() => setOpenCert(cert.src)}
                onMouseLeave={() => setOpenCert(null)}
                onClick={() => setOpenCert(openCert === cert.src ? null : cert.src)}
                style={{ cursor: 'pointer', background: '#ffffff', border: openCert === cert.src ? '1px solid #f5c400' : '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '1.1rem 1.25rem', boxShadow: openCert === cert.src ? '0 6px 22px rgba(0,0,0,0.12)' : '0 2px 10px rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s ease, border 0.2s ease', textAlign: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#000', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>{cert.label}<span style={{ fontSize: '0.78rem', color: 'rgba(0,0,0,0.45)', fontWeight: 400, whiteSpace: 'nowrap' }}>{openCert === cert.src ? 'tap to close' : 'hover or tap'}</span></h3>
                {openCert === cert.src && (
                  <a href={cert.src} target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginTop: '0.9rem' }}>
                    <img src={cert.src} alt={cert.alt} loading="lazy" style={{ width: '100%', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.12)' }} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <FundCTA />
      
      <Footer />
    </div>
  );
}
