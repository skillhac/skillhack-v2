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
  const openBook = () => {
    const el = bookBtnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      setBookPos({ left: Math.round(r.left + r.width / 2), top: Math.round(r.bottom + 8) });
    }
    setBookOpen(true);
  };
  const navbarRef = useRef(null);
  const hamburgerRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (navbarRef.current) {
        const scrolled = window.scrollY > 60;
        navbarRef.current.style.top = scrolled ? "6px" : "16px";
        navbarRef.current.classList.toggle("scrolled", scrolled);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
    <header id="navbar" ref={navbarRef}>
      <nav className="nav-inner">
        <Link href="/" className="nav-logo nav-logo-mobile" aria-label="Home"><img src="/images/let-him-fly-logo.webp" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link>
        <ul className="nav-links">
          <li><Link href="/skydive"><span className="nav-hit">Overcome your fear</span></Link></li>
          <li><Link href="/journey"><span className="nav-hit">My Journey</span></Link></li>
          <li className="nav-logo-item"><Link href="/" className="nav-logo" aria-label="Home"><img src="/images/let-him-fly-logo.webp" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link></li>
          <li><Link href={getSectionHref("#gallery")}><span className="nav-hit">Gallery</span></Link></li>
          <li><Link href="/news"><span className="nav-hit">News</span></Link></li>
          <li className="nav-pill-item book-wrap" onMouseEnter={openBook} onMouseLeave={() => setBookOpen(false)}>
            <button type="button" ref={bookBtnRef} className="btn-fund nav-act" aria-haspopup="menu" aria-expanded={bookOpen} onClick={() => (bookOpen ? setBookOpen(false) : openBook())}>Book Now</button>
            {bookOpen && bookPos && mounted && createPortal(
              <ul className="book-menu" role="menu" style={{ left: bookPos.left, top: bookPos.top }}>
                <li><Link href="/skydive" role="menuitem" onClick={() => setBookOpen(false)}>Skydiving</Link></li>
                <li><Link href="/skydive" role="menuitem" onClick={() => setBookOpen(false)}>Paragliding</Link></li>
                <li><Link href="/skydive" role="menuitem" onClick={() => setBookOpen(false)}>Scuba diving</Link></li>
                <li><Link href="/skydive" role="menuitem" onClick={() => setBookOpen(false)}>Speaker</Link></li>
              </ul>,
              document.body
            )}
          </li>
          <li className="nav-pill-item"><a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" className="btn-fund nav-act">Fuel my dream</a></li>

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
