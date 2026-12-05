"use client";

import { useEffect, useState } from "react";
import { submitForm, fallbackLinks } from "@/lib/submitForm";
import Footer from "@/components/Footer";
import DropzoneMap from "@/components/DropzoneMap";
import { DROPZONES, TUNNELS } from "@/data/dropzones";

const VENUES = [
  ...DROPZONES.map((d, i) => ({ id: `dz:${i}`, kind: "Dropzone", n: d.n, c: d.c, u: d.u || "" })),
  ...TUNNELS.map((t, i) => ({ id: `tn:${i}`, kind: "Wind tunnel", n: t.n, c: t.c, u: t.u || "" })),
].sort((a, b) => a.c.localeCompare(b.c) || a.n.localeCompare(b.n));
const COUNTRIES = [...new Set(VENUES.map((v) => v.c))].sort();
const makeRef = () => {
  const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 4; i++) r += a[Math.floor(Math.random() * a.length)];
  return `SKH-${r}`;
};

const SUBJECT = "Skydiving enquiry";

export default function SkydiveClient() {
  const [booked, setBooked] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null);
  const [venue, setVenue] = useState("");
  const [country, setCountry] = useState("");
  const [ref, setRef] = useState("");
  const [sentRef, setSentRef] = useState("");
  const chosen = VENUES.find((v) => v.id === venue);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFailed(null);
    const code = ref || makeRef();
    setRef(code);
    const { ok } = await submitForm(form, `${SUBJECT} ${code}${chosen ? ` - ${chosen.n}` : ""}`);
    setSending(false);
    if (ok) {
      setSentRef(code);
      setBooked(true);
      try { window.scrollTo({ top: document.getElementById("book")?.offsetTop - 80 || 0, behavior: "smooth" }); } catch {}
    } else {
      setFailed(fallbackLinks(SUBJECT, form));
    }
  };

  useEffect(() => {
    setRef(makeRef());
    const h = (e) => {
      const v = VENUES.find((x) => x.id === e.detail);
      if (v) { setCountry(v.c); setVenue(v.id); }
    };
    window.addEventListener("skh-enquire", h);
    return () => window.removeEventListener("skh-enquire", h);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBooked(new URLSearchParams(window.location.search).get("booked") === "1");
    }
  }, []);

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
            <a href="#book" className="btn-fund skydive-book-cta">
              Send an enquiry
            </a>
          </div>
        </section>

        <DropzoneMap />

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

        <section className="skydive-book-section" id="book">
          <div className="container">
            <h2 className="skydive-book-heading">Send an enquiry</h2>
            <p className="skydive-book-sub">
              This sends me an enquiry only. It is not a booking. Tell me who you
              are and what you are looking for, and I will write back personally.
            </p>

            {booked ? (
              <div className="skydive-thanks">
                <p>Thank you. Your enquiry is on its way to me. I will get back to you soon.</p>
                {sentRef && <p>Your reference is <strong>{sentRef}</strong>. Quote it if you write to us or to the venue.</p>}
              </div>
            ) : (
              <form
                className="skydive-form"
                action="https://formsubmit.co/skillhac@gmail.com"
                method="POST"
                onSubmit={onSubmit}
              >
                <input type="hidden" name="_subject" value="Skydiving enquiry" />
                <input type="hidden" name="_next" value="https://skillhac.com/skydive/?booked=1" />
                <input type="text" name="_honey" style={{ display: "none" }} />

                <input type="hidden" name="reference" value={ref} />
                <input type="hidden" name="venue_name" value={chosen ? chosen.n : ""} />
                <input type="hidden" name="venue_type" value={chosen ? chosen.kind : ""} />
                <input type="hidden" name="venue_country" value={chosen ? chosen.c : ""} />
                <input type="hidden" name="venue_website" value={chosen ? chosen.u : ""} />
                <input type="hidden" name="passed_to_venue_consent" value="Visitor agreed their details may be passed to the chosen venue" />

                <label className="skydive-field">
                  <span>Country (to narrow the list)</span>
                  <select value={country} onChange={(e) => { setCountry(e.target.value); setVenue(""); }}>
                    <option value="">All countries</option>
                    {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>

                <label className="skydive-field">
                  <span>Dropzone or wind tunnel</span>
                  <select value={venue} onChange={(e) => setVenue(e.target.value)}>
                    <option value="">No one in particular, just ask Syam</option>
                    {VENUES.filter((v) => !country || v.c === country).map((v) => <option key={v.id} value={v.id}>{v.n} ({v.kind}, {v.c})</option>)}
                  </select>
                </label>

                <label className="skydive-field">
                  <span>Your name</span>
                  <input type="text" name="name" required />
                </label>

                <label className="skydive-field">
                  <span>Email</span>
                  <input type="email" name="email" required />
                </label>

                <label className="skydive-field">
                  <span>Phone</span>
                  <input type="tel" name="phone" />
                </label>

                <label className="skydive-field skydive-field-full">
                  <span>Message</span>
                  <textarea name="message" rows="4" placeholder="What would you like to ask?"></textarea>
                </label>

                <label className="skydive-consent">
                  <input type="checkbox" name="consent" required />
                  <span>I agree that my name, email, phone and message will be passed to {chosen ? chosen.n : "the venue I chose"} so they can reply to me. Syam may also keep a copy to follow up. I know this is an enquiry, not a booking.</span>
                </label>

                <button type="submit" className="btn-fund skydive-submit" disabled={sending}>
                  {sending ? "Sending..." : "Send enquiry"}
                </button>

                {sending && (
                  <p className="skydive-sending" role="status">Sending your message. This can take up to a minute, please keep this page open.</p>
                )}

                {failed && (
                  <div className="skydive-error" role="alert">
                    <p><strong>Sorry, your message did not go through.</strong> Nothing you typed is lost. Please try again, or reach me directly:</p>
                    <p className="skydive-error-links">
                      <a href={failed.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp group</a>
                      <a href={failed.mailto}>Email skillhac@gmail.com</a>
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
