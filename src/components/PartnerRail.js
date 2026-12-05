"use client";
import { useState } from "react";
import { BENEFITS, VISIBILITY, EXPECTED } from "@/lib/partnerBenefits";

const keyFor = { "Official endorsements": "Official endorsement", "Prosthetics and engineering partners": "Prosthetic engineering partners", "Foundations and charities": "Foundations and CSR partners", "Medical and research partners": "Medical research partners" };

export default function PartnerRail({ groups }) {
  const [open, setOpen] = useState(null);
  const sel = open !== null ? groups[open] : null;
  const b = sel ? BENEFITS.find((x) => x[0] === (keyFor[sel[0]] || sel[0])) : null;
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const chip = (g, i, hidden) => (
    <button
      key={(hidden ? "h" : "v") + i}
      type="button"
      className={"partner-chip" + (open === i ? " is-open" : "")}
      onClick={() => setOpen(open === i ? null : i)}
      aria-expanded={open === i}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden ? "true" : undefined}
    >
      <span className="partner-chip-title">{g[0]}</span>
      <span className="partner-chip-desc">{g[1]}</span>
      <span className="partner-chip-logos">{[0, 1, 2].map((k) => <span key={k}>Logo space</span>)}</span>
      <span className="partner-chip-more">{BENEFITS.some((x) => x[0] === (keyFor[g[0]] || g[0])) ? "In return" : "\u00a0"}</span>
    </button>
  );
  return (
    <div className="partner-rail-wrap">
      <div className={"partner-rail" + (open !== null ? " paused" : "")} aria-label="Partner types">
        <div className="partner-track">
          {groups.map((g, i) => chip(g, i, false))}
          {groups.map((g, i) => chip(g, i, true))}
        </div>
      </div>
      {sel && (
        <div className="partner-panel" role="region" aria-live="polite" aria-label={sel[0] + " in return"}>
          <button type="button" className="partner-panel-close" onClick={() => setOpen(null)} aria-label="Close">Close</button>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: '#000000' }}>{sel[0]}</h3>
          {b ? (
            <>
              <p style={{ margin: '0 0 0.2rem', fontWeight: 700, color: '#000000' }}>In return</p>
              <p style={{ margin: '0 0 0.6rem', fontWeight: 600, color: '#000000' }}>{cap(b[2].replace(/^In return: /, ''))}</p>
              <p style={{ margin: '0 0 0.6rem' }}>{b[1]}</p>
              <p style={{ margin: '0 0 0.25rem', fontWeight: 700, color: '#000000' }}>Visibility so far</p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{VISIBILITY[b[0]].map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
              <p style={{ margin: '0.6rem 0 0.25rem', fontWeight: 700, color: '#000000' }}>Expected visibility (an estimate, not a promise)</p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>{EXPECTED[b[0]].map((v) => <li key={v} style={{ marginBottom: '0.25rem' }}>{v}</li>)}</ul>
            </>
          ) : (
            <p style={{ margin: 0 }}>{sel[1]}</p>
          )}
        </div>
      )}
    </div>
  );
}
