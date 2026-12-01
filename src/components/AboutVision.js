"use client";

export default function AboutVision() {
  const visions = [
    {
      title: "Now - Engineering the Impossible",
      text: "Developing adaptive systems that don't exist yet, built with his own team: a high-impact prosthetic leg for motocross, a hand-controlled aerodynamic leg for wing suit flight, and a thermal life-support suit for stratospheric free fall. Every piece of technology he builds is designed to be scalable - a blueprint for adaptive athletes worldwide, not just a tool for one jump. The first proof flies in Munich in March 2027, at the 1st World Championships."
    },
    {
      title: "Next - The Path Up",
      text: "The mission has a ladder, and he is climbing it in the open. A B skydiving license today; C and D ahead. More tunnel hours, higher exits, harder validations - each step documented, because the world funds what it believes, and it believes what it can see."
    }
  ];

  return (
    <section id="vision" className="about-vision-section">
      <div className="about-vision-header">
        <h2 className="hero-handwritten text-center" style={{ position: 'relative', margin: '0 0 1rem' }}>
          My Vision
        </h2>
        <p className="about-vision-intro">
          I am not chasing records. I&apos;m building a proof of concept - that bodies
          shaped by adversity can become platforms for technological progress.
          <br />
          My vision has two horizons:
        </p>
      </div>

      <div className="about-vision-grid">
        <div className="vision-row">
          <div className="vision-card">
            <h3 className="vision-card-title">{visions[0].title}</h3>
            <p className="vision-card-text">{visions[0].text}</p>
          </div>
          <div className="vision-card">
            <h3 className="vision-card-title">{visions[1].title}</h3>
            <p className="vision-card-text">{visions[1].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
