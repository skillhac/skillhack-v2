"use client";

import Link from "next/link";

export default function HomeVision() {
  const items = [
    {
      number: 1,
      text: "Prove it in the sky: fly a wingsuit from 41,000 ft with a prosthetic leg built by his own team, and show the world what an adaptive body can do",
    },
    {
      number: 2,
      text: "Engineer what doesn't exist yet: a high-impact prosthetic leg and adaptive flight systems any athlete can build on",
    },
    {
      number: 3,
      text: "Climb the ladder: a B-license skydiver today, with C and D ahead - every rating, every tunnel hour, every test jump a step closer to the stratosphere",
    },
  ];

  return (
    <section className="home-vision-section">
      <h2 className="hero-handwritten home-vision-title">My Vision</h2>

      <p className="about-vision-intro" style={{ maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        A body the world calls limited, flying higher than any body ever has. That is
        the proof my life is building toward - and the mission is already underway:
        the 1st World Championships in Munich in March 2027, a wingsuit jump from
        41,000 ft, and one day, space. Every jump develops the technology that comes after.
      </p>

      <div className="home-vision-grid">
        {items.map((item) => (
          <div key={item.number} className="home-vision-item">
            <div className="home-vision-number">{item.number}</div>
            <p className="home-vision-item-text">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="home-vision-btn-wrap">
        <Link href="/about#vision" className="home-vision-btn">
          Know More
        </Link>
      </div>
    </section>
  );
}
