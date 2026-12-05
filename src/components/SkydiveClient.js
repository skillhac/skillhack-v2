"use client";

import Footer from "@/components/Footer";
import DropzoneMap from "@/components/DropzoneMap";

export default function SkydiveClient() {
  return (
    <div className="skydive-page">
      <main>
        <section className="skydive-hero">
          <div className="skydive-hero-bg">
            <img src="/images/skydiving.webp" alt="Syam Kumar S S skydiving" />
            <div className="skydive-hero-overlay"></div>
          </div>
          <div className="container skydive-hero-content">
            <span className="hero-greeting" style={{ color: "var(--yellow)" }}>
              Come fly with me
            </span>
            <h1 className="skydive-hero-title">
              Overcome Your Fear
              <span className="skydive-h1-sub">Skydiving enquiries</span>
            </h1>
            <p className="skydive-hero-intro">
              I am Syam Kumar S S, a para skydiver from India. Skydiving is how I
              learned to overcome instinctive fear. If you want to try it, or
              become a skydiver, you can ask me here. I am not an instructor, and I
              do not teach or license anyone. Training is done only by licensed
              instructors at licensed dropzones.
            </p>
            <a href="#pick-mode" className="btn-fund skydive-book-cta">
              Find your dropzone
            </a>
          </div>
        </section>

        <DropzoneMap />

        <section className="skydive-section">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">What I do, and what I do not</h2>
            <p className="skydive-text">
              I am a skydiver with a B licence. I am not a skydiving instructor,
              coach or examiner. I do not run a dropzone, issue licences or give
              any promise about what you will achieve.
            </p>
            <p className="skydive-text">
              What I can do is stand beside you as a well-wisher and motivator, share
              what I have learned about fear, and help you find licensed instructors
              and dropzones, including abroad. All training, ground school,
              equipment, jumps and licensing are done by the licensed instructors
              and dropzones themselves, under their own rules and prices.
            </p>
          </div>
        </section>

        <section className="skydive-section skydive-section-alt">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">Travel and stay</h2>
            <p className="skydive-text">
              If you ask, I can help arrange travel, stay and logistics for a
              dropzone trip. I may earn a commission from this arrangement. I will
              tell you in writing what is included, what each party charges and
              whether I earn a commission, before you pay anything.
            </p>
            <p className="skydive-text">
              No dropzone partners are confirmed in writing yet, so there is no
              fixed price, date or batch. Nothing is a booking until it is confirmed
              to you in writing.
            </p>
          </div>
        </section>

        <section className="skydive-section">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">Why skydiving</h2>
            <p className="skydive-text">
              Skydiving asks you to face instinctive fear. Many people say it
              gives back calm, focus and confidence. That is a personal experience,
              not a promise.
            </p>
            <p className="skydive-text">
              Skydiving is dangerous and can cause serious injury or death. Please
              read the <a href="/skydiving-risk">Skydiving Risk and Medical Notice</a>{" "}
              and talk to your own doctor before you decide.
            </p>
          </div>
        </section>

        <section className="skydive-section skydive-section-alt" id="need-first">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">What you need first</h2>
            <p className="skydive-text">
              There are three ways to start skydiving. For tandem you jump
              attached to an instructor. The other two are student routes:
              accelerated freefall (AFF) and instructor-assisted deployment or
              static line. In the USA, the student routes are part of
              USPA&apos;s Integrated Student Program, the first step to the A
              licence. <a href="https://www.uspa.org/members/pathways/your-first-skydive" target="_blank" rel="noopener">USPA: your first skydive</a>
            </p>
            <p className="skydive-text">
              For a USPA A licence you must be a USPA member, complete the
              A-License Progression Card and reach 25 jumps.{" "}
              <a href="https://www.uspa.org/members/licenses/a-license-requirements-and-forms" target="_blank" rel="noopener">USPA: A licence requirements</a>{" "}
              The training steps are set out in the{" "}
              <a href="https://www.uspa.org/skydiveschool/1" target="_blank" rel="noopener">Integrated Student Program</a>.
            </p>
            <p className="skydive-text">
              Minimum age, medical and weight limits, and what gear you need
              differ by dropzone and country, so ask the dropzone before you
              travel. Wind tunnel time is extra training that many skydivers
              choose, not a rule. These notes follow USPA (USA). Other
              countries have their own rules.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
