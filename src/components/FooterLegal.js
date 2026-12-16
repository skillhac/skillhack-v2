"use client";
import { useState } from "react";
import { TermsBody, PrivacyBody, RiskBody, RefundBody } from "@/components/LegalBodies";

const ITEMS = [
  { key: "copy", label: "\u00A9 2026 Syam Kumar S S. All rights reserved.", href: null },
  { key: "terms", label: "Terms and Conditions", href: "/terms/", Body: TermsBody },
  { key: "privacy", label: "Privacy Policy", href: "/privacy/", Body: PrivacyBody },
  { key: "risk", label: "Risk and Medical Notice", href: "/skydiving-risk/", Body: RiskBody },
  { key: "refund", label: "Refund and Return Policy", href: "/refund-and-return/", Body: RefundBody },
];

export default function FooterLegal() {
  const [open, setOpen] = useState(null);
  const active = ITEMS.find((i) => i.key === open);
  return (
    <div className="footer-legal" onMouseLeave={() => setOpen(null)}>
      <div className="footer-bottom-bar">
        {ITEMS.map((i) =>
          i.href ? (
            <a
              key={i.key}
              href={i.href}
              className="footer-terms-link"
              aria-expanded={open === i.key}
              onMouseEnter={() => setOpen(i.key)}
              onClick={(e) => {
                // Touch devices: first tap opens the panel, tapping again follows the link.
                if (open !== i.key && window.matchMedia("(hover: none), (pointer: coarse)").matches) {
                  e.preventDefault();
                  setOpen(i.key);
                }
              }}
            >
              {i.label}
            </a>
          ) : (
            <p key={i.key} className="footer-copy" onMouseEnter={() => setOpen(null)}>{i.label}</p>
          )
        )}
      </div>
      {active && active.Body && (
        <div className="footer-legal-panel" role="region" aria-label={active.label}>
          <div className="footer-legal-panel-head">
            <strong>{active.label}</strong>
            <span>
              <a href={active.href} className="footer-terms-link">Open page</a>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close">Close</button>
            </span>
          </div>
          <div className="footer-legal-scroll"><active.Body /></div>
        </div>
      )}
    </div>
  );
}
