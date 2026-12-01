"use client";

import { useState } from "react";

export default function RoadmapSection() {
  const [openStep, setOpenStep] = useState(null);
  return (
    <div className="roadmap-section" style={{ maxWidth: '900px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.9rem' }}>The road to 41,000 ft</h2>
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <span style={{ color: '#f5c400', background: '#000', display: 'inline-block', padding: '0.2rem 1.2rem', borderRadius: '999px', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.95rem', textTransform: 'uppercase' }}>Step by step</span>
        </div>
        <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0.9rem auto 2.5rem', color: 'rgba(0,0,0,0.75)' }}>
          Every step is a real requirement with a number attached. This is what support makes possible.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {[
            ["1", "Where I stand", "USPA B license (B-64775), 100+ solo jumps from 13,000 ft, my own one leg freefall method. Landings were the hardest skill: without a second leg to absorb them, my instructors taught me to land protecting my spine. By jump 32 I was standing landings up."],
            ["2", "C license", "200 jumps total, 60 minutes of controlled freefall, 25 landings within 2 meters of a target, 50 pre-planned formation jumps, and a closed-book written exam. Every jump logged and signed."],
            ["3", "D license", "500 jumps, 3 hours of controlled freefall, and two advanced requirements such as 100 precision landings, 100 formation jumps, or an intentional water or night jump, plus a written exam. This is where the accuracy mastery I want lives."],
            ["4", "Canopy mastery", "A downsizing course: progressively smaller canopies and higher wing loading, moving down only when the current canopy is fully mastered. USPA guidance: solid skills on the current canopy before any downsize."],
            ["5", "Wind tunnel", "Vertical tunnel freefly skills (sit fly and beyond), then horizontal wingsuit tunnel training. Sweden or Russia, or in Canada after the ACE research."],
            ["6", "The wingsuit leg", "Already at prototype. The final leg is engineered for flight, not walking: completing January 2027, tested with the Ontario Tech ACE climatic wind tunnel, where wingsuit world record research happens."],
            ["7", "Wingsuit flight", "USPA requires 200+ jumps and a license before a first wingsuit flight. A First Flight Course with a coach, wing loading kept at or below 1.3:1 as a beginner, then progression suit by suit, flown with the leg. Squirrel already support the mission."],
            ["8", "41,000 ft", "What the flight demands: oxygen on the climb, pure oxygen before exit, bailout oxygen in freefall, thermal protection against the stratospheric cold, and validation jumps higher each time, every test in public. Then the jump: a wingsuit flight from the edge of the stratosphere. Documented, measured, undeniable."],
          ].map(([n, t, d]) => (
            <div key={n}
              onMouseEnter={() => setOpenStep(n)}
              onMouseLeave={() => setOpenStep(null)}
              onClick={() => setOpenStep(openStep === n ? null : n)}
              style={{ cursor: 'pointer', display: 'flex', gap: '1.1rem', alignItems: 'flex-start', background: '#ffffff', border: openStep === n ? '1px solid #f5c400' : '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '1.1rem 1.25rem', boxShadow: openStep === n ? '0 6px 22px rgba(0,0,0,0.12)' : '0 2px 10px rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s ease, border 0.2s ease' }}>
              <span style={{ flexShrink: 0, width: '2.4rem', height: '2.4rem', borderRadius: '50%', background: '#f5c400', color: '#000', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem' }}>{n}</span>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#000', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>{t}<span style={{ fontSize: '0.78rem', color: 'rgba(0,0,0,0.45)', fontWeight: 400, whiteSpace: 'nowrap' }}>{openStep === n ? 'tap to close' : 'hover or tap'}</span></h3>
                {openStep === n && <p style={{ margin: '0.55rem 0 0', color: 'rgba(0,0,0,0.78)', lineHeight: 1.55, textAlign: 'left' }}>{d}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
  );
}
