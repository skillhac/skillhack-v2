"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

// The nav's Book Now pill. On a pointer device hovering it opens a small menu with the
// four things a visitor can book; clicking still goes to /speaking. On a touch screen the
// first tap opens the menu instead of navigating. Ported from the live build.
const ITEMS = [
  { label: "Storytelling", href: "/speaking/" },
  { label: "Skydiving", href: "/skydive/" },
  { label: "Paragliding", href: "/skydive/#paragliding" },
  { label: "Scuba diving", href: "/skydive/#scuba" },
];

export default function NavBookNow() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [box, setBox] = useState({ top: 0, left: 0, width: 220 });
  const btn = useRef(null);
  const timer = useRef(null);
  const wasKeyboard = useRef(false);

  useEffect(() => setMounted(true), []);

  const place = useCallback(() => {
    const el = btn.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const width = Math.max(210, Math.round(r.width + 96));
    const left = Math.min(Math.max(12, r.right - width), window.innerWidth - width - 12);
    const nav = document.getElementById("navbar");
    const navBottom = nav ? nav.getBoundingClientRect().bottom : r.bottom;
    setBox({ top: Math.round(Math.max(r.bottom + 10, navBottom + 8)), left: Math.round(left), width });
  }, []);

  const show = useCallback(() => {
    window.clearTimeout(timer.current);
    place();
    setOpen(true);
  }, [place]);

  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 220);
  }, []);

  useEffect(() => {
    if (!open) return;
    const scroll = () => setOpen(false);
    const resize = () => place();
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        wasKeyboard.current = true;
        if (btn.current) btn.current.focus();
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const items = [...document.querySelectorAll(".booknow-item")];
      if (!items.length) return;
      e.preventDefault();
      const at = items.indexOf(document.activeElement);
      const next = e.key === "ArrowDown" ? (at + 1) % items.length : at <= 0 ? items.length - 1 : at - 1;
      items[next].focus();
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("keydown", key);
    };
  }, [open, place]);

  return (
    <>
      <Link
        href="/speaking"
        className="btn-fund nav-act"
        ref={btn}
        aria-haspopup="true"
        aria-expanded={open}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={() => {
          if (wasKeyboard.current) {
            wasKeyboard.current = false;
            return;
          }
          show();
        }}
        onClick={(e) => {
          if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
            e.preventDefault();
            if (open) setOpen(false);
            else show();
          }
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          show();
          window.setTimeout(() => {
            const items = [...document.querySelectorAll(".booknow-item")];
            const target = e.key === "ArrowDown" ? items[0] : items[items.length - 1];
            if (target) target.focus();
          }, 30);
        }}
      >
        Book Now
      </Link>
      {mounted && open &&
        createPortal(
          <div
            className="booknow-panel"
            role="menu"
            aria-label="Book Now"
            style={{ top: box.top, left: box.left, width: box.width }}
            onMouseEnter={show}
            onMouseLeave={hide}
          >
            {ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                role="menuitem"
                className="booknow-item"
                onClick={(e) => {
                  const [path, hash] = item.href.split("#");
                  if (hash && path === window.location.pathname) {
                    e.preventDefault();
                    window.location.hash = "#" + hash;
                  }
                  setOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
