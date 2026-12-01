"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/Footer";

export default function SkydiveClient() {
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
            <img src="/images/skydiving.JPG" alt="Skydiving" />
            <div className="skydive-hero-overlay"></div>
          </div>
          <div className="container skydive-hero-content">
            <span className="hero-greeting" style={{ color: "var(--yellow)" }}>
              Come fly with me
            </span>
            <h1 className="hero-handwritten skydive-hero-title">I Can Fly Skydiving</h1>
            <p className="skydive-hero-intro">
              I am India&apos;s first para skydiver. The sky changed my life, and now I
              want to share it with you. Book your jump and come see the world the way
              I do.
            </p>
            <a href="#book" className="btn-fund skydive-book-cta">
              Book now
            </a>
          </div>
        </section>

        <section className="skydive-book-section" id="book">
          <div className="container">
            <h2 className="skydive-book-heading">Book your jump</h2>
            <p className="skydive-book-sub">
              Tell me when you want to fly. I will write back and we will plan your
              jump together.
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
              >
                <input type="hidden" name="_subject" value="I Can Fly Skydiving booking inquiry" />
                <input type="hidden" name="_next" value="https://skillhac.com/skydive/?booked=1" />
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
                  <span>Preferred date</span>
                  <input type="date" name="preferred_date" />
                </label>

                <label className="skydive-field skydive-field-full">
                  <span>Message</span>
                  <textarea name="message" rows="4" placeholder="Anything I should know?"></textarea>
                </label>

                <button type="submit" className="btn-fund skydive-submit">
                  Book now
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
