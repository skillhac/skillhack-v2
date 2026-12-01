"use client";

import Link from "next/link";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function AboutTimeline() {
  useScrollAnimations();

  const steps = [
    {
      num: 1,
      title: "Born Into the Odds",
      text: (
        <>
          <p>
            Syam Kumar S.S. was born in Kattakkada, Kerala, with a body that doctors
            knew would face extraordinary odds.
          </p>
          <p>
            He entered life with multiple congenital conditions: spina bifida
            (myelomeningocele), congenital scoliosis, neurogenic bladder, a duplex renal
            system resulting in three kidneys, and a severely underdeveloped right leg. At
            just nineteen days old, emergency surgery was required after urinary
            retention threatened fatal toxin buildup.
          </p>
          <p>
            Childhood unfolded between hospitals and operating rooms. By the age of five he
            had learned Clean Intermittent Catheterisation (CIC) to manage bladder
            function and protect his kidneys. At eight years old, the malformed and severely
            underdeveloped right leg was amputated, and he has moved on a prosthesis ever since.
          </p>
          <p>
            Sixteen major surgeries would follow across his childhood and youth. They reached
            from his spine to his kidneys: the emergency operation at nineteen days
            old, the amputation of his right leg, bladder augmentation and the excision
            of an undescended testis in 2016, the removal of his failed right kidney
            and ureter, and the transplant itself. Survival was achieved early.
            Certainty never was.
          </p>
        </>
      ),
      isRight: false,
    },
    {
      num: 2,
      title: "Motion as Defiance",
      text: (
        <>
          <p>
            Adolescence brought both isolation and physical strain. Walking with one
            biological limb while managing spinal complications demanded constant
            effort, while bullying and medical challenges made school life difficult.
          </p>
          <p>
            At the same time, doctors began warning of progressive kidney failure.
          </p>
          <p>
            Cycling entered his life almost accidentally. Bought using disability pension
            savings and maintained through skills he taught himself, the bicycle became a
            form of freedom.
          </p>
          <p>
            In 2019, during the Save Alappad protest, he rode roughly 230 kilometers in 12
            hours, despite internal bleeding caused by catheter trauma.
          </p>
          <p>
            Calisthenics and Kalaripayattu followed, building a level of strength and
            balance that most athletes never reach.
          </p>
          <p>Movement had stopped being therapy.</p>
          <p>It had become defiance.</p>
        </>
      ),
      isRight: true,
    },
    {
      num: 3,
      title: "The Sky as Reclamation",
      text: (
        <>
          <p>
            By sixteen, Syam&apos;s kidney function had dropped below 25 percent. Surgeries
            followed, including bladder augmentation and the excision of a right
            undescended testis at St. John's Hospital, Bengaluru, in 2016, as doctors
            prepared him for eventual dialysis.
          </p>
          <p>
            In 2020, he attempted a solo cycling journey of more than 1,000 kilometers
            across Kerala. The ride ended in Kannur, where his body collapsed into full
            kidney failure.
          </p>
          <p>In October 2021, his failed and infected right kidney and ureter were removed. Dialysis began the same year, through a fistula in his right arm, and he spent three years on hemodialysis.</p>
          <p>
            On 30 September 2022 came his sixteenth major surgery, a kidney transplant
            with his mother as donor, at KIMS Health, Thiruvananthapuram, under
            nephrologist Dr. Satish B. The procedure succeeded, introducing lifelong
            immunosuppression but restoring the possibility of movement.
          </p>
          <p>He used it immediately.</p>
          <p>
            His first attempt in Thailand showed the problem: six jumps in, his
            instructors saw that without feedback sensation from a prosthetic leg,
            control in freefall suffered. Andy Pine, chief instructor at Skydive
            Thailand, pointed him to the wind tunnel. He trained in a tunnel in
            Hyderabad, went back, and completed a solo skydive from 13,000 ft. The feat earned recognition from the
            International Book of Records, including youngest solo amputee skydiver from
            13,000 ft and youngest paragliding pilot with a prosthetic leg.
          </p>
          <p>By 2024 he developed a one leg freefall method, skydiving without a prosthetic.</p>
          <p>
            The method did not exist before him, so his instructors had to invent it
            as they went: new exit technique, a mandatory backflip solved by flipping
            straight from the aircraft door on his final checkout dive, and landings
            taught without a second leg to absorb them. By jump 32 he was standing
            his landings up. Jonneke van Dooran, his instructor through AFF and the
            A license, watched him progress until he was flying better than most
            fully able bodied skydivers.
          </p>
          <p>The sky was no longer a boundary.</p>
          <p>It was reclamation.</p>
        </>
      ),
      isRight: false,
    },
    {
      num: 4,
      title: "Where He Stands Today",
      text: (
        <>
          <p>
            Today, Syam has completed 100+ skydives and holds a USPA B license, with C
            and D licenses next. Wind tunnel training, canopy work and canopy spiraling
            jumps fill his calendar, because every rating brings the bigger mission
            closer.
          </p>
          <p>
            His nephrologist at KIMS Health certified him in June 2025 as fit to continue skydives at higher altitudes, and he was the
            only Asian athlete selected for the 2026 International Indoor Para Skydiving
            World Series in France. He has stood on the TEDx stage, and 65.9K people
            follow the journey on Instagram.
          </p>
          <p>
            In his workshop, the mission becomes hardware. His own team is building a
            wingsuit prosthetic leg, engineered for flight rather than walking, and it
            completes in January 2027. A motocross impact leg is in development beside it.
          </p>
          <p>
            Why he does it: for everyone living with a chronic illness, and especially
            for those on dialysis who fear transplantation. If a body like his can fly
            higher than any body ever has, then no diagnosis is a ceiling.
          </p>
        </>
      ),
      isRight: true,
    },
    {
      num: 5,
      title: "The Next Summits",
      text: (
        <>
          <p>
            First, Munich. In March 2027 he competes at the 1st World Championships of
            Para Skydiving, carrying the mission onto the sport&apos;s biggest stage.
          </p>
          <p>
            Then the jump the whole mission points toward: a wingsuit flight from
            41,000 ft, the edge of the stratosphere. The path there is engineering, not
            willpower. Wind tunnel research and development with Squirrel, who already
            support the mission. A planned tie up with Ontario Tech ACE, Canada&apos;s
            climatic aerodynamic wind tunnel, where wingsuit world record research
            happens. A thermal life support suit and redundant oxygen. Progressive jump
            validation, every test done in public.
          </p>
          <p>
            Along the way, a cinematic cliff jump in Norway on the motocross impact leg
            will put the proof on film: undeniable evidence that a body like his can go
            where the sport said no body could.
          </p>
          <p>
            Every system built for these jumps becomes a blueprint any adaptive athlete
            can use.
          </p>
        </>
      ),
      isRight: false,
    },
    {
      num: 6,
      title: "The Fourth Human",
      text: (
        <>
          <p>And then, space.</p>
          <p>
            More than 700 people have been to space. Only three have jumped from the
            edge of it. Syam intends to become the fourth, and the first with a body
            like his.
          </p>
          <p>
            When a person like him jumps from the edge of space, the data itself becomes
            research that helps everyone who comes after.
          </p>
          <p>What began as a fight for survival has evolved into something larger.</p>
          <p>Not a story about overcoming disability.</p>
          <p>A mission to redefine what the human body can be capable of.</p>
        </>
      ),
      isRight: true,
    },
  ];

  return (
    <section id="journey" className="about-timeline-section">
      <div className="about-timeline-header">
        <h2 className="about-timeline-main-title text-center">
          This is not a story about disability.
        </h2>
        <p className="about-timeline-subtitle text-center">
          It is a story about engineering the impossible.
        </p>
      </div>

      <div className="about-timeline-container">
        {steps.map((step, index) => (
          <div key={index} className={`about-timeline-card ${step.isRight ? "right-aligned" : ""}`}>
            <div className="timeline-num-container">
              <div className="timeline-num-circle">
                <span className="timeline-num">{step.num}</span>
              </div>

              <svg
                className={`timeline-arrow ${step.isRight ? "arrow-right" : "arrow-left"}`}
                viewBox="0 0 180 100"
                preserveAspectRatio="xMidYMid meet"
              >
                {step.isRight ? (
                  <path
                    d="M 140 30 C 100 0, 60 10, 40 70"
                    fill="none"
                    stroke="black"
                    strokeWidth="2"
                    strokeDasharray="6,5"
                    markerEnd="url(#arrowhead-right)"
                  />
                ) : (
                  <path
                    d="M 40 30 C 80 0, 120 10, 140 70"
                    fill="none"
                    stroke="black"
                    strokeWidth="2"
                    strokeDasharray="6,5"
                    markerEnd="url(#arrowhead-left)"
                  />
                )}
                <defs>
                  <marker id="arrowhead-left" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L8,3 z" fill="black" />
                  </marker>
                  <marker id="arrowhead-right" markerWidth="8" markerHeight="8" refX="2" refY="3" orient="auto">
                    <path d="M8,0 L8,6 L0,3 z" fill="black" />
                  </marker>
                </defs>
              </svg>

              <h3 className="timeline-title">{step.title}</h3>
            </div>

            <div className="timeline-content">{step.text}</div>
          </div>
        ))}

        <div className="timeline-cta-container">
          <a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" className="btn-fund timeline-cta-btn">
            Be Part of What Comes Next
          </a>
        </div>
      </div>
    </section>
  );
}
