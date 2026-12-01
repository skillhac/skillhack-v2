import Link from "next/link";

export default function AboutSyamSection() {
  return (
    <section className="about-syam-section">
      <h2 className="hero-handwritten about-syam-title">About Syam</h2>
      <p className="about-syam-text">
        Syam Kumar was born with spina bifida. Sixteen surgeries, the amputation
        of his right leg, three years on dialysis, and a kidney transplant from
        his mother in 2022 could not stop him. Today he is a licensed skydiver,
        a paragliding pilot with two world records, and a TEDx speaker. His next
        target is a wingsuit jump from 41,000 ft, and one day, space.
      </p>
      <div className="home-vision-btn-wrap">
        <Link href="/about" className="home-vision-btn">
          Read my full story
        </Link>
      </div>
    </section>
  );
}
