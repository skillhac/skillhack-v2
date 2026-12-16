"use client";

import { useState } from "react";

export default function RoadmapSection() {
  const [openStep, setOpenStep] = useState(null);
  const [listOpen, setListOpen] = useState(false);
  return (
    <div className="roadmap-section" style={{ maxWidth: '900px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '0.9rem' }}>The road to 43,000 ft</h2>
        <div className={`roadmap-steps-block${listOpen ? " list-open" : ""}`}>
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <span className="roadmap-stepbystep-pill"
            role="button"
            tabIndex={0}
            aria-expanded={listOpen}
            onClick={() => setListOpen((v) => !v)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setListOpen((v) => !v); } }} style={{ color: '#f5c400', background: '#000', display: 'inline-block', padding: '0.4rem 1.6rem', borderRadius: '999px', fontWeight: 700, letterSpacing: '0.06em', fontSize: 'clamp(1.2rem, 3.2vw, 1.65rem)', textTransform: 'uppercase', }}>Step by step</span>
        </div>
        <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0.9rem auto 2.5rem', color: 'rgba(0,0,0,0.75)' }}>
          Every step below is a real requirement, with a number attached to it. Nothing here is decoration. This is what support makes possible.
        </p>
        <div className="roadmap-steps-wrap">
        {<div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {[
            ["1", "Where I stand", "A USPA B license (B-64775), more than one hundred solo jumps from 13,000 ft and my own method of freefall on one leg. Landing was the hardest skill: with no second leg to take the impact, my instructors taught me to land protecting my spine. By jump 32 I was standing my landings up.", "When: Now to January 2027.", "Estimated cost: About $500 a month at 8 to 10 jumps. $37 to $41 a jump, or $67 to $71 with rental. Estimates.", "Parachute: 190 sq ft main, which I jump today. At an exit weight of about 60 kg (132 lb, assumed, to be confirmed on a scale with gear) that is about 0.7 wing loading, very gentle. The USPA limit for B license jumpers is 1.0. I rent a rig where I can (about $30 a jump), so no purchase yet."],
            ["2", "C license", "Two hundred jumps in total, sixty minutes of controlled freefall, twenty-five landings within two metres of a target, fifty formation jumps planned in advance and a written exam taken closed book. Every jump logged and signed.", "When: December 2026 to June 2027, 97 jumps plus the course and the exam.", "Estimated cost: About $4,500. Range $4,100 to $4,800.", "Parachute: Stay on 190 sq ft until the canopy course, then step down to about 150 sq ft (about 0.9 loading). The USPA limit for C license jumpers is 1.2. First rig purchase decision: a used complete rig is about $4,000 to $8,500 landed in India, including about 31% import duty. New is about $12,400 to $14,500."],
            ["3", "D license", "Five hundred jumps, three hours of controlled freefall and two advanced requirements, such as one hundred precision landings, one hundred formation jumps, or an intentional water or night jump, plus a written exam. This is where the accuracy I want lives.", "When: July 2027 to February 2028.", "Estimated cost: About $18,000. 300 jumps $11,100 to $12,300, plus a used rig and repacks.", "Parachute: About 132 sq ft (about 1.0), then 117 to 124 sq ft (about 1.1) only if my coach signs off. The USPA limit for D license jumpers is 1.4; I will stay well under it because I land on one leg. Each new main (Pilot class) costs about $2,375 to $2,760. Reserve repack every six months, about $95 each."],
            ["4", "Canopy mastery", "A downsizing course: smaller canopies and higher wing loading, moving down only when the canopy I am on is fully mastered. The rule is simple and I keep to it: solid skills on the current canopy before any downsize.", "When: April to June 2027, then one size down only after 50 to 100 jumps on each canopy.", "Estimated cost: About $7,500. Course $150 to $410, three mains $7,100 to $8,300.", "Parachute: Plan at about 60 kg exit weight (assumed, to be confirmed on a scale with gear): 190 sq ft now (about 0.7), 150 (about 0.9), 132 (about 1.0), 117 (about 1.1). USPA limits by license: B 1.0, C 1.2, D 1.4. The wingsuit maker's guidance asks for no more than 1.3 for wingsuit flying (unless the canopy is over 170 sq ft) and prefers near 1:1; the reserve must not be loaded higher than the main. Final sizes are set with my canopy coach."],
            ["5", "Wind tunnel", "Upright tunnel skills first, sit flying and beyond, then horizontal wingsuit tunnel training. Sweden or Russia, or Canada if a research partner agrees.", "When: February 2027 onward.", "Estimated cost: About $8,000 for 15 hours. $475 to $650 an hour. 5 to 10 hours: $2,375 to $6,500. 10 to 25 hours: $4,750 to $16,250.", "Parachute: No parachute needed at this step."],
            ["6", "The wingsuit leg", "Already at prototype. The finished leg is engineered for flight, not for walking: it will be complete in January 2027, and I hope to test it in a climatic wind tunnel that can hold altitude conditions on the ground. Nothing is agreed yet.", "When: Prototype January 2027, tunnel research 2028.", "Estimated cost: About $12,000. $3,200 to $26,900 depending on the research programme.", "Parachute: The harness must fit a jumper without a right leg. I will ask harness makers about right-side leg strap fit and padding; the articulated 4-ring harness option is about $300."],
            ["7", "Wingsuit flight", "A first wingsuit flight needs two hundred jumps and a license behind it. A First Flight Course with a coach, wing loading kept at or below 1.3 to 1 as a beginner, then one suit at a time, flown with the leg. I am working towards suit support. Nothing is agreed in writing yet.", "When: July to September 2027.", "Estimated cost: About $4,000. Course, suit and 50 jumps $3,300 to $4,700.", "Parachute: A wingsuit ready container (about $3,500 to $4,200) with a main of about 132 to 150 sq ft (about 0.9 to 1.0, near 1:1 as the wingsuit maker advises). As a light jumper I will ask about suit size and any weight belt; ballast counts toward exit weight."],
            ["8", "43,000 ft", "What the flight demands: oxygen on the climb, pure oxygen before the door opens, bailout oxygen in freefall, thermal protection against stratospheric cold and validation jumps that go higher one at a time, every test done in public. Then the jump: a wingsuit flight from 43,000 ft. Documented, measured, undeniable.", "When: 2029, if an operator agrees to a wingsuit flight at that altitude.", "Estimated cost: About $32,000. Range $21,650 to $42,500. The aircraft slot and the oxygen and thermal kit are planning estimates. No operator has agreed.", "Parachute: The rig needs a Vigil, Cypres or MarS AAD, about $1,290 to $1,400, plus a Skyhook at $206 to $300. Rented rig with Vigil and Skyhook: $30 a jump."],
          ].map(([n, t, d, when, cost, chute]) => (
            <div key={n}
              className={`roadmap-step-card${openStep === n ? " step-open" : ""}`}
              tabIndex={0}
              onClick={() => setOpenStep(openStep === n ? null : n)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenStep(openStep === n ? null : n); } }}
              style={{ cursor: 'pointer', padding: '0.85rem 1.1rem' }}>
              <span className="roadmap-step-num">{n}</span>
              <div style={{ flex: 1 }}>
                <h3>{t}</h3>
                {<div className="roadmap-step-detail" style={{ fontSize: '0.92rem' }}>
                  <p style={{ margin: '0 0 0.35rem' }}>{d}</p>
                  <p style={{ margin: '0 0 0.35rem' }}>{when}</p>
                  <p style={{ margin: '0 0 0.35rem' }}>{cost}</p>
                  <p style={{ margin: 0 }}>{chute}</p>
                </div>}
              </div>
            </div>
          ))}
        </div>}
        {<div
          className={`roadmap-step-card roadmap-summary${openStep === 'summary' ? " step-open" : ""}`}
          tabIndex={0}
          onClick={() => setOpenStep(openStep === 'summary' ? null : 'summary')}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenStep(openStep === 'summary' ? null : 'summary'); } }}
          style={{ marginTop: '1.5rem', color: '#000000', lineHeight: 1.55, textAlign: 'left', display: 'block', cursor: 'pointer' }}>
          <h3 style={{ margin: 0 }}>Month by month, timeline notes and estimated totals</h3>
          <div className="roadmap-step-detail">
          <p style={{ margin: '0 0 0.6rem' }}>Month by month. December 2026: ask the Aero Club of India about my license and competition entry, and start the funding asks. January 2027: leg prototype, 8 to 10 jumps a month. February 2027: para skydiving classification, tunnel hours. March 2027: the championship near Munich, if I am entered. April to June 2027: canopy course, about 150 jumps. July to September 2027: 200 jumps, C license, first wingsuit course. October to December 2027: first wingsuit jumps. 2028: leg research, D license jumps, oxygen practice. 2029: 43,000 ft.</p>
          <p style={{ margin: '0 0 0.6rem' }}>Timeline notes. The Indoor Para Skydiving World Championships near Munich are in March 2027. The dates are not published yet. I am aiming to compete, and I am not entered: provisional registration is listed for 1 January 2027 and final for 7 February 2027, and entry depends on my Aero Club of India membership and my sporting licence.</p>
          <p style={{ margin: '0 0 0.6rem' }}>Estimated totals. The cards overlap by design, so adding them up is not a total. Skydiving progressions, the wingsuit work and the leg together come to about $85,000, range $61,000 to $122,000, before travel and before Munich. Travel, the championship trip and the HALO stage are not in that figure.</p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(0,0,0,0.65)' }}>All figures are planning estimates, not quotes. All amounts in US dollars. Dates move with funding, medical clearance and the leg.</p>
          </div>
        </div>}
        </div>
        </div>
      </div>
  );
}
