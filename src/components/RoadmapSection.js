"use client";

import { useState } from "react";

export default function RoadmapSection() {
  const [openStep, setOpenStep] = useState(null);
  const showAll = true;
  return (
    <div className="roadmap-section" style={{ maxWidth: '900px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.9rem' }}>The road to 41,000 ft</h2>
        <div >
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <span style={{ color: '#f5c400', background: '#000', display: 'inline-block', padding: '0.2rem 1.2rem', borderRadius: '999px', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.95rem', textTransform: 'uppercase', }}>Step by step</span>
        </div>
        <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0.9rem auto 2.5rem', color: 'rgba(0,0,0,0.75)' }}>
          Every step is a real requirement with a number attached. This is what support makes possible.
        </p>
        {showAll && <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {[
            ["1", "Where I stand", "USPA B license (B-64775), 100+ solo jumps from 13,000 ft, my own one leg freefall method. Landings were the hardest skill: without a second leg to absorb them, my instructors taught me to land protecting my spine. By jump 32 I was standing landings up.", "Now, December 2026 onward.", "About Rs 3,800 to 4,100 ($41 to 44) a jump at Dubai or Thailand. 8 to 10 jumps a month is about Rs 35,000 to 40,000 ($380 to 430) a month.", "190 sq ft main, which I jump today. I rent a rig where I can (West Tennessee rents one for $30, about Rs 2,800, a jump), so no purchase yet."],
            ["2", "C license", "200 jumps total, 60 minutes of controlled freefall, 25 landings within 2 meters of a target, 50 pre-planned formation jumps, and a closed-book written exam. Every jump logged and signed.", "January to September 2027, about 95 more jumps.", "Rs 3.5 to 7 lakh ($3,800 to 7,500).", "Stay on 190 sq ft until the canopy course says otherwise. First downsize to about 170 sq ft near 200 jumps. First rig purchase decision: a used complete rig is about Rs 3.7 to 7.9 lakh ($4,000 to 8,500) landed in India, including about 31% import duty. New is about Rs 11.5 to 13.5 lakh ($12,400 to 14,500)."],
            ["3", "D license", "500 jumps, 3 hours of controlled freefall, and two advanced requirements such as 100 precision landings, 100 formation jumps, or an intentional water or night jump, plus a written exam. This is where the accuracy mastery I want lives.", "2028 onward.", "Rs 12 to 26 lakh ($12,900 to 28,000), gear included.", "170 sq ft, then about 150 sq ft. Each new main of that class (Sabre3 or Pilot) costs about $2,760 to 2,990 (Rs 2.6 to 2.8 lakh). Reserve repack every 6 months, about Rs 9,000 ($95) each."],
            ["4", "Canopy mastery", "A downsizing course: progressively smaller canopies and higher wing loading, moving down only when the current canopy is fully mastered. USPA guidance: solid skills on the current canopy before any downsize.", "Course April to June 2027, then one size down about every 100 to 150 jumps.", "Course Rs 14,000 to 26,000 ($150 to 280). Two downsize mains, 190 to 170 to 150 sq ft: about Rs 5.2 to 5.6 lakh ($5,500 to 6,000) new in total.", "Plan: 190 sq ft now (about 1.0 wing loading), 170 sq ft (about 1.1), 150 sq ft (about 1.3, the most I want for wingsuit flying). Sizes assume today's 190 sq ft is about 1.0 for me and are set with my canopy coach."],
            ["5", "Wind tunnel", "Vertical tunnel freefly skills (sit fly and beyond), then horizontal wingsuit tunnel training. Sweden or Russia, or in Canada after the ACE research.", "February to March 2027 before Munich, more through 2027.", "Dubai tunnel about Rs 44,000 ($473) an hour. 5 to 10 hours: Rs 2.2 to 4.4 lakh ($2,400 to 4,700). 10 to 25 hours in total: Rs 4.4 to 17 lakh ($4,700 to 18,300).", "No parachute needed at this step."],
            ["6", "The wingsuit leg", "Already at prototype. The final leg is engineered for flight, not walking: completing January 2027, tested with the Ontario Tech ACE climatic wind tunnel, where wingsuit world record research happens.", "Prototype January 2027, tunnel research 2028.", "Rs 3 to 25 lakh ($3,200 to 26,900) depending on the research programme.", "The harness must fit a jumper without a right leg. I will ask Sun Path and UPT about right-side leg strap fit and padding; the articulated 4-ring harness option is about $300 (Rs 28,000)."],
            ["7", "Wingsuit flight", "USPA requires 200+ jumps and a license before a first wingsuit flight. A First Flight Course with a coach, wing loading kept at or below 1.3:1 as a beginner, then progression suit by suit, flown with the leg. Squirrel already support the mission.", "First flight course in the third quarter of 2027, wingsuit jumps from the fourth quarter.", "First flight course $150 to 500 (Rs 14,000 to 47,000). Suit about Rs 1.5 to 2.7 lakh ($1,600 to 2,900). About Rs 4,500 ($48) a wingsuit jump.", "A wingsuit-ready container (Aerodyne Icon has a wingsuit option, $3,500 to 4,200, Rs 3.3 to 3.9 lakh) with a main of about 150 to 170 sq ft."],
            ["8", "41,000 ft", "What the flight demands: oxygen on the climb, pure oxygen before exit, bailout oxygen in freefall, thermal protection against the stratospheric cold, and validation jumps higher each time, every test in public. Then the jump: a wingsuit flight from the edge of the stratosphere. Documented, measured, undeniable.", "Oxygen practice in 2028, the 41,000 ft jump in 2029 if an operator accepts wingsuit flights.", "Aircraft slot about Rs 14 to 22 lakh ($15,000 to 23,700) if allowed.", "The rig needs a Vigil, Cypres or MarS AAD, about $1,290 to 1,400 (Rs 1.2 to 1.3 lakh), plus a Skyhook at $206 to 300. Rented rig with Vigil and Skyhook: $30 a jump."],
          ].map(([n, t, d, when, cost, chute]) => (
            <div key={n}
              className={`roadmap-step-card${openStep === n ? " step-open" : ""}`}
              style={{ cursor: 'default', padding: '0.85rem 1.1rem' }}>
              <span className="roadmap-step-num">{n}</span>
              <div style={{ flex: 1 }}>
                <h3>{t}</h3>
                {<div className="roadmap-step-detail" style={{ fontSize: '0.92rem' }}>
                  <p style={{ margin: '0 0 0.35rem' }}>{d}</p>
                  <p style={{ margin: '0 0 0.35rem' }}><strong>When:</strong> {when}</p>
                  <p style={{ margin: '0 0 0.35rem' }}><strong>Estimated cost:</strong> {cost}</p>
                  <p style={{ margin: 0 }}><strong>Parachute:</strong> {chute}</p>
                </div>}
              </div>
            </div>
          ))}
        </div>}
        {showAll && <div style={{ marginTop: '1.5rem', color: '#000000', lineHeight: 1.55, textAlign: 'left' }}>
          <p style={{ margin: '0 0 0.6rem' }}><strong>Month by month.</strong> Dec 2026: ask the Aero Club of India about licence and entry, start funding asks. Jan 2027: leg prototype, 8 to 10 jumps a month. Feb 2027: para skydiving classification, tunnel hours. Mar 2027: Munich championship. Apr to Jun 2027: canopy course, about 150 jumps. Jul to Sep 2027: 200 jumps, C licence, first wingsuit course. Oct to Dec 2027: first wingsuit jumps. 2028: leg research, D licence jumps, oxygen practice. 2029: 41,000 ft.</p>
          <p style={{ margin: '0 0 0.6rem' }}><strong>Timeline notes.</strong> The Indoor Para Skydiving World Championships near Munich run 15 to 20 March 2027. I am aiming to compete, entry goes through the Aero Club of India.</p>
          <p style={{ margin: '0 0 0.6rem' }}><strong>Estimated totals.</strong> Freefall route to 41,000 ft: Rs 20 to 25 lakh ($21,500 to 26,900). Wingsuit route to 41,000 ft with leg research: Rs 45 to 70 lakh ($48,400 to 75,300). Both routes with Munich: Rs 55 to 90 lakh ($59,100 to 96,800).</p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(0,0,0,0.65)' }}>All figures are planning estimates, not quotes. Dollar and rupee at 93 Rs per $ (4 December 2026). Dates move with funding, medical clearance and the leg.</p>
        </div>}
        </div>
      </div>
  );
}
