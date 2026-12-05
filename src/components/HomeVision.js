"use client";

import Link from "next/link";
import { useState } from "react";
import RoadmapSection from "@/components/RoadmapSection";
import SupportersSection from "@/components/SupportersSection";

export default function HomeVision() {
  const [openCard, setOpenCard] = useState(null);
  return (
    <section className="home-vision-section">
      <h2 className="hero-handwritten home-vision-title">My Vision</h2>

      <p className="about-vision-intro" style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        I was born with spina bifida, congenital scoliosis, a neurogenic bladder, and
        three kidneys. My right leg was amputated when I was eight. Since then: a
        kidney removed, a kidney transplant, sixteen surgeries, and catheterisation
        for life.
        <br /><br />
        When I was at my lowest, nobody was a hope for me. I had no hope.
        <br /><br />
        My vision is to be that hope now: for everyone living with chronic illness,
        physical limitation, and the extremes of suffering. I fly so they can see
        what is still possible.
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
              <p><strong>When and cost:</strong> now to 2028, about Rs 12 to 26 lakh ($12,900 to 28,000) to reach D. Canopy: 190 sq ft today, then 170 and 150 sq ft, each new main about $2,800 (Rs 2.6 lakh). Estimates.</p>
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
              <p><strong>When and cost:</strong> leg January 2027, research 2028, about Rs 3 to 25 lakh ($3,200 to 26,900). Wingsuit and container about Rs 5 lakh ($5,400). Estimates.</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 3 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 3 ? null : 3)}>
            <div className="ladder-card-head">
              <span className="ladder-num">3</span>
              <h3 className="ladder-title">Convince the World</h3>
            </div>
            <div className="ladder-detail">
              <p>With these wings, prove that a body like mine can fly a wingsuit from 41,000 ft. Documented, measured, undeniable.</p>
              <p><strong>When and cost:</strong> 2029, aircraft slot about Rs 14 to 22 lakh ($15,000 to 23,700). Total with the leg research Rs 45 to 70 lakh ($48,400 to 75,300). Estimates.</p>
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
              <p><strong>When:</strong> groundwork 2030 to 2031. Cost to be confirmed.</p>
            </div>
          </div>
        </div>
      </div>

      <SupportersSection />

      <RoadmapSection />

      <div className="home-vision-btn-wrap">
        <Link href="/journey" className="home-vision-btn">
          Know More
        </Link>
      </div>
    </section>
  );
}
