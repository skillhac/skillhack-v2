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
            I was born in Kattakkada, Keralam, with a body that doctors knew would face
            extraordinary odds.
          </p>
          <p>
            I entered life with multiple congenital conditions: spina bifida
            (myelomeningocele), congenital scoliosis, neurogenic bladder, a duplex renal
            system resulting in three kidneys, and a severely underdeveloped right leg. At
            just nineteen days old, I needed emergency surgery after urinary retention
            threatened fatal toxin buildup.
          </p>
          <p>
            My childhood unfolded between hospitals and operating rooms. By the age of five I
            had learned Clean Intermittent Catheterisation (CIC) to manage my bladder and
            protect my kidneys. At eight, the malformed and severely underdeveloped right
            leg was amputated, and I have moved on a prosthesis ever since.
          </p>
          <p>
            Sixteen major surgeries would follow across my childhood and youth. They reached
            from my spine to my kidneys: the emergency operation at nineteen days
            old, the amputation of my right leg, bladder augmentation and the excision
            of an undescended testis in 2016, the removal of my failed right kidney
            and ureter, and the transplant itself. Survival came early. Certainty never did.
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
            biological leg while managing spinal complications demanded constant
            effort, and bullying and medical challenges made school life difficult.
          </p>
          <p>
            At the same time, doctors began warning of progressive kidney failure.
          </p>
          <p>
            Cycling entered my life almost accidentally. Bought with my disability pension
            savings and maintained with skills I taught myself, the bicycle became freedom.
          </p>
          <p>
            In 2019, during the Save Alappad protest, I rode roughly 230 kilometers in 12
            hours, despite internal bleeding caused by catheter trauma.
          </p>
          <p>
            There was never money for the life I wanted, so I built it myself. Clay
            modelling and swimming were the first escapes. I taught myself to repair
            and adapt my own equipment, because buying new was never an option.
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
            By sixteen, my kidney function had dropped below 25 percent. Surgeries
            followed, including bladder augmentation and the excision of a right
            undescended testis at St. John's Hospital, Bengaluru, in 2016, as doctors
            prepared me for eventual dialysis.
          </p>
          <p>
            In 2020, I attempted a solo cycling journey of more than 1,000 kilometers
            across Keralam. The ride ended in Kannur, where my body collapsed into full
            kidney failure.
          </p>
          <p>In October 2021, my failed and infected right kidney and ureter were removed. Dialysis began the same year, through a fistula in my right arm, and I spent three years on hemodialysis.</p>
          <p>
            On 30 September 2022 came my sixteenth major surgery, a kidney transplant
            with my mother as donor, at KIMS Health, Thiruvananthapuram, under
            nephrologist Dr. Satish B. The procedure succeeded, introducing lifelong
            immunosuppression but restoring the possibility of movement.
          </p>
          <p>I used it immediately.</p>
          <p>
            My first attempt in Thailand showed the problem: six jumps in, my
            instructors saw that without feedback sensation from a prosthetic leg,
            control in freefall suffered. Andy Pine, chief instructor at Skydive
            Thailand, pointed me to the wind tunnel. I trained in a tunnel in
            Hyderabad, went back, and completed a solo skydive from 13,000 ft. The feat earned recognition from the
            International Book of Records, including youngest solo amputee skydiver from
            13,000 ft and youngest paragliding pilot with a prosthetic leg.
          </p>
          <p>By 2024 I developed a one leg freefall method, skydiving without a prosthetic.</p>
          <p>
            The method did not exist before me, so my instructors had to invent it
            as we went: new exit technique, a mandatory backflip solved by flipping
            straight from the aircraft door on my final checkout dive, and landings
            taught without a second leg to absorb them. By jump 32 I was standing
            my landings up. Jonneke van Dooran, my instructor through AFF and the
            A license, watched me progress until I was flying better than most
            fully able-bodied skydivers.
          </p>
          <p>The sky was no longer a boundary.</p>
          <p>It was reclamation.</p>
        </>
      ),
      isRight: false,
    },
    {
      num: 4,
      title: "Where I Stand Today",
      text: (
        <>
          <p>
            Today I have completed 100+ skydives and hold a USPA B license, with C
            and D licenses next. Wind tunnel training, canopy work and canopy spiraling
            jumps fill my calendar, because every rating brings the bigger mission
            closer.
          </p>
          <p>
            My nephrologist at KIMS Health certified me in June 2025 as fit to continue skydives at higher altitudes, and I was
            selected for the 2026 International Indoor Para Skydiving
            World Series in France. I have stood on the TEDx stage, and 65.9K people
            follow the journey on Instagram.
          </p>
          <p>
            In my workshop, the mission becomes hardware. The wingsuit leg is the part nobody sees.
            Three years of research and development, done on my own, sitting with a CNC
            machinist from my own town who machines it with me. It is engineered for flight
            rather than walking, it is at prototype level now, and it is ready in January 2027.
            A motocross impact leg is in development beside it.
          </p>
          <p>
            Why I do it: for everyone living with a chronic illness, and especially
            for those on dialysis who fear transplantation. If a body like mine can fly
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
            First, Munich. In March 2027 I am aiming to compete at the Indoor Para Skydiving
            World Championships near Munich, entry through the Aero Club of India, carrying the mission onto the sport&apos;s biggest stage.
          </p>
          <p>
            After Munich, the plan is the C licence and then the wingsuit. The target is a
            wingsuit flight from 43,000 ft, with Squirrel, the wingsuit maker I am in
            conversation with, and ACE in Canada. There is no agreement yet. The path there
            is engineering, not willpower. A thermal life support suit and redundant oxygen.
            Progressive jump validation, every test done in public.
          </p>
          <p>
            Along the way, a cinematic cliff jump in Norway on the motocross impact leg
            will put the proof on film: undeniable evidence that a body like mine can go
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
          <p>And then, the edge of space.</p>
          <p>
            More than 700 people have been to space. Only a handful of people have ever
            jumped from the stratosphere. I intend to be the fourth ever, and the first with a body
            like mine.
          </p>
          <p>
            When a person like me jumps from the edge of space, the data itself becomes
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
