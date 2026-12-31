"use client";

import RespImage from "@/components/RespImage";

import { useEffect, useState } from "react";
import { submitForm, fallbackLinks, ACCESS_KEYS } from "@/lib/submitForm";
import Footer from "@/components/Footer";

const SUBJECT = "Speaking booking inquiry";

export default function SpeakingClient() {
  const [booked, setBooked] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFailed(null);
    const { ok } = await submitForm(form, SUBJECT, ACCESS_KEYS.speaking);
    setSending(false);
    if (ok) {
      setBooked(true);
      try { window.scrollTo({ top: document.getElementById("book")?.offsetTop - 80 || 0, behavior: "smooth" }); } catch {}
    } else {
      setFailed(fallbackLinks(SUBJECT, form));
    }
  };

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
            <RespImage src="/images/skydiving.webp" alt="Syam Kumar S S speaking on stage" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="skydive-hero-overlay"></div>
          </div>
          <div className="container skydive-hero-content">
            <span className="hero-greeting" style={{ color: "var(--yellow)" }}>
              TEDx speaker
            </span>
            <h1 className="skydive-hero-title">
              Book Now
              <span className="skydive-h1-sub">Bring my story to your stage</span>
            </h1>
            <p className="skydive-hero-intro">
              I am Syam Kumar S S, a skydiver without a limb from India. I speak about fear,
              and about what a person can still do when the body they were born with
              does not get the final word. I was born with spina bifida and told I
              would not live past sixteen. I have had sixteen major surgeries, I lost
              my right leg at eight, I spent three years on dialysis, and in 2022 my
              mother gave me a kidney. Today I am a licensed skydiver and a TEDx
              speaker. This is not a talk about disability. It is about the fear that
              stops people, and what happens when you walk into it. Tell me about your
              event, and I will write back to you personally.
            </p>
            <a href="#book" className="btn-fund skydive-book-cta">
              Book Now
            </a>
          </div>
        </section>

        <section className="skydive-book-section" id="book">
          <div className="container">
            <h2 className="skydive-book-heading">Book Now</h2>
            <p className="skydive-book-sub">
              Conferences, colleges, companies and communities. Tell me the date, the
              city and who will be in the room, and we will plan it together.
            </p>

            {booked ? (
              <div className="skydive-thanks">
                <p>Thank you. Your speaking inquiry is on its way to me. I will get back to you soon.</p>
              </div>
            ) : (
              <form
                className="skydive-form"
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={onSubmit}
              >
                <input type="hidden" name="access_key" value={ACCESS_KEYS.speaking} />
                <input type="hidden" name="subject" value={SUBJECT} />
                <input type="text" name="_honey" style={{ display: "none" }} />

                <label className="skydive-field">
                  <span>Your name</span>
                  <input maxLength={100} type="text" name="name" required />
                </label>

                <label className="skydive-field">
                  <span>Email</span>
                  <input maxLength={254} type="email" name="email" required />
                </label>

                <label className="skydive-field">
                  <span>Phone</span>
                  <input maxLength={30} type="tel" name="phone" />
                </label>

                <label className="skydive-field">
                  <span>Organization</span>
                  <input maxLength={150} type="text" name="organization" />
                </label>

                <label className="skydive-field">
                  <span>Event date</span>
                  <input maxLength={60} type="date" name="event_date" />
                </label>

                <label className="skydive-field">
                  <span>Event city</span>
                  <input maxLength={100} type="text" name="event_city" />
                </label>

                <label className="skydive-field skydive-field-full">
                  <span>Message</span>
                  <textarea maxLength={2000} name="message" rows="4" placeholder="Tell me about your event"></textarea>
                </label>

                <button type="submit" className="btn-fund skydive-submit" disabled={sending}>
                  {sending ? "Sending..." : "Send storytelling enquiry"}
                </button>
                <p className="fmap-small">What is collected, why, who processes it, how long it is kept and how to have it corrected or erased is in the <a href="/privacy/">Privacy Policy</a>. Please do not send medical records, identity documents, card numbers or passwords.</p>

                {sending && (
                  <p className="skydive-sending" role="status">Sending your message. This can take up to a minute, please keep this page open.</p>
                )}

                {failed && (
                  <div className="skydive-error" role="alert">
                    <p><strong>Sorry, your message did not go through.</strong> Nothing you typed is lost. Please try Book Now again, or reach me directly:</p>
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
