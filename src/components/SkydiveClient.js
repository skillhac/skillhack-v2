"use client";

import { useEffect, useState } from "react";
import { submitForm, fallbackLinks } from "@/lib/submitForm";
import Footer from "@/components/Footer";

const SUBJECT = "Overcome Your Fear booking inquiry";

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
            <img src="/images/skydiving.JPG" alt="Skydiving course in India with Syam Kumar S S" />
            <div className="skydive-hero-overlay"></div>
          </div>
          <div className="container skydive-hero-content">
            <span className="hero-greeting" style={{ color: "var(--yellow)" }}>
              Come fly with me
            </span>
            <h1 className="skydive-hero-title">
              Overcome Your Fear
              <span className="skydive-h1-sub">A Luxury Skydiving Course in India</span>
            </h1>
            <p className="skydive-hero-intro">
              I am Syam Kumar S S, India&apos;s first para skydiver. Skydiving is how I
              learned to overcome instinctive fear, and now it can do the same for
              you. This is not just a skydiving course; it is an extraordinary
              journey of physical transformation, mental discipline, courage, and
              personal growth.
            </p>
            <a href="#book" className="btn-fund skydive-book-cta">
              Book now
            </a>
          </div>
        </section>

        <section className="skydive-section">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">The programme</h2>
            <p className="skydive-text">
              Overcome Your Fear is an exclusive skydiving and personal development
              programme. This is a full skydiving licensing course, not a tandem
              jump. You train with me, you earn your own skydiving licence, and you
              become a skydiver in your own right.
            </p>
            <p className="skydive-text">
              If you want to learn to skydive in India, this is the most complete
              way to do it. Two batches per year. Twenty students per batch. Nothing
              about it is ordinary.
            </p>
          </div>
        </section>

        <section className="skydive-section skydive-section-alt">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">What you get</h2>
            <ul className="skydive-list">
              <li>Your exclusive skydiving licence, with all mandatory ground training</li>
              <li>Professional calisthenics and physical fitness training</li>
              <li>Wind tunnel training</li>
              <li>Training in Russia, at an exotic international location</li>
              <li>Luxury accommodation and premium food throughout</li>
              <li>A batch of only twenty students, twice a year</li>
            </ul>
          </div>
        </section>

        <section className="skydive-section">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">Why skydiving</h2>
            <p className="skydive-text">
              Skydiving is the ultimate test. It asks you to overcome instinctive
              fear, and it gives back mental resilience, self control, decision
              making under pressure, and a confidence that stays with you long
              after you land.
            </p>
            <p className="skydive-text">
              I know this because the sky rebuilt my life. It will change yours too.
            </p>
          </div>
        </section>

        <section className="skydive-section skydive-section-alt">
          <div className="container skydive-narrow">
            <h2 className="skydive-heading">The investment</h2>
            <p className="skydive-price">₹10 to 12 lakhs <span>per participant</span></p>
            <p className="skydive-text">
              A standard skydiving course in India costs about ₹4 to 5 lakhs
              including wind tunnel time. This programme goes far beyond the
              standard: a full licence, professional fitness training, wind tunnel
              work, luxury living, and international training in Russia.
            </p>
          </div>
        </section>

        <section className="skydive-book-section" id="book">
          <div className="container">
            <h2 className="skydive-book-heading">Book now</h2>
            <p className="skydive-book-sub">
              Twenty seats per batch, two batches a year. Tell me who you are and
              when you want to start. I will write back personally.
            </p>

            {booked ? (
              <div className="skydive-thanks">
                <p>Thank you. Your booking inquiry is on its way to me. I will get back to you soon.</p>
              </div>
            ) : (
              <form
                className="skydive-form"
                action="https://formsubmit.co/skillhac@gmail.com"
                method="POST"
                onSubmit={onSubmit}
              >
                <input type="hidden" name="_subject" value="Overcome Your Fear booking inquiry" />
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

                <label className="skydive-field">
                  <span>Preferred batch</span>
                  <select name="preferred_batch" defaultValue="Earliest available">
                    <option>Earliest available</option>
                    <option>First batch of the year</option>
                    <option>Second batch of the year</option>
                  </select>
                </label>

                <label className="skydive-field skydive-field-full">
                  <span>Message</span>
                  <textarea name="message" rows="4" placeholder="Anything I should know?"></textarea>
                </label>

                <button type="submit" className="btn-fund skydive-submit" disabled={sending}>
                  {sending ? "Sending..." : "Book now"}
                </button>

                {sending && (
                  <p className="skydive-sending" role="status">Sending your message. This can take up to a minute, please keep this page open.</p>
                )}

                {failed && (
                  <div className="skydive-error" role="alert">
                    <p><strong>Sorry, your message did not go through.</strong> Nothing you typed is lost. Please try Book Now again, or reach me directly:</p>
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
