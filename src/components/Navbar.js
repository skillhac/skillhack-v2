"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import LangPicker from "@/components/LangPicker";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [bookPos, setBookPos] = useState(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const bookBtnRef = useRef(null);
  const bookMenuRef = useRef(null);
  const bookWrapRef = useRef(null);
  const bookCloseTimer = useRef(null);

  // The trigger and the menu are one region (his 14 Dec report: the menu vanished while he
  // moved the pointer down to an item). The menu is portalled to body because the bar clips
  // its overflow, so the two share open state through refs and a short close delay instead
  // of nesting: leaving either one starts a 400ms timer that the other one cancels.
  const placeBook = () => {
    const el = bookBtnRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setBookPos({ left: Math.round(r.left + r.width / 2), top: Math.round(r.bottom) });
  };
  const cancelBookClose = () => {
    if (bookCloseTimer.current) { clearTimeout(bookCloseTimer.current); bookCloseTimer.current = null; }
  };
  const bookOpenedAt = useRef(0);
  const openBook = () => {
    cancelBookClose();
    placeBook();
    bookOpenedAt.current = Date.now();
    setBookOpen(true);
  };
  const bookClosedAt = useRef(0);
  const closeBook = () => {
    cancelBookClose();
    bookClosedAt.current = Date.now();
    setBookOpen(false);
  };
  const scheduleBookClose = () => {
    cancelBookClose();
    bookCloseTimer.current = setTimeout(() => {
      bookCloseTimer.current = null;
      // Belt and braces: if the pointer is still on the trigger or the menu when the timer
      // fires, keep it open rather than relying on an enter event that may never arrive.
      const onTrigger = bookWrapRef.current && bookWrapRef.current.matches(":hover");
      const onMenu = bookMenuRef.current && bookMenuRef.current.matches(":hover");
      if (onTrigger || onMenu) return;
      setBookOpen(false);
    }, 400);
  };
  const bookLinks = () => (bookMenuRef.current ? Array.from(bookMenuRef.current.querySelectorAll("a")) : []);
  const focusBookLink = (i) => {
    const links = bookLinks();
    if (!links.length) return;
    const n = ((i % links.length) + links.length) % links.length;
    links[n].focus();
  };
  const onBookTriggerKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openBook();
      requestAnimationFrame(() => focusBookLink(0));
    } else if (e.key === "Escape") {
      closeBook();
    }
  };
  const onBookMenuKeyDown = (e) => {
    const links = bookLinks();
    const i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusBookLink(i + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusBookLink(i - 1); }
    else if (e.key === "Tab") { e.preventDefault(); focusBookLink(i + (e.shiftKey ? -1 : 1)); }
    else if (e.key === "Escape") { e.preventDefault(); closeBook(); if (bookBtnRef.current) bookBtnRef.current.focus(); }
    else if (e.key === "Home") { e.preventDefault(); focusBookLink(0); }
    else if (e.key === "End") { e.preventDefault(); focusBookLink(links.length - 1); }
  };

  useEffect(() => {
    if (!bookOpen) return;
    const onDocDown = (e) => {
      const inTrigger = bookWrapRef.current && bookWrapRef.current.contains(e.target);
      const inMenu = bookMenuRef.current && bookMenuRef.current.contains(e.target);
      if (!inTrigger && !inMenu) closeBook();
    };
    const onScroll = () => placeBook();
    document.addEventListener("pointerdown", onDocDown, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onDocDown, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [bookOpen]);

  useEffect(() => () => cancelBookClose(), []);
  const navbarRef = useRef(null);
  const hamburgerRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // He asked for the bar to go away while scrolling up and come back when scrolling
    // down or when the cursor moves near the top of the window.
    let lastY = window.scrollY;
    const handleScroll = () => {
      const nb = navbarRef.current;
      if (!nb) return;
      const y = window.scrollY;
      const scrolled = y > 60;
      nb.classList.toggle("scrolled", scrolled);
      // scrolling up hides the bar, scrolling down brings it back
      if (y > 140 && y < lastY - 6) {
        nb.style.top = "-180px";
      } else if (y > lastY + 6 || y <= 140) {
        nb.style.top = scrolled ? "6px" : "16px";
      }
      lastY = y;
    };
    const handleMove = (e) => {
      const nb = navbarRef.current;
      if (nb && e.clientY < 90) nb.style.top = window.scrollY > 60 ? "6px" : "16px";
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  // Line the three action pills up with the links bar below:
  // For Your Fear over "Learn with me", Book Now over the logo, Fuel my dream over "News".
  useEffect(() => {
    const align = () => {
      const nb = navbarRef.current;
      if (!nb) return;
      const pills = nb.querySelectorAll(".nav2-pill");
      pills.forEach((p) => { p.style.transition = "none"; p.style.translate = ""; });
      if (pills.length < 3) return;
      const flat = window.innerWidth <= 640 || nb.classList.contains("scrolled");
      const links = nb.querySelectorAll(".nav-links li");
      const r = [...pills].map((p) => p.getBoundingClientRect());
      let cx, gap;
      if (flat) {
        // sticky / phone bar: Book Now sits dead centre of the bar, equal gaps either side
        const row = pills[0].parentElement.getBoundingClientRect();
        // Long translations can make the pills wider than the bar: leave them to flex-wrap instead of translating them off screen.
        if (r[0].width + r[1].width + r[2].width + 16 > row.width) return;
        cx = row.left + row.width / 2;
        gap = Math.max(4, Math.round(((r[1].left - r[0].right) + (r[2].left - r[1].right)) / 2));
      } else {
        const lg = links[2].getBoundingClientRect();
        cx = lg.left + lg.width / 2;
        const l0 = links[0].getBoundingClientRect();
        const l4 = links[4].getBoundingClientRect();
        gap = Math.max(16, Math.round(((cx - (l0.left + l0.width / 2) - r[0].width / 2 - r[1].width / 2) + ((l4.left + l4.width / 2) - cx - r[2].width / 2 - r[1].width / 2)) / 2));
      }
      const want = [cx - r[1].width / 2 - gap - r[0].width / 2, cx, cx + r[1].width / 2 + gap + r[2].width / 2];
      pills.forEach((p, i) => {
        p.style.translate = `${Math.round(want[i] - (r[i].left + r[i].width / 2))}px 0`;
      });
      void nb.offsetWidth;
      pills.forEach((p) => (p.style.transition = ""));
    };
    align();
    const timers = [400, 1200, 2500].map((ms) => setTimeout(align, ms));
    window.addEventListener("load", align);
    window.addEventListener("resize", align);
    window.addEventListener("scroll", align, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(align);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", align);
      window.removeEventListener("resize", align);
      window.removeEventListener("scroll", align);
    };
  }, [pathname]);

  // With the phone menu open, keep the action pills below the menu list instead of over it.
  useEffect(() => {
    const nb = navbarRef.current;
    if (!nb) return;
    const row = nb.querySelector(".nav-inner-2");
    const panel = nb.querySelector(".nav-mobile");
    if (!row || !panel) return;
    const apply = () => {
      row.style.marginTop = "";
      if (!mobileOpen) return;
      const need = panel.getBoundingClientRect().bottom - row.getBoundingClientRect().top + 24;
      if (need > 0 && need < 600) row.style.marginTop = Math.round(need) + "px";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => { window.removeEventListener("resize", apply); row.style.marginTop = ""; };
  }, [mobileOpen]);

  const toggleMenu = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMobileOpen(false);
  };

  // Helper function to build correct section links depending on current route
  const getSectionHref = (hash) => pathname === "/" ? hash : `/${hash}`;

  return (
    <header id="navbar" ref={navbarRef} translate="no" className="notranslate">
      <nav className="nav-inner">
        <Link href="/" className="nav-logo nav-logo-mobile" aria-label="Home"><img src="/images/bird-logo-128.png" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link>
        <ul className="nav-links">
          <li><Link href="/skydive"><span className="nav-hit">Overcome your fear</span></Link></li>
          <li><Link href="/journey"><span className="nav-hit">My Journey</span></Link></li>
          <li className="nav-logo-item"><Link href="/" className="nav-logo" aria-label="Home"><img src="/images/bird-logo-128.png" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link></li>
          <li><Link href={getSectionHref("#gallery")}><span className="nav-hit">Gallery</span></Link></li>
          <li><Link href="/news"><span className="nav-hit">News</span></Link></li>
          <li
            className="nav-pill-item book-wrap"
            ref={bookWrapRef}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") openBook(); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") scheduleBookClose(); }}
            onBlur={(e) => {
              const to = e.relatedTarget;
              const inside = (bookWrapRef.current && bookWrapRef.current.contains(to)) || (bookMenuRef.current && bookMenuRef.current.contains(to));
              if (!inside) scheduleBookClose();
            }}
          >
            <button type="button" ref={bookBtnRef} className="btn-fund nav-act" aria-haspopup="menu" aria-expanded={bookOpen} onKeyDown={onBookTriggerKeyDown} onFocus={() => {
                // Escape closes and puts focus back on the trigger; that focus must not reopen it.
                if (Date.now() - bookClosedAt.current < 300) return;
                openBook();
              }} onClick={() => {
                // A tap or a Tab focus opens it first; that same gesture's click must not close it again.
                if (bookOpen && Date.now() - bookOpenedAt.current < 400) return;
                if (bookOpen) closeBook(); else openBook();
              }}>Book Now</button>
            {bookOpen && bookPos && mounted && createPortal(
              <ul
                className="book-menu"
                role="menu"
                ref={bookMenuRef}
                style={{ left: bookPos.left, top: bookPos.top }}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") cancelBookClose(); }}
                onPointerLeave={(e) => { if (e.pointerType === "mouse") scheduleBookClose(); }}
                onKeyDown={onBookMenuKeyDown}
              >
                <li><Link href="/speaking" role="menuitem" onClick={() => closeBook()}>Storytelling</Link></li>
                <li><Link href="/skydive" role="menuitem" onClick={() => closeBook()}>Skydiving</Link></li>
                <li><Link href="/paragliding" role="menuitem" onClick={() => closeBook()}>Paragliding</Link></li>
                <li><Link href="/scuba" role="menuitem" onClick={() => closeBook()}>Scuba diving</Link></li>
              </ul>,
              document.body
            )}
          </li>
          <li className="nav-pill-item fuel-wrap"><a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" className="btn-fund nav-act">Fuel my dream<span className="fuel-hover" aria-hidden="true"><strong>I want to inspire the whole world</strong><em>This is the purpose of my life: for a child born tomorrow with these conditions, I become a hope.</em></span></a></li>

          <li className="nav-pill-item nav-lang-item"><LangPicker /></li>
        </ul>
        <button
          className="hamburger"
          id="hamburger"
          aria-label="Toggle menu"
          onClick={toggleMenu}
          ref={hamburgerRef}
        >
          <span style={mobileOpen ? { transform: "rotate(45deg) translate(5px, 5px)" } : {}}></span>
          <span style={mobileOpen ? { opacity: 0 } : {}}></span>
          <span style={mobileOpen ? { transform: "rotate(-45deg) translate(5px, -5px)" } : {}}></span>
        </button>
      </nav>
      <div className={`nav-mobile${mobileOpen ? " open" : ""}`} id="navMobile">
        <ul>
          <li><Link href="/skydive" onClick={closeMenu}><span className="nav-hit">Overcome your fear</span></Link></li>
          <li><Link href="/journey" onClick={closeMenu}><span className="nav-hit">My Journey</span></Link></li>
          <li><Link href="/" onClick={closeMenu}><span className="nav-hit">Home</span></Link></li>
          <li><Link href={getSectionHref("#gallery")} onClick={closeMenu}><span className="nav-hit">Gallery</span></Link></li>
          <li><Link href="/news" onClick={closeMenu}><span className="nav-hit">News</span></Link></li>
          <li><Link href="/skydive" onClick={closeMenu}><span className="nav-hit">Book Now</span></Link></li>
          <li><a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" onClick={closeMenu}><span className="nav-hit">Fuel my dream</span></a></li>
          <li><a href="https://chat.whatsapp.com/CTjCYaXfQIv1XkwgEBMyt2" target="_blank" rel="noopener noreferrer" onClick={closeMenu}><span className="nav-hit">WhatsApp</span></a></li>
        </ul>
      </div>
    </header>
  );
}
