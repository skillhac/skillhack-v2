"use client";

import RespImage from "@/components/RespImage";

import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import DropzoneMap from "@/components/DropzoneMap";
import PlaceList from "@/components/PlaceList";

export default function SkydiveClient({ initialTab = "skydiving" }) {
  const [tab, setTab] = useState(initialTab);
  // The hash decides the tab on load and again whenever it changes, so switching
  // tabs by hand (or following a link to #paragliding or #scuba) shows that tab's
  // own copy straight away instead of the previous tab's.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      if (h === "#paragliding") setTab("paragliding");
      else if (h === "#scuba") setTab("scuba");
      else if (h === "" ) setTab(initialTab);
      else if (h === "#skydiving") setTab("skydiving");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  useEffect(() => {
    if (tab !== "scuba") return;
    const run = () => { if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process(); };
    if (window.instgrm) { run(); return; }
    const sc = document.createElement("script");
    sc.src = "https://www.instagram.com/embed.js";
    sc.async = true;
    sc.onload = run;
    document.body.appendChild(sc);
  }, [tab]);
  const pick = (t) => {
    setTab(t);
    if (typeof window !== "undefined") window.history.replaceState(null, "", t === "skydiving" ? window.location.pathname : "#" + t);
  };
  return (
    <div className="skydive-page">
      <main>
        <div className="hub-tabs" role="tablist" aria-label="Experiences">
          <button type="button" role="tab" aria-selected={tab === "skydiving"} className={`btn-fund hub-tab${tab === "skydiving" ? " active" : ""}`} onClick={() => pick("skydiving")}>Skydiving</button>
          <button type="button" role="tab" aria-selected={tab === "paragliding"} className={`btn-fund hub-tab${tab === "paragliding" ? " active" : ""}`} onClick={() => pick("paragliding")}>Paragliding</button>
          <button type="button" role="tab" aria-selected={tab === "scuba"} className={`btn-fund hub-tab${tab === "scuba" ? " active" : ""}`} onClick={() => pick("scuba")}>Scuba diving</button>
        </div>
        {tab === "scuba" ? (
          <>
            <section className="skydive-hero">
              <div className="skydive-hero-bg">
                <RespImage src="/images/scubadiving.webp" alt="Syam Kumar S S scuba diving" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="skydive-hero-overlay"></div>
              </div>
              <div className="container skydive-hero-content">
                <span className="hero-greeting" style={{ color: "var(--yellow)" }}>Come dive with me</span>
                <h1 className="skydive-hero-title">
                  Overcome Your Fear
                  <span className="skydive-h1-sub">Scuba diving</span>
                </h1>
                <p className="skydive-hero-intro">
                  I am Syam Kumar S S, and I scuba dive. If you want to ask about
                  diving, you can ask me here. I am not an instructor, and I do not
                  teach or certify anyone.
                </p>
                <a href="/speaking" className="btn-fund skydive-book-cta">Ask me about diving</a>
              </div>
            </section>
            <section className="skydive-section">
              <div className="container skydive-narrow" style={{ display: "flex", justifyContent: "center" }}>
                <blockquote className="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/DHsyx5ApR7o/" data-instgrm-version="14" style={{ background: "#FFF", border: 0, borderRadius: "3px", margin: "1px", maxWidth: "540px", minWidth: "326px", padding: 0, width: "100%" }}>
                  <a className="btn-fund reel-btn" href="https://www.instagram.com/reel/DHsyx5ApR7o/" target="_blank" rel="noopener noreferrer">Watch this reel on Instagram</a>
                </blockquote>
              </div>
            </section>
            <DropzoneMap experience="scuba" />
            <section className="skydive-section">
              <div className="container skydive-narrow">
                <h2 className="skydive-heading">What I do, and what I do not</h2>
                <p className="skydive-text">
                  I am not a diving instructor or examiner. Any training or dive is
                  done by qualified instructors and operators under their own rules
                  and prices. No dive partners, sites, prices or dates are confirmed
                  yet. Nothing is a booking until it is confirmed to you in writing.
                </p>
              </div>
            </section>
          </>
        ) : null}
        {tab === "paragliding" ? (
          <>
            <section className="skydive-hero">
              <div className="skydive-hero-bg">
                <RespImage src="/images/paragliding.jpg" alt="Syam Kumar S S paragliding" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="skydive-hero-overlay"></div>
              </div>
              <div className="container skydive-hero-content">
                <span className="hero-greeting" style={{ color: "var(--yellow)" }}>Come fly with me</span>
                <h1 className="skydive-hero-title">
                  Overcome Your Fear
                  <span className="skydive-h1-sub">Paragliding</span>
                </h1>
                <p className="skydive-hero-intro">
                  I am Syam Kumar S S, a paragliding pilot from India. Paragliding
                  showed me flight in its simplest form. If you want to try it, you
                  can ask me here. I am not an instructor, and I do not teach or
                  license anyone. Training is done only by qualified instructors.
                </p>
                <a href="/speaking" className="btn-fund skydive-book-cta">Ask me about paragliding</a>
              </div>
            </section>
            <DropzoneMap experience="paragliding" />
            <section className="skydive-section">
              <div className="container skydive-narrow">
                <h2 className="skydive-heading">What I do, and what I do not</h2>
                <p className="skydive-text">
                  I trained as a paragliding pilot with the Billing Paragliding
                  Association at Bir Billing in January 2024. I am not a paragliding
                  instructor, coach or examiner. I do not run a flying site, issue
                  licences or give any promise about what you will achieve.
                </p>
                <p className="skydive-text">
                  What I can do is stand beside you as a well-wisher and motivator and
                  share what I have learned about fear. All training, equipment and
                  flights are done by qualified instructors and operators under their
                  own rules and prices.
                </p>
              </div>
            </section>
            <section className="skydive-section skydive-section-alt">
              <div className="container skydive-narrow">
                <h2 className="skydive-heading">Why paragliding</h2>
                <p className="skydive-text">
                  Paragliding asks you to trust the air and your own calm. That is a
                  personal experience, not a promise. I am recognised by the
                  International Book of Records as the youngest paragliding pilot with
                  a prosthetic leg.
                </p>
                <p className="skydive-text">
                  No partners are confirmed in writing yet, so there is no fixed
                  price, place, date or batch. Nothing is a booking until it is
                  confirmed to you in writing. Paragliding is dangerous and can cause
                  serious injury or death. Please read the{" "}
                  <a href="/skydiving-risk">Risk and Medical Notice</a> and talk to
                  your own doctor before you decide.
                </p>
              </div>
            </section>
          </>
        ) : null}
        {tab === "skydiving" ? (
          <>
        <section className="skydive-hero">
          <div className="skydive-hero-bg">
            <RespImage src="/images/skydiving.webp" alt="Syam Kumar S S skydiving" sizes="(max-width: 768px) 100vw, 50vw" />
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
              I am Syam Kumar S S, a para skydiver from India. Doctors told my
              mother I would not live past sixteen. Skydiving is where I learned to
              face instinctive fear instead of running from it, and it changed what
              I believed my body could do. If you want to try it, or to become a
              skydiver, ask me here. I am not an instructor and I do not teach or
              license anyone. Training is done only by licensed instructors at
              licensed dropzones.
            </p>
            <a href="#pick-mode" className="btn-fund skydive-book-cta">
              Find your dropzone
            </a>
          </div>
        </section>

        <DropzoneMap experience={tab} />
        <PlaceList experience={tab} />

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
              Wind tunnel time is extra training that many skydivers choose, not
              a rule. These notes follow the USPA rules for the USA and the Aero
              Club of India rules for India. Other countries have their own rules,
              and the dropzone always has the final say.
            </p>
          </div>
        </section>

        <section className="skydive-section" id="age-weight-health">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">Age, weight and health</h2>
            <p className="skydive-text">
              This is why the enquiry form asks for your age and weight. The
              dropzone needs both before it can say yes. I only pass them on with
              your permission. If you are under 18, please ask a parent or
              guardian to send the enquiry for you.
            </p>
            <p className="skydive-text">
              <strong>Age.</strong> In the USA, USPA says you must be old enough to
              sign a liability waiver where you jump, or have a parent or guardian
              sign for you where the law allows it. Outside the USA the country sets
              the minimum age. USPA does not give a licence to anyone under 16. For
              a tandem jump the age rule is set by the maker of the tandem
              equipment. <a href="https://www.uspa.org/LinkClick.aspx?fileticket=KMkbZSbEhtQ%3D&portalid=0" target="_blank" rel="noopener">USPA Skydiver&apos;s Information Manual 2026</a>
            </p>
            <p className="skydive-text">
              <strong>Weight.</strong> USPA does not set one weight limit for
              everyone. The limit comes from the equipment and the aircraft, and
              the dropzone sets it, so it differs from place to place. USPA only
              requires that a student&apos;s reserve parachute suits the
              student&apos;s weight. Tell the dropzone your real weight so they can
              match the gear. I could not find one USPA or Aero Club of India figure
              to quote, so I do not quote one.
            </p>
            <p className="skydive-text">
              <strong>Health.</strong> USPA asks every skydiver to hold a valid
              medical certificate or a doctor&apos;s note of fitness, or to sign its
              medical statement saying they have no condition or medicine that would
              make skydiving unsafe. Tell the instructor about any medical history.
            </p>
            <p className="skydive-text">
              <strong>India.</strong> The Aero Club of India is the national body
              for air sports and is a member of the FAI. Its skydiving procedure
              asks for an age set by the Aero Club, a medical fitness declaration,
              training recognised by the Aero Club, and a licence issued through it.
              Tandem operations need the Aero Club&apos;s permission. It does not
              print an age or weight number there, so ask the dropzone.{" "}
              <a href="https://aeroclubofindia.com/documents/ACI-sop-for-skydiving-parachuting.pdf" target="_blank" rel="noopener">Aero Club of India: skydiving SOP</a>{" "}
              The FAI says competition and record jumps must also follow stricter
              national rules where they exist.{" "}
              <a href="https://www.fai.org/sites/default/files/document/file/ISC%20SC5%202026.pdf" target="_blank" rel="noopener">FAI Sporting Code, Section 5</a>
            </p>
          </div>
        </section>

          </>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
