"use client";

import Link from "next/link";
import { useState } from "react";

export default function HomeVision() {
  const [openCard, setOpenCard] = useState(null);
  return (
    <section className="home-vision-section">
      <h2 className="hero-handwritten home-vision-title">My Vision</h2>

      <p className="about-vision-intro" style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        Why I do this: for everyone living with a chronic illness, and especially for
        those on dialysis who fear kidney transplantation. I live with myelomeningocele,
        a neurogenic bladder, and life after nephroureterectomy. 16 surgeries shaped
        this body. If a body like mine can
        fly higher than any body ever has, then no diagnosis is a ceiling. That proof
        must reach the whole world. The mission is already underway: the 1st World
        Championships in Munich in March 2027, a wingsuit jump from 41,000 ft, and one
        day, space.
      </p>


      <div className="mission-intro" style={{ maxWidth: '1100px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}>Climb the ladder</h2>
        <div className="ladder-grid">
          <div className={`ladder-card${openCard === 1 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 1 ? null : 1)}>
            <div className="ladder-card-head">
              <span className="ladder-num">1</span>
              <h3 className="ladder-title">Skydiving Progressions</h3>
            </div>
            <div className="ladder-detail">
              <p>B license done, 100+ jumps. Next: C license at 200 jumps with 25 precision landings, then D license at 500.</p>
              <p>Accuracy landing training, a parachute downsizing course, and serious wind tunnel work, vertical and horizontal.</p>
              <p>This is the jump support the mission needs first.</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 2 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 2 ? null : 2)}>
            <div className="ladder-card-head">
              <span className="ladder-num">2</span>
              <h3 className="ladder-title">Wingsuit Research</h3>
            </div>
            <div className="ladder-detail">
              <p>The engineered prosthetic leg completes in January 2027.</p>
              <p>Wind tunnel research and development with Squirrel, who already support the mission.</p>
              <p>The plan: a tie up with Ontario Tech ACE, Canada&apos;s climatic aerodynamic wind tunnel, where wingsuit world record research happens.</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 3 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 3 ? null : 3)}>
            <div className="ladder-card-head">
              <span className="ladder-num">3</span>
              <h3 className="ladder-title">Convince the World</h3>
            </div>
            <div className="ladder-detail">
              <p>With these wings, prove that a body like mine can fly a wingsuit from 41,000 ft. Documented, measured, undeniable.</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 4 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 4 ? null : 4)}>
            <div className="ladder-card-head">
              <span className="ladder-num">4</span>
              <h3 className="ladder-title">Space</h3>
            </div>
            <div className="ladder-detail">
              <p>Build the team and the science. When a person like me jumps from the edge of space, the data itself becomes research that helps everyone who comes after.</p>
              <p>More than 700 people have been to space. Only three have jumped from the edge of it. I intend to become the fourth.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="roadmap-section" style={{ maxWidth: '900px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.75rem' }}>The road to 41,000 ft</h2>
        <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem', color: 'rgba(0,0,0,0.75)' }}>
          Every step below is a real requirement with a number attached. This is exactly what support makes possible.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {[
            ["1", "Where I stand", "USPA B license (B-64775), 100+ solo jumps from 13,000 ft, my own one leg freefall method, and a medical certificate clearing me for higher altitudes."],
            ["2", "C license", "200 jumps total, 60 minutes of controlled freefall, 25 landings within 2 meters of the target, 50 formation jumps, and a written exam. Accuracy landing training starts here."],
            ["3", "Canopy mastery", "A parachute downsizing course: progressively smaller canopies and higher wing loading, one careful step at a time, with coaching."],
            ["4", "Wind tunnel", "Serious tunnel skill development: vertical tunnel freefly work (sit fly and beyond), then horizontal wingsuit tunnel training."],
            ["5", "D license", "500 jumps, 3 hours of controlled freefall, advanced accuracy or formation requirements, and a written exam. The top of the USPA ladder."],
            ["6", "Wingsuit flight", "USPA requires 200+ jumps and a license before a first wingsuit flight. First Flight Course, then progression suit by suit with coaches. Squirrel already support the mission."],
            ["7", "The wingsuit leg", "My team is engineering the prosthetic leg built for flight, completing January 2027, tested with the Ontario Tech ACE climatic wind tunnel, where wingsuit world record research happens."],
            ["8", "High altitude preparation", "Oxygen on the climb, pure oxygen before exit, bailout oxygen in freefall, thermal protection. Progressive validation jumps, higher each time, every test done in public. The Munich World Championships, March 2027, along the way."],
            ["9", "41,000 ft", "A wingsuit flight from the edge of the stratosphere. Documented, measured, undeniable."],
          ].map(([n, t, d]) => (
            <div key={n} style={{ display: 'flex', gap: '1.1rem', alignItems: 'flex-start', background: '#ffffff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '1.1rem 1.25rem', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
              <span style={{ flexShrink: 0, width: '2.4rem', height: '2.4rem', borderRadius: '50%', background: '#f5c400', color: '#000', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem' }}>{n}</span>
              <div>
                <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.15rem', color: '#000' }}>{t}</h3>
                <p style={{ margin: 0, color: 'rgba(0,0,0,0.78)', lineHeight: 1.55 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="home-vision-btn-wrap">
        <Link href="/about#vision" className="home-vision-btn">
          Know More
        </Link>
      </div>
    </section>
  );
}
