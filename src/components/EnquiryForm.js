"use client";

import { useEffect, useState } from "react";
import { submitForm, fallbackLinks, ACCESS_KEYS } from "@/lib/submitForm";
import { joinNames } from "@/lib/rowtext";
import { DROPZONES, TUNNELS } from "@/data/dropzones";
import { rate, openm, line } from "@/lib/rowtext";

const SUBJECT = "Skydiving enquiry";
const MAX = 500;
export const VENUES = [
  ...DROPZONES.map((d, i) => ({ id: `dz:${i}`, kind: "Dropzone", n: d.n, c: d.c, t: d.t || "", la: d.la, lo: d.lo, u: d.u || "", r: d.r ?? null, rc: d.rc ?? null, om: openm(d) })),
  ...TUNNELS.map((t, i) => ({ id: `tn:${i}`, kind: "Wind tunnel", n: t.n, c: t.c, t: t.t || "", la: t.la, lo: t.lo, u: t.u || "", r: t.r ?? null, rc: t.rc ?? null, om: openm(t) })),
].sort((a, b) => a.c.localeCompare(b.c) || a.n.localeCompare(b.n));
const CANON = { USA: "United States", UAE: "United Arab Emirates" };
VENUES.forEach((v) => { v.c = CANON[v.c] || v.c; });
const BY_ID = Object.fromEntries(VENUES.map((v) => [v.id, v]));
const km = (a, b, c, d) => {
  const r = Math.PI / 180;
  const x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
const COUNTRIES = [...new Set(VENUES.map((v) => v.c))].sort();
const makeRef = () => {
  const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 4; i++) r += a[Math.floor(Math.random() * a.length)];
  return `SKH-${r}`;
};

export default function EnquiryForm({ mode, country, setCountry, cards, where, me, selected, setSelected, vplace }) {
  const away = (v) => (me && v && v.la != null && v.lo != null ? `${Math.round(km(me[0], me[1], v.la, v.lo))} km away` : "");
  const [booked, setBooked] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(null);
  const [ref, setRef] = useState("");
  const [sentRef, setSentRef] = useState("");
  const wantKinds = mode === "tunnel" ? ["Wind tunnel"] : mode === "tandem" ? ["Dropzone"] : ["Dropzone", "Wind tunnel"];
  const wantLabel = mode === "tunnel" ? "wind tunnels" : mode === "tandem" ? "dropzones" : "dropzones and wind tunnels";
  const kindVenues = VENUES.filter((v) => wantKinds.includes(v.kind));
  const kindCountries = [...new Set(kindVenues.map((v) => v.c))].sort();
  useEffect(() => { if (country) setMore(true); }, [country]);
  const [more, setMore] = useState(false);
  const [full, setFull] = useState(false);

  const [sentNames, setSentNames] = useState([]);
  useEffect(() => {
    setRef(makeRef());
    const back = new URLSearchParams(window.location.search).get("booked") === "1";
    setBooked(back);
    if (back) { try { const s = sessionStorage.getItem("sk-enq-names"); if (s) setSentNames(s.split("|").filter(Boolean)); } catch {} }
  }, []);

  const chosen = selected.map((id) => BY_ID[id]).filter(Boolean);
  const toggle = (id) => {
    setFull(false);
    if (selected.includes(id)) return setSelected(selected.filter((x) => x !== id));
    if (selected.length >= MAX) return setFull(true);
    setSelected([...selected, id]);
  };
  const names = chosen.map((v) => v.n).join("; ");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const code = ref || makeRef();
    setRef(code);
    if (typeof navigator !== "undefined" && !navigator.onLine) { setFailed(fallbackLinks(`${SUBJECT} ${code}`, form)); return; }
    setSending(true);
    setFailed(null);
    try { sessionStorage.setItem("sk-enq-names", chosen.map((v) => v.n).join("|")); } catch {}
    const { ok } = await submitForm(form, `${SUBJECT} ${code}${chosen.length ? ` - ${chosen.length <= 3 ? names : chosen.length + " places"}` : ""}`, ACCESS_KEYS.skydiving);
    setSending(false);
    if (ok) {
      setSentRef(code);
      setBooked(true);
      try { window.scrollTo({ top: document.getElementById("book")?.offsetTop - 80 || 0, behavior: "smooth" }); } catch {}
    } else {
      setFailed(fallbackLinks(`${SUBJECT} ${code}`, form));
    }
  };

  return (
    <div className="fmap-enq-wrap" id="book">
      <h2 className="fmap-title">Send an enquiry</h2>
      <p className="fmap-sub">
        This sends me an enquiry only. It is not a booking, and asking costs you nothing. Pick as many places as you like, tell me who you are, and I will write back personally.
      </p>

      {cards.length === 0 ? (
        <>
          <h3 className="fmap-cards-title">{where ? `Nearest to ${where}` : "Nearest places"}</h3>
          <p className="fmap-small fmap-cards-empty">Type your city or country above and press Show nearest, or press Use my location. The nearest places appear here for you to choose.</p>
        </>
      ) : mode === "learn" ? (
        <>
          {[["Dropzone", "Nearest dropzones"], ["Wind tunnel", "Nearest wind tunnels"]].map(([k, h]) => (
            <div key={k}>
              <h3 className="fmap-cards-title">{where ? `${h} to ${where}` : h}</h3>
              <ul className="fmap-cards">
                {cards.filter((c) => c.kind === k).map((c) => (
                  <li key={c.id}>
              <button type="button" className={selected.includes(c.id) ? "on" : ""} aria-pressed={selected.includes(c.id)} onClick={() => toggle(c.id)}>
                <b>{c.n}</b>
                <span>{c.sub}</span>
                <em>{c.kind}</em>
              </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </>
      ) : (
        <>
          <h3 className="fmap-cards-title">{where ? `Nearest to ${where}` : "Nearest places"}</h3>
          <ul className="fmap-cards">
            {cards.map((c) => (
              <li key={c.id}>
              <button type="button" className={selected.includes(c.id) ? "on" : ""} aria-pressed={selected.includes(c.id)} onClick={() => toggle(c.id)}>
                <b>{c.n}</b>
                <span>{c.sub}</span>
                <em>{c.kind}</em>
              </button>
              </li>
            ))}
          </ul>
        </>
      )}
      

      <p className="fmap-more"><button type="button" className="fmap-linkbtn" onClick={() => setMore(!more)} aria-expanded={more}>{more ? "Hide the full list" : "Not here? Choose another place"}</button></p>
      {more && (
        <div className="skydive-form fmap-pick">
          <label className="skydive-field">
            <span>Country</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">All countries</option>
              {kindCountries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="skydive-field">
            <span>Dropzone or wind tunnel</span>
            <select value="" onChange={(e) => { if (e.target.value) { setFull(false); if (!selected.includes(e.target.value)) { if (selected.length >= MAX) setFull(true); else setSelected([...selected, e.target.value]); } } }}>
              <option value="">{`Choose to add (${kindVenues.filter((v) => !country || v.c === country).length} ${wantLabel})`}</option>
              {[...kindVenues].filter((v) => !country || v.c === country).sort((a, b) => (b.r ?? -1) - (a.r ?? -1)).map((v) => <option key={v.id} value={v.id}>{line(`${v.n} (${v.kind}, ${v.c})`, v.r != null ? rate(v) : null, me ? away(v) : null, v.om || null)}</option>)}
            </select>
          </label>
        </div>
      )}

      {booked ? (
        <div className="skydive-thanks">
          <p>Thank you. Your enquiry{(chosen.length ? chosen.map((v) => v.n) : sentNames).length ? ` about ${joinNames(chosen.length ? chosen.map((v) => v.n) : sentNames)}` : ""} has reached us. We will get back to you.</p>
        </div>
      ) : (
        <form className="skydive-form" action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
          <input type="hidden" name="_subject" value="Skydiving enquiry" />
          <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="access_key" value={ACCESS_KEYS.skydiving} />
          <input type="hidden" name="reference" value={ref} />
          <input type="hidden" name="venue_names" value={names} />
          <input type="hidden" name="venue_count" value={chosen.length} />
          <input type="hidden" name="venue_types" value={chosen.map((v) => v.kind).join("; ")} />
          <input type="hidden" name="venue_countries" value={chosen.map((v) => v.c).join("; ")} />
          <input type="hidden" name="venue_websites" value={chosen.map((v) => v.u).join("; ")} />
          <input type="hidden" name="visitor_place" value={vplace || "Not given"} />
          <input type="hidden" name="venue_details_shared" value="false" />

          <div className="skydive-field skydive-field-full">
            <span>Your choices</span>
            {chosen.length === 0 ? (
              <p className="fmap-small">Nothing picked yet. You can also send the enquiry without picking, and I will suggest places.</p>
            ) : (
              <ul className="fmap-chosen">
                {chosen.map((v) => (
                  <li key={v.id}>{v.n}{v.r != null && <span className="fmap-rate">{rate(v)}</span>} <button type="button" onClick={() => toggle(v.id)} aria-label={`Remove ${v.n}`}>×</button></li>
                ))}
              </ul>
            )}
          </div>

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
            <span>Preferred jump date</span>
            <input type="date" name="preferred_jump_date" min={new Date().toISOString().slice(0, 10)} max="2100-12-31" />
          </label>
          <label className="skydive-field">
            <span>Age</span>
            <input maxLength={3} type="number" inputMode="numeric" name="age" min="1" max="120" />
          </label>
          <label className="skydive-field">
            <span>Weight (kg)</span>
            <input maxLength={3} type="number" inputMode="numeric" name="weight_kg" min="1" max="300" />
          </label>
          <label className="skydive-field skydive-field-full">
            <span>Message</span>
            <textarea maxLength={2000} name="message" rows="4" placeholder="What would you like to ask?"></textarea>
          </label>

          <label className="skydive-consent">
            <input type="checkbox" name="privacy_notice_acknowledged" required />
            <span>I understand that this form sends my enquiry and the details I enter to Syam through Web3Forms for delivery to his email. My personal contact details are not sent to the venues I select. This is an enquiry, not a booking. See the <a href="/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span>
          </label>

          <button type="submit" className="btn-fund skydive-submit" disabled={sending}>{sending ? "Sending..." : "Send skydiving enquiry"}</button>
          <p className="fmap-small">What is collected, why, who processes it, how long it is kept and how to have it corrected or erased is in the <a href="/privacy/">Privacy Policy</a>. Please do not send medical records, identity documents, card numbers or passwords.</p>
          {sending && <p className="skydive-sending" role="status">Sending your message. This can take up to a minute, so please do not send it twice.</p>}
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
  );
}
