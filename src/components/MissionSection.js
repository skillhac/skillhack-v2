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
      <div className="mission-intro" style={{ maxWidth: '820px', margin: '0 auto', padding: '0 1.5rem 3rem', textAlign: 'left', position: 'relative', zIndex: 5 }}>
        <h2 className="hero-handwritten" style={{ textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '1.5rem' }}>The Ladder</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1.2rem', textAlign: 'center' }}>
          Right now: qualifying for the 1st World Championships in Munich (March 15 to 20, 2027,
          registration through my Indian federation opens January) and building the wingsuit
          prosthetic leg for a 41,000 ft jump. After that: space.
        </p>
        <ol style={{ fontSize: '1.05rem', lineHeight: 1.8, paddingLeft: '1.4rem', display: 'grid', gap: '0.9rem' }}>
          <li><strong>Earn the licenses.</strong> More than 100 jumps logged and canopy training underway. From his B license toward C and D, because wingsuit flying demands the higher licenses first.</li>
          <li><strong>Build the wing.</strong> Research and development of the hand controlled prosthetic leg with his own team and Gen Robotic Innovations. Squirrel, one of the world&apos;s leading wingsuit makers, has already voiced support, and wind tunnel validation comes next.</li>
          <li><strong>Fly 41,000 ft.</strong> The wingsuit jump itself, at the edge of where aerospace begins.</li>
          <li><strong>Jump from space.</strong> Once the world is convinced. More than 700 people have been to space. Only three have ever jumped from the edge of it: Joseph Kittinger, Felix Baumgartner and Alan Eustace. Syam intends to become the fourth.</li>
        </ol>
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
