"use client";

import RespImage from "@/components/RespImage";

import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import DropzoneMap from "@/components/DropzoneMap";
import PlaceList from "@/components/PlaceList";
import { SKYDIVE_SECTIONS } from "@/data/skydiveSections";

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
          <div className="container skydive-narrow" dangerouslySetInnerHTML={{ __html: SKYDIVE_SECTIONS["What I do, and what I do not"] }} />
        </section>

        <section className="skydive-section skydive-section-alt">
          <div className="container skydive-narrow" dangerouslySetInnerHTML={{ __html: SKYDIVE_SECTIONS["Travel and stay"] }} />
        </section>

        <section className="skydive-section">
          <div className="container skydive-narrow" dangerouslySetInnerHTML={{ __html: SKYDIVE_SECTIONS["Why skydiving"] }} />
        </section>

        <section className="skydive-section skydive-section-alt" id="need-first">
          <div className="container skydive-narrow" dangerouslySetInnerHTML={{ __html: SKYDIVE_SECTIONS["What you need first"] }} />
        </section>

        <section className="skydive-section" id="age-weight-health">
          <div className="container skydive-narrow" dangerouslySetInnerHTML={{ __html: SKYDIVE_SECTIONS["Age, weight and health"] }} />
        </section>

          </>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
