"use client";

import Link from "next/link";

export default function HomeVision() {
  const items = [
    {
      number: 1,
      text: "Prove it in the sky: fly a wingsuit from 41,000 ft with a prosthetic leg built by his own team, and show the world what an adaptive body can do",
    },
    {
      number: 2,
      text: "Engineer what doesn't exist yet: a high-impact prosthetic leg and adaptive flight systems any athlete can build on",
    },
  ];

  return (
    <section className="home-vision-section">
      <h2 className="hero-handwritten home-vision-title">My Vision</h2>

      <p className="about-vision-intro" style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        Why I do this: for everyone living with a chronic illness, and especially for
        those on dialysis who fear kidney transplantation. I live with myelomeningocele,
        a neurogenic bladder, and life after nephroureterectomy. If a body like mine can
        fly higher than any body ever has, then no diagnosis is a ceiling. That proof
        must reach the whole world. The mission is already underway: the 1st World
        Championships in Munich in March 2027, a wingsuit jump from 41,000 ft, and one
        day, space.
      </p>


      <div className="mission-intro" style={{ maxWidth: '1100px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}>Climb the ladder</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', textAlign: 'left' }}>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>1</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Skydiving progression</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              B license done, 100+ jumps. Next: C license, then D license.
            </p>
            <details style={{ marginTop: '0.5rem' }}>
              <summary style={{ cursor: 'pointer', fontSize: '0.92rem', fontWeight: 600, color: 'var(--yellow)' }}>view more</summary>
              <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.95rem', lineHeight: 1.75, marginTop: '0.5rem' }}>
                <li>Wind tunnel training</li>
                <li>Canopy training and canopy spiraling jumps</li>
              </ul>
              <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.6rem' }}>This is the jump support the mission needs first.</p>
            </details>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>2</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Wing research and development</h3>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.98rem', lineHeight: 1.75 }}>
              <li>The engineered prosthetic leg completes in January</li>
              <li>Wind tunnel R&amp;D with Squirrel, who already support the mission</li>
              <li>The plan: a tie up with Ontario Tech ACE, Canada&apos;s climatic aerodynamic wind tunnel, where wingsuit world record research happens</li>
            </ul>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>3</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Convince the world</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              With these wings, prove that a body like his can fly a wingsuit from 41,000 ft. Documented, measured, undeniable.
            </p>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>4</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Space</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              Build the team and the science. When a person like him jumps from the edge of space, the data itself becomes research that helps everyone who comes after. More than 700 people have been to space. Only three have jumped from the edge of it. He intends to become the fourth.
            </p>
          </div>
        </div>
      </div>

      <div className="home-vision-grid">
        {items.map((item) => (
          <div key={item.number} className="home-vision-item">
            <div className="home-vision-number">{item.number}</div>
            <p className="home-vision-item-text">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="home-vision-btn-wrap">
        <Link href="/about#vision" className="home-vision-btn">
          Know More
        </Link>
      </div>
    </section>
  );
}
