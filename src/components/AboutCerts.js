"use client";

import RespImage from "@/components/RespImage";

import { useState } from "react";

export default function AboutCerts() {
  const [openCert, setOpenCert] = useState(null);
  return (
    <>
        <section id="licenses" style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem 4rem' }}>
          <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.6rem' }}>Licenses and Proofs</h2>
          <p style={{ textAlign: 'center', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
            I am a licensed skydiver with the United States Parachute Association and a trained paragliding pilot with the Billing Paragliding Association (Bir Billing, January 2024). Dr B. Satish, nephrologist at KIMS Health, certified in June 2025 that I was fit to continue skydives at higher altitudes. My 2023 AFF certificate records me in good physical and mental health, and free from any injury or infirmity likely to interfere with active outdoor work.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
            {[
              { src: '/images/new/uspa-license.webp', alt: 'USPA skydiving license of Syam Kumar S S', label: 'USPA Skydiving License' },
              { src: '/images/new/paragliding-license.webp', alt: 'Paragliding pilot certificate of Syam Kumar S S', label: 'Paragliding Pilot Certificate' },
              { src: '/images/new/high-altitude-fitness-cert.webp', alt: 'KIMS medical fitness certificate clearing Syam Kumar S S for high altitude skydives after kidney transplant', label: 'High Altitude Fitness Certificate' },
              { src: '/images/new/aff-training-certificate.webp', alt: 'KIMS medical certificate for AFF skydiving training, Syam Kumar S S', label: 'AFF Training Medical Certificate' },
            ].map((cert) => (
              <div key={cert.src}
                onMouseEnter={() => setOpenCert(cert.src)}
                onMouseLeave={() => setOpenCert(null)}
                onClick={() => setOpenCert(openCert === cert.src ? null : cert.src)}
                style={{ cursor: 'pointer', background: '#ffffff', border: openCert === cert.src ? '1px solid #f5c400' : '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '1.1rem 1.25rem', boxShadow: openCert === cert.src ? '0 6px 22px rgba(0,0,0,0.12)' : '0 2px 10px rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s ease, border 0.2s ease', textAlign: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#000', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>{cert.label}<span style={{ fontSize: '0.78rem', color: 'rgba(0,0,0,0.45)', fontWeight: 400, whiteSpace: 'nowrap' }}>{openCert === cert.src ? 'tap to close' : 'hover or tap'}</span></h3>
                {openCert === cert.src && (
                  <a href={cert.src} target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginTop: '0.9rem' }}>
                    <RespImage src={cert.src} alt={cert.alt} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" style={{ width: '100%', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.12)' }} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
    </>
  );
}
