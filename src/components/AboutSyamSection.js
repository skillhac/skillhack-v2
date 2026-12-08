import Link from "next/link";

export default function AboutSyamSection() {
  return (
    <section className="about-syam-section">
      <h2 className="hero-handwritten about-syam-title">My Journey</h2>
      <p className="about-syam-text">
        I was born with spina bifida. Sixteen surgeries, the amputation
        of my right leg, three years on dialysis, and a kidney transplant from
        my mother in 2022 could not stop me. Today I am a licensed skydiver,
        a paragliding pilot with two International Book of Records entries, and a TEDx speaker. My next
        target is a wingsuit jump from 43,000 ft, and one day, the edge of space.
      </p>
      <div className="home-vision-btn-wrap">
        <Link href="/journey" className="home-vision-btn">
          Read my full story
        </Link>
      </div>
    </section>
  );
}
