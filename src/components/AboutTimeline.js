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
          <p>{"I was born in Kattakkada, Keralam, with a body that doctors knew would face extraordinary odds. They said I would not live past sixteen."}</p>
          <p>{"I entered life with multiple congenital conditions: spina bifida (a birth defect where the spine does not close fully around the spinal cord), a lipomeningocele (a fatty growth at the base of the spine, attached to the spinal cord), scoliosis (a curve of the spine), a neurogenic bladder (a bladder that does not get the right nerve signals, so it cannot empty normally), a duplex renal system (two tubes draining one kidney), vesicoureteral reflux on both sides (urine flowing back up from the bladder towards the kidneys) and a severely underdeveloped right leg (a congenital limb anomaly, a leg that did not form fully before birth). The duplex system left me with three kidneys in total. At nineteen days old I needed emergency surgery, after urinary retention (urine that could not leave my body) threatened a fatal build-up of toxins. My mother, from a poor family, initially felt overwhelmed, and, unable to face the challenge, imagined me dying there."}</p>
          <p>{"My childhood unfolded between hospitals and operating rooms. By the age of five I had learned clean intermittent catheterisation, or CIC (draining my bladder with a thin tube several times a day to protect my kidneys). At eight, the malformed and underdeveloped right leg was amputated, and I have walked on a prosthesis ever since."}</p>
          <p>{"Sixteen major surgeries followed across my childhood and youth. They reached from my spine to my kidneys, and in 2022 one of them gave me a kidney. Survival came early. Certainty never did."}</p>
        </>
      ),
    },
    {
      num: 2,
      title: "Motion as Defiance",
      text: (
        <>
          <p>{"Adolescence brought both isolation and physical strain. Walking with one biological leg while managing spinal complications demanded constant effort, and bullying and medical challenges made school life difficult. I finished school at Plus Two. There was no college after that, so everything I know now I taught myself."}</p>
          <p>{"At the same time, doctors began warning of progressive kidney failure."}</p>
          <p>{"Cycling entered my life almost accidentally. Bought with my disability pension savings and maintained with skills I taught myself, the bicycle became freedom."}</p>
          <p>{"In 2019, during the Save Alappad protest, I rode about 230 km in 12 hours, despite internal bleeding caused by catheter trauma."}</p>
          <p>{"My father is a daily wager, and a daily wager's pay is small, so we are a poor rural family in Kattakkada, a village in Keralam. My mother, who was once a school art teacher, left her job to take care of me. There was never money for the life I wanted, so I built it myself. Clay modelling and swimming were the first escapes. I taught myself to repair and adapt my own equipment, because buying new was never an option."}</p>
          <p>{"Calisthenics and Kalaripayattu (a traditional martial art from Keralam) followed, building strength and balance that most athletes never reach."}</p>
          <p>{"Movement had stopped being therapy."}</p>
        </>
      ),
    },
    {
      num: 3,
      title: "The Sky as Reclamation",
      text: (
        <>
          <p>{"By sixteen, my kidney function had dropped below 25 per cent. In 2016, at St John's Hospital in Bengaluru, I had a bladder augmentation (surgery that enlarges the bladder using a piece of bowel) and the excision of an undescended right testis (removal of a testicle that had not moved down into the scrotum), as my doctors prepared me for dialysis."}</p>
          <p>{"In 2020, I attempted a solo cycling journey of more than 1,000 km across Keralam. The ride ended in Kannur, where my body collapsed into full kidney failure."}</p>
          <p>{"In October 2021, my failed and infected right kidney and ureter were removed. That operation is a nephroureterectomy (removal of a kidney together with its ureter). Dialysis began the same year, through a Cimino fistula in my right arm (a vein joined to an artery, used for the dialysis needles), and I spent three years on haemodialysis (a machine cleaning my blood because my kidneys could not)."}</p>
          <p>{"On 30 September 2022 came a kidney transplant (a kidney from a donor, in my case my mother), at KIMS Health, Thiruvananthapuram, under nephrologist Dr Satish Balan. I went into it with end stage kidney disease (the last stage of kidney failure). That came from obstructive nephropathy (damage from urine that could not drain), which came from a neurogenic bladder. I had high blood pressure as well. The transplant worked. It brought immunosuppression (medicines that stop my body rejecting the kidney), and it gave me back the possibility of movement."}</p>
          <p>{"I used it immediately. I was struggling with depression after the transplant. But I had to live, because my mother had given me a kidney."}</p>
          <p>{"My first attempt in Thailand showed the problem. Six jumps in, my instructors saw that without feedback sensation from a prosthetic leg, control in freefall suffered. Andy Pine, chief instructor at Skydive Thailand, pointed me to the wind tunnel. I trained in a tunnel in Hyderabad, went back and completed a solo skydive from 13,000 ft. The jump earned me an International Book of Records entry."}</p>
          <p>{"By 2024 I had developed a one leg freefall method, skydiving without the limb."}</p>
          <p>{"The method did not exist before me, so my instructors had to invent it as we went: a new exit technique, a mandatory backflip solved by flipping straight out of the aircraft door on my final checkout dive and landings taught without a second leg to absorb them. By jump 32 I was standing my landings up. Jonneke van Dooran, my instructor through AFF and the A license, watched me progress until I was flying better than most fully able bodied skydivers."}</p>
          <p>{"The sky was no longer a boundary."}</p>
        </>
      ),
    },
    {
      num: 4,
      title: "Where I Stand Today",
      text: (
        <>
          <p>{"Today I have completed more than one hundred skydives and hold a USPA B license, with the C and D licenses next. Wind tunnel training, canopy work and canopy spiralling jumps fill my calendar, because every rating brings the bigger mission closer."}</p>
          <p>{"In June 2025 Dr B. Satish, Senior Consultant Nephrologist at KIMS Health, certified that I was doing well after the transplant and fit to continue skydives at higher altitudes, as considered appropriate. I was selected for the 2026 International Indoor Para Skydiving World Series in France. I have stood on the TEDx stage, and 65,872 people follow the journey on Instagram."}</p>
          <p>{"I do digital marketing for a living. In my workshop, the mission becomes hardware. The wingsuit leg is the part nobody sees. Three years of research and development, done on my own, sitting with a CNC machinist from my own town who machines it with me. It is engineered for flight rather than walking. It is at prototype level now, and it is ready in January 2027. A motocross impact leg is in development beside it."}</p>
          <p>{"Why I do it: for everyone living with a chronic illness, and especially for those on dialysis who fear transplantation. If a body like mine can fly higher than any body ever has, then no diagnosis is a ceiling."}</p>
        </>
      ),
    },
    {
      num: 5,
      title: "The Next Summits",
      text: (
        <>
          <p>{"First, Munich. In March 2027 I am aiming to compete at the Indoor Para Skydiving World Championships near Munich, carrying the mission onto the sport's biggest stage. I am not entered: provisional registration is listed for 1 January 2027 and final for 7 February 2027, and entry depends on my Aero Club of India membership and my sporting licence."}</p>
          <p>{"After Munich, the plan is the C license and then the wingsuit. The target is a wingsuit flight from 43,000 ft. The path there is engineering, not willpower: a thermal life support suit, redundant oxygen and validation jumps that go higher one at a time, every test done in public."}</p>
          <p>{"Along the way, a cinematic cliff jump in Norway on the motocross impact leg will put the proof on film: undeniable evidence that a body like mine can go where the sport said no body could. The plan is a docufiction about the mission, built around an action-film-style cliff jump, and the film will carry the mission to the world. I hold a skydiving license, I ride motocross, and once I have the C license and have practised BASE jumps I will be able to perform a sequence like that."}</p>
          <p>{"Every system built for these jumps becomes a blueprint any adaptive athlete can use."}</p>
        </>
      ),
    },
    {
      num: 6,
      title: "The Fourth Human",
      text: (
        <>
          <p>{"And then, the edge of space."}</p>
          <p>{"More than 700 people have been to space. Only a handful have ever jumped from the stratosphere. I intend to be the fourth ever, and the first with a body like mine."}</p>
          <p>{"When a person like me jumps from the edge of space, the data itself becomes research that helps everyone who comes after."}</p>
          <p>{"What began as a fight for survival has evolved into something larger."}</p>
          <p>{"Not a story about overcoming disability."}</p>
          <p>{"A mission to redefine what the human body can be capable of."}</p>
        </>
      ),
    },
  ];

  return (
    <section id="journey" className="about-timeline-section">
      <div className="about-timeline-header">
        <h1 className="about-timeline-main-title text-center">
          This is not a story about disability.
        </h1>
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
