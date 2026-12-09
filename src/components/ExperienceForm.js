"use client";

import { useState } from "react";
import { submitForm, fallbackLinks, WHATSAPP_GROUP } from "@/lib/submitForm";

const LABEL = { scuba: "Scuba diving", paragliding: "Paragliding", skydiving: "Skydiving" };
const DATE_LABEL = { scuba: "Dive date", paragliding: "Jump date", skydiving: "Jump date" };

export default function ExperienceForm({ experience }) {
  const [what, setWhat] = useState(LABEL[experience]);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null);
  const [sent, setSent] = useState(false);
  const needBody = what !== "Scuba diving";
  const subject = `${what} enquiry`;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    if (typeof navigator !== "undefined" && !navigator.onLine) { setFailed(fallbackLinks(subject, form)); return; }
    setSending(true);
    setFailed(null);
    const { ok } = await submitForm(form, subject);
    setSending(false);
    if (ok) setSent(true); else setFailed(fallbackLinks(subject, form));
  };

  if (sent) return <div className="fmap-enq-wrap" id="book"><div className="skydive-thanks"><p>Thank you. Your enquiry is on its way to me. I will get back to you soon.</p></div></div>;

  return (
    <div className="fmap-enq-wrap" id="book">
      <h2 className="fmap-title">Send an enquiry</h2>
      <p className="fmap-sub">This sends me an enquiry only. It is not a booking. Tell me who you are and what you want to do, and I will write back personally.</p>
      <form className="skydive-form" onSubmit={onSubmit} key={experience}>
        <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
        <label className="skydive-field"><span>Name</span><input maxLength={100} type="text" name="name" required /></label>
        <label className="skydive-field"><span>Email</span><input maxLength={254} type="email" name="email" required /></label>
        <label className="skydive-field"><span>Phone number</span><input maxLength={30} type="tel" name="phone" /></label>
        <label className="skydive-field"><span>What you want to do</span>
          <select name="activity" value={what} onChange={(e) => setWhat(e.target.value)}>
            <option>Scuba diving</option><option>Paragliding</option><option>Skydiving</option>
          </select>
        </label>
        <label className="skydive-field"><span>{what === "Scuba diving" ? "Preferred dive date" : "Preferred jump date"}</span><input type="date" name="preferred_date" min={new Date().toISOString().slice(0, 10)} max="2100-12-31" /></label>
        <label className="skydive-field"><span>Age{needBody ? "" : " (optional)"}</span><input maxLength={3} type="number" inputMode="numeric" name="age" min="1" max="120" required={needBody} /></label>
        <label className="skydive-field"><span>Weight (kg){needBody ? "" : " (optional)"}</span><input maxLength={3} type="number" inputMode="numeric" name="weight_kg" min="1" max="300" required={needBody} /></label>
        <label className="skydive-field"><span>Nearest place or city</span><input maxLength={120} type="text" name="visitor_place" /></label>
        <label className="skydive-field skydive-field-full"><span>Message</span><textarea maxLength={2000} name="message" rows="4" placeholder="What would you like to ask?"></textarea></label>
        <label className="skydive-consent">
          <input type="checkbox" name="privacy_notice_acknowledged" required />
          <span>I understand that this form sends my enquiry and the details I enter to Syam through FormSubmit for delivery to his email. This is an enquiry, not a booking.</span>
        </label>
        <button type="submit" className="btn-fund skydive-submit" disabled={sending}>{sending ? "Sending..." : "Send enquiry"}</button>
        <a className="btn-fund skydive-submit" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer" style={{ marginLeft: "0.8rem" }}>Send on WhatsApp</a>
        {sending && <p className="skydive-sending" role="status">Sending your message. This can take up to a minute, please keep this page open.</p>}
        {failed && (
          <div className="skydive-error" role="alert">
            <p><strong>Sorry, your message did not go through.</strong> Nothing you typed is lost. Please try again, or reach me directly:</p>
            <p className="skydive-error-links"><a href={failed.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp group</a><a href={failed.mailto}>Email skillhac@gmail.com</a></p>
          </div>
        )}
      </form>
    </div>
  );
}
