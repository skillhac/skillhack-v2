"use client";

import Link from "next/link";
import { useState } from "react";
import RoadmapSection from "@/components/RoadmapSection";
import SupportersSection from "@/components/RailPreviewSection";

export default function HomeVision() {
  const [openCard, setOpenCard] = useState(null);
  const [hoverCard, setHoverCard] = useState(null);
  return (
    <section className="home-vision-section">
      <h2 className="hero-handwritten home-vision-title">My Vision</h2>

      <p className="about-vision-intro" style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        <span className="vis-out">Spina bifida </span><span className="vis-in">(spine not closed at birth)</span><span className="vis-out">. Lipomeningocele </span><span className="vis-in">(fatty growth on the spine)</span><span className="vis-out">. Right duplex system </span><span className="vis-in">(two tubes, one kidney)</span><span className="vis-out">. Bilateral vesicoureteral reflux </span><span className="vis-in">(urine flows back up)</span><span className="vis-out">. Neurogenic bladder </span><span className="vis-in">(bladder cannot empty)</span><span className="vis-out">. Lumbar scoliosis </span><span className="vis-in">(curved lower spine)</span><span className="vis-out">. Amniotic band sequence </span><span className="vis-in">(leg stopped forming)</span><span className="vis-out">. Urinary retention </span><span className="vis-in">(urine could not leave, at nineteen days)</span><span className="vis-out">. Clean intermittent catheterisation, CIC </span><span className="vis-in">(by tube since the age of five, and for life after the bladder augmentation)</span><span className="vis-out">. Right leg amputation </span><span className="vis-in">(leg removed at eight)</span><span className="vis-out">.</span><br/><br/><span className="vis-out">Bladder augmentation </span><span className="vis-in">(bladder made larger, 2016)</span><span className="vis-out">. Excision of an undescended right testis </span><span className="vis-in">(testicle removed, 2016)</span><span className="vis-out">. Chronic kidney disease, CKD </span><span className="vis-in">(kidneys failing, stage four before the transplant)</span><span className="vis-out">. Obstructive nephropathy </span><span className="vis-in">(urine could not drain)</span><span className="vis-out">. Grossly hydronephrotic right system </span><span className="vis-in">(swollen, infected kidney)</span><span className="vis-out">. Right nephroureterectomy </span><span className="vis-in">(kidney and ureter removed, October 2021)</span><span className="vis-out">. Dialysis dependence </span><span className="vis-in">(a machine cleaned my blood, three years from 2021)</span><span className="vis-out">. Cimino fistula </span><span className="vis-in">(dialysis needle access)</span><span className="vis-out">. Kidney transplant, live related donor </span><span className="vis-in">(my mother gave a kidney, 30 September 2022)</span><span className="vis-out">. Steroid free protocol </span><span className="vis-in">(transplant medicines without steroids)</span><span className="vis-out">. Systemic hypertension </span><span className="vis-in">(high blood pressure)</span><span className="vis-out">. Immunosuppression </span><span className="vis-in">(anti rejection medicines)</span><span className="vis-out">. Recurrent urinary tract infections </span><span className="vis-in">(repeated urine infections)</span><span className="vis-out">. Recurrent epididymo orchitis, left </span><span className="vis-in">(repeated testicle inflammation)</span><span className="vis-out">.</span><br/><br/><span className="vis-out">This is the purpose of my life: for a child born tomorrow with these conditions, I become a hope.</span><br/><br/><span className="vis-out">I fly so they can see what is still possible.</span>
      </p>


      <div className="mission-intro" style={{ maxWidth: '1100px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}><span style={{ fontSize: '1.3em', lineHeight: 1 }}>C</span>limb the ladder</h2>
                <div className={`ladder-grid${(openCard || hoverCard) ? ` open-${openCard || hoverCard}` : ""}`}>
          <div className={`ladder-card${openCard === 1 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 1 ? null : 1)} onMouseEnter={() => setHoverCard(1)} onMouseLeave={() => setHoverCard(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenCard(openCard === 1 ? null : 1); } }}>
            <div className="ladder-card-head">
              <span className="ladder-num">1</span>
              <h3 className="ladder-title">{"World Championship"}</h3>
            </div>
            <div className="ladder-detail">
              <p className="ladder-face-cost">{"Planning estimate: about $12,350"}</p>
              <p className="ladder-face-when">{"February and March 2027"}</p>
              <p>{"In March 2027 the FAI World Indoor Skydiving Championships come to Munich, and I am working towards being on that start line. I am not entered: provisional registration is listed for 1 January 2027 and final for 7 February 2027, and entry depends on my Aero Club of India membership and my sporting licence. Indoor skydiving is a new discipline, and I was selected for its 2026 world series. This is the rung that proves the level before the ladder gets taller: judged, timed and scored, with the country's name on my back."}</p>
              <p>{"When and cost: February and March 2027, sixteen days on the ground, ten hours of tunnel in Moscow and nine days in Munich."}</p>
              <button type="button" className="ladder-more" aria-expanded={openCard === 1}
                onClick={(e) => { e.stopPropagation(); setOpenCard(openCard === 1 ? null : 1); }}>
                {openCard === 1 ? "View less" : "View more"}
              </button>
            </div>
            <div className="ladder-rest">
              <table className="ladder-cost-table">
                <caption>Cost breakdown, Moscow and Munich. Every figure is my own estimate from research in November 2026, not a quote.</caption>
                <thead>
                  <tr><th scope="col">Line</th><th scope="col">Estimate</th></tr>
                </thead>
                <tbody>
                  <tr><td>Russia block, ten coached tunnel hours, door to door</td><td>about $7,340</td></tr>
                  <tr><td>Munich trip, 12 to 21 March, if I am entered</td><td>about $5,010</td></tr>
                  <tr><td>Competition entry and licence</td><td>not yet quoted</td></tr>
                  <tr className="ladder-cost-total"><td>Total</td><td>about $12,350</td></tr>
                </tbody>
              </table>
              <p>{"For a sponsor conversation: the same ten hours in Dubai would cost $4,750 to $6,500 for the air alone, before flights, hotel or food. Moscow is roughly half the cost of this rung."}</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 2 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 2 ? null : 2)} onMouseEnter={() => setHoverCard(2)} onMouseLeave={() => setHoverCard(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenCard(openCard === 2 ? null : 2); } }}>
            <div className="ladder-card-head">
              <span className="ladder-num">2</span>
              <h3 className="ladder-title">{"Skydiving Progressions"}</h3>
            </div>
            <div className="ladder-detail">
              <p className="ladder-face-cost">{"Planning estimate: $28,149 to $40,854"}</p>
              <p className="ladder-face-when">{"December 2026 to February 2028"}</p>
              <p>{"The B license is done, with more than one hundred jumps behind it. The C license comes at two hundred jumps and asks for twenty-five landings within two metres of a target. The D license comes at five hundred."}</p>
              <p>{"Between them sit accuracy landing training, a canopy course that steps my parachute down one size at a time and real hours in a vertical tunnel, upright and horizontal. The canopy steps down as I gain jumps, and each step down is a new canopy. That makes the mains a purchase every year, not one purchase."}</p>
              <p>{"This is the first thing the mission needs. Every license buys a higher ceiling, and the ceiling is the point."}</p>
              <p>{"When and cost: December 2026 to February 2028, thirty-six days on the ground, one month abroad for fifty or more jumps and a six-day block for the canopy course."}</p>
              <button type="button" className="ladder-more" aria-expanded={openCard === 2}
                onClick={(e) => { e.stopPropagation(); setOpenCard(openCard === 2 ? null : 2); }}>
                {openCard === 2 ? "View less" : "View more"}
              </button>
            </div>
            <div className="ladder-rest">
              <p>{"Travel, accommodation and food, thirty-six days: $1,648 to $2,600."}</p>
              <p>{"Training: the canopy course, a canopy coach for ten days and five hours of tunnel time with an instructor beyond the February block: $2,462 to $3,222."}</p>
              <p>{"Gear and jumps: 397 jumps, rig rental for the month abroad, a complete used rig landed in India, three replacement canopies as I step down and reserve repacks every six months: $23,979 to $34,842."}</p>
              <p>{"Insurance, visa and fees: $60 to $190."}</p>
              <p>{"Estimated total: $28,149 to $40,854."}</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 3 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 3 ? null : 3)} onMouseEnter={() => setHoverCard(3)} onMouseLeave={() => setHoverCard(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenCard(openCard === 3 ? null : 3); } }}>
            <div className="ladder-card-head">
              <span className="ladder-num">3</span>
              <h3 className="ladder-title">{"Wingsuit Research"}</h3>
            </div>
            <div className="ladder-detail">
              <p className="ladder-face-cost">{"Planning estimate: $30,607 to $95,900"}</p>
              <p className="ladder-face-when">{"Prosthetic leg complete January 2027"}</p>
              <p>{"The leg is the part nobody sees. The engineered prosthetic leg completes in January 2027. Three years of research and development, done on my own, with a machinist from my own town cutting the metal beside me."}</p>
              <p>{"Wind tunnel research and development follows, with wingsuit maker Squirrel (in conversation, nothing agreed in writing yet). I hope to approach a climatic wind tunnel such as Ontario Tech ACE in Canada. There is no agreement yet."}</p>
              <p>{"Then the suit, the container and the course, built around a jumper without a right leg."}</p>
              <p>{"When and cost: thirty four days on the ground in two blocks, the research visit and then the wingsuit course with its jumps."}</p>
              <button type="button" className="ladder-more" aria-expanded={openCard === 3}
                onClick={(e) => { e.stopPropagation(); setOpenCard(openCard === 3 ? null : 3); }}>
                {openCard === 3 ? "View less" : "View more"}
              </button>
            </div>
            <div className="ladder-rest">
              <p>{"Travel, accommodation and food, thirty four days: $3,602 to $5,280."}</p>
              <p>{"Training: the first flight course, a wingsuit coach, five hours of horizontal tunnel with an instructor, hypoxia and chamber preparation and the specialist visit with its fees, instruments and data work: $7,875 to $23,800."}</p>
              <p>{"Gear and jumps: the leg, the wingsuit, the container, fifty wingsuit jumps and the climatic tunnel research programme: $18,900 to $66,400."}</p>
              <p>{"Insurance, visa and fees: $230 to $420."}</p>
              <p>{"Estimated total: $30,607 to $95,900."}</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 4 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 4 ? null : 4)} onMouseEnter={() => setHoverCard(4)} onMouseLeave={() => setHoverCard(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenCard(openCard === 4 ? null : 4); } }}>
            <div className="ladder-card-head">
              <span className="ladder-num">4</span>
              <h3 className="ladder-title">{"Convince the World"}</h3>
            </div>
            <div className="ladder-detail">
              <p className="ladder-face-cost">{"Planning estimate: $45,580 to $73,405"}</p>
              <p className="ladder-face-when">{"2027 to 2029"}</p>
              <p>{"With these wings, prove that a body like mine can fly a wingsuit from 43,000 ft. The road there has two heights, and I take them in order."}</p>
              <p>{"The first is the HALO stage, at 36,000 to 43,000 ft. The same oxygen discipline, the same cold, the same thin air, at a height where every system and my own body can be measured, repeated and read. A recording pulse and blood oxygen meter on my body for the whole flight and an oxygen jumpmaster watching it from the climb to under canopy. This is where preparation becomes evidence."}</p>
              <p>{"The second is the exit at 43,000 ft. Oxygen on the climb, pure oxygen before the door opens, bailout oxygen in freefall, thermal protection against stratospheric cold and validation jumps that go higher one at a time, every test done in public. Documented, measured, undeniable."}</p>
              <p>{"When and cost: 2027 to 2029, two trips of seven days each in the United States, one for the HALO stage and one for the exit."}</p>
              <button type="button" className="ladder-more" aria-expanded={openCard === 4}
                onClick={(e) => { e.stopPropagation(); setOpenCard(openCard === 4 ? null : 4); }}>
                {openCard === 4 ? "View less" : "View more"}
              </button>
            </div>
            <div className="ladder-rest">
              <p>{"Travel, accommodation and food, two trips of seven days: $4,540 to $6,380."}</p>
              <p>{"Gear and jumps: the HALO stage at 36,000 ft, quoted by the operator and the 43,000 ft exit at the planning estimate, because no operator has quoted that altitude yet: $40,650 to $66,500. At 43,000 ft instead of 36,000 ft, add $5,000."}</p>
              <p>{"Insurance, visa and fees: the US visa and interview trip and high altitude insurance on both trips: $390 to $525."}</p>
              <p>{"Estimated total: $45,580 to $73,405."}</p>
            </div>
          </div>
          <div className={`ladder-card${openCard === 5 ? " open" : ""}`} tabIndex={0} onClick={() => setOpenCard(openCard === 5 ? null : 5)} onMouseEnter={() => setHoverCard(5)} onMouseLeave={() => setHoverCard(null)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenCard(openCard === 5 ? null : 5); } }}>
            <div className="ladder-card-head">
              <span className="ladder-num">5</span>
              <h3 className="ladder-title">{"Edge of space"}</h3>
            </div>
            <div className="ladder-detail">
              <p className="ladder-face-cost">{"Planning estimate: Not quoted"}</p>
              <p className="ladder-face-when">{"Groundwork 2030 to 2031"}</p>
              <p>{"Build the team and the science. When a person like me jumps from the edge of space, the data itself becomes research that helps everyone who comes after."}</p>
              <p>{"More than 700 people have been to space. Only a handful have ever jumped from the stratosphere. I intend to be the fourth."}</p>
              <p>{"When: groundwork 2030 to 2031."}</p>
              <button type="button" className="ladder-more" aria-expanded={openCard === 5}
                onClick={(e) => { e.stopPropagation(); setOpenCard(openCard === 5 ? null : 5); }}>
                {openCard === 5 ? "View less" : "View more"}
              </button>
            </div>
            <div className="ladder-rest">
              <p>{"Travel, accommodation and food: not quoted. This is not a trip, it is a campaign of months, and it cannot be priced until an operator defines the training camp."}</p>
              <p>{"Training: not quoted."}</p>
              <p>{"Gear and jumps: the jump itself is not quoted. Nobody has quoted a stratospheric jump to me. The specialist team, the life support and the aircraft are part of the operator's programme, not a line I can buy."}</p>
              <p>{"Insurance, visa and fees: not quoted."}</p>
              <p>{"Estimated total: not quoted. The only honest statement today is the comparable range for a programme of this kind, $1 million to $50 million, with travel and campaign costs to be defined by whoever runs it."}</p>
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
