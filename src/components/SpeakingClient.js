"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/Footer";

export default function SpeakingClient() {
  const [booked, setBooked] = useState(false);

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
            <img src="/images/skydiving.JPG" alt="Syam Kumar S S speaking on stage" />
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
              I am Syam Kumar S S, India&apos;s first para skydiver. I speak about
              courage, resilience, and what is still possible when the body you are
              born with does not get the final word. Tell me about your event and I
              will write back personally.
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
              Conferences, colleges, companies, and communities. Share the details
              and we will plan it together.
            </p>

            {booked ? (
              <div className="skydive-thanks">
                <p>Thank you. Your speaking inquiry is on its way to me. I will get back to you soon.</p>
              </div>
            ) : (
              <form
                className="skydive-form"
                action="https://formsubmit.co/skillhac@gmail.com"
                method="POST"
              >
                <input type="hidden" name="_subject" value="Speaking booking inquiry" />
                <input type="hidden" name="_next" value="https://skillhac.com/speaking/?booked=1" />
                <input type="hidden" name="_captcha" value="false" />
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
                  <span>Organization</span>
                  <input type="text" name="organization" />
                </label>

                <label className="skydive-field">
                  <span>Event date</span>
                  <input type="date" name="event_date" />
                </label>

                <label className="skydive-field">
                  <span>Event city</span>
                  <input type="text" name="event_city" />
                </label>

                <label className="skydive-field skydive-field-full">
                  <span>Message</span>
                  <textarea name="message" rows="4" placeholder="Tell me about your event"></textarea>
                </label>

                <button type="submit" className="btn-fund skydive-submit">
                  Book Now
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
