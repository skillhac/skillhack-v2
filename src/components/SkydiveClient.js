"use client";

import { useEffect, useState } from "react";
import { submitForm, fallbackLinks } from "@/lib/submitForm";
import Footer from "@/components/Footer";

const SUBJECT = "Skydiving enquiry";

export default function SkydiveClient() {
  const [booked, setBooked] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFailed(null);
    const { ok } = await submitForm(form, SUBJECT);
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
            <img src="/images/skydiving.JPG" alt="Syam Kumar S S skydiving" />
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
                      <a href={failed.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp +91 79074 24988</a>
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
