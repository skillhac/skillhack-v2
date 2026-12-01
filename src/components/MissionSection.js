"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

function MissionCard({ mission, index, progress }) {
  // If index === 0, it stays at y: 0, but scales and fades down as progress goes from 0.1 to 0.9
  // If index === 1, it starts at y: 100vh and moves up to 0 as progress goes from 0.1 to 0.9

  const scale = useTransform(progress, [0.1, 0.8], [1, 0.92]);
  const opacity = useTransform(progress, [0.1, 0.8], [1, 0.4]);
  const yEnter = useTransform(progress, [0.1, 0.8], ["120vh", "0vh"]);

  const springConfig = { stiffness: 300, damping: 30 };
  const scaleSpring = useSpring(scale, springConfig);
  const opacitySpring = useSpring(opacity, springConfig);
  const ySpring = useSpring(yEnter, springConfig);

  return (
    <motion.div
      className="framer-card-outer"
      style={{
        zIndex: index + 10,
        gridArea: "1 / 1 / 2 / 2",
        width: "100%",
        y: index === 0 ? 0 : ySpring,
        scale: index === 0 ? scaleSpring : 1,
        opacity: index === 0 ? opacitySpring : 1,
      }}
    >
      <div className="mission-timeline-wrapper">
        <div className="framer-marker">
          <div className="framer-marker-circle">{mission.id}</div>
        </div>
      </div>

      <div className="framer-card-inner">
        <h2 className="framer-card-title">{mission.title}</h2>
        <div className="framer-card-text">
          <p>{mission.text}</p>
          {mission.extraText && <p style={{ marginTop: '1rem' }}>{mission.extraText}</p>}
          {mission.points && (
            <ul style={{ marginTop: '1rem', paddingLeft: '1.2rem' }}>
              {mission.points.map((point, i) => (
                <li key={i} style={{ marginBottom: '0.6rem' }}>{point}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="framer-card-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mission.image} alt={mission.title} />
        </div>
      </div>
    </motion.div>
  );
}

export default function MissionSection() {
  const sectionRef = useRef(null);

  // The outer section governs the scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const missions = [
    {
      id: 1,
      title: "Mission 1: The Tom Cruise Cliff Jump & Cinematic Proof of Concept",
      text: "A custom high-impact prosthetic leg. built from scratch for motocross landings, not walking. Engineered to absorb extreme forces, protect a vulnerable spine, and enable a live cinematic jump in Norway inspired by Mission: Impossible. captured for a documentary with global reach. One jump. Real risk. Real engineering. A blueprint for adaptive action sports worldwide.",
      extraText: "Why this jump: the space mission needs funding, and funding needs the world convinced. So Syam set out to document what a body like his can do. studying the marketing power of a moment the world cannot ignore, then training in motocross to earn it. The cliff jump is that moment: undeniable proof, on film, that the 41,000 ft mission is not a dream. It is a plan.",
      image: "/images/5050c3527da97e010b06dcb26f7995b428db0689.jpeg",
    },
    {
      id: 2,
      title: "Mission 2: Wingsuit Flight at 41,000 ft. Spinal Protection & Survival",
      text: "A wingsuit turns the human body into an aircraft, and an aircraft demands symmetry. Syam flies with one leg and severe scoliosis. the combination the sport calls impossible. His answer is not willpower. It is engineering: a wingsuit prosthetic leg, designed and built with his own team, that he controls by hand in flight, shifting its mass to balance the suit and steer the way a second leg would.",
      extraText: "At 41,000 ft the air is too thin to breathe and cold enough to kill, so the system around the leg matters as much as the leg itself: a custom thermal life-support suit and redundant oxygen. Three years of preparation. wind tunnel testing in Sweden, progressive jump validation. lead to one aircraft door opening at the edge of the stratosphere. Every test is done in public, for one reason: to convince the world this jump is possible before he ever leaves the aircraft.",
      points: [
        "How it convinces the world: when a body written off at birth flies where no human body has flown, the argument is over. limits are engineering problems.",
        "What it leaves behind: every system built for this jump becomes a blueprint any adaptive athlete can use.",
      ],
      image: "/images/97bd86a023f47a79ee9ff596f28df44efaaa7448.jpeg",
    },
  ];

  return (
    <>
      <div className="mission-intro" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem 3.5rem', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '0.8rem' }}>Climb the ladder</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.2rem', maxWidth: '720px', marginLeft: 'auto', marginRight: 'auto' }}>
          Right now: qualifying for the 1st World Championships in Munich (March 15 to 20, 2027, registration through my Indian federation opens January). The path after that is four clear steps.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', textAlign: 'left' }}>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>01</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Skydiving progression</h3>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.98rem', lineHeight: 1.75 }}>
              <li>B license: done, 100+ jumps</li>
              <li>Next: C license, then D license</li>
              <li>Wind tunnel training</li>
              <li>Canopy training and canopy spiraling jumps</li>
            </ul>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.6rem' }}>This is the jump support the mission needs first.</p>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>02</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Wing research and development</h3>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.98rem', lineHeight: 1.75 }}>
              <li>The engineered prosthetic leg completes in January</li>
              <li>Wind tunnel R&amp;D with Squirrel, who already support the mission</li>
              <li>The plan: a tie up with Ontario Tech ACE, Canada&apos;s climatic aerodynamic wind tunnel, where wingsuit world record research happens</li>
            </ul>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>03</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Convince the world</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              With these wings, prove that a body like his can fly a wingsuit from 41,000 ft. Documented, measured, undeniable.
            </p>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.25)', borderRadius: '14px', padding: '1.3rem 1.2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--yellow)' }}>04</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>Space</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
              Build the team and the science. When a person like him jumps from the edge of space, the data itself becomes research that helps everyone who comes after. More than 700 people have been to space. Only three have jumped from the edge of it. He intends to become the fourth.
            </p>
          </div>
        </div>
      </div>
      <section id="mission" className="mission-section mission-section-scroll" ref={sectionRef}>
        <div className="mission-bg-text-framer" aria-hidden="false">
          MISSION
        </div>

        {/* Sticky container that stays on screen while parsing the 250vh height */}
        <div className="card-wrapper" style={{ position: "sticky", top: "16vh", height: "100vh", width: "100%" }}>
          <div className="card-container" style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gridTemplateRows: "1fr",
            alignItems: "start",
            justifyItems: "center",
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            position: "relative"
          }}>
            {missions.map((mission, index) => (
              <MissionCard
                mission={mission}
                index={index}
                progress={scrollYProgress}
                total={missions.length}
                key={mission.id}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
