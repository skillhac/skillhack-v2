"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navbarRef = useRef(null);
  const hamburgerRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  // The four actions leave the bar on scroll and pin to the right edge as one
  // vertical stack, in this order: globe, Fuel my dream, Book Now, home logo.
  // They slide sideways out of the nav and slide back in when you scroll up.
  useEffect(() => {
    const GAP = 10;
    const cluster = (on) => {
      const nb = navbarRef.current;
      if (!nb) return;
      const pills = [...nb.querySelectorAll(".nav-act")];
      const book = pills.find((p) => /book now/i.test(p.textContent));
      const fuel = pills.find((p) => /fuel/i.test(p.textContent));
      const logos = [...nb.querySelectorAll(".nav-links .nav-logo, .nav-logo-mobile")];
      const logo = logos.find((l) => l.getBoundingClientRect().width > 0);
      const items = [fuel, book, logo].filter(Boolean);
      const clear = () => {
        pills.forEach((p) => { p.style.transition = "none"; p.style.translate = ""; p.classList.remove("nav-cluster"); });
        void nb.offsetWidth;
        pills.forEach((p) => { p.style.transition = ""; });
        window.__skCluster = null;
      };
      if (!on) { clear(); window.dispatchEvent(new Event("scroll")); return; }
      clear();
      const rects = items.map((el) => el.getBoundingClientRect());
      if (!rects.length) return;
      const wide = Math.max(...rects.map((r) => r.width));
      const right = Math.max(6, Math.round(window.innerWidth - 12 - wide));
      const total = rects.reduce((a, r) => a + r.height, 0) + GAP * items.length;
      const top = Math.max(70, Math.round((window.innerHeight - total) / 2));
      let y = top;
      items.forEach((el, i) => {
        const r = rects[i];
        el.classList.add("nav-cluster");
        el.style.transition = "translate 0.42s cubic-bezier(0.2, 0.8, 0.2, 1)";
        el.style.translate = `${Math.round(right - r.left)}px ${Math.round(y - r.top)}px`;
        y += r.height + GAP;
      });
      window.__skCluster = { top, right };
      window.dispatchEvent(new Event("scroll"));
    };
    let wasScrolled = null;
    const handleScroll = () => {
      if (!navbarRef.current) return;
      const scrolled = window.scrollY > 60;
      navbarRef.current.style.top = scrolled ? "6px" : "16px";
      navbarRef.current.classList.toggle("scrolled", scrolled);
      if (scrolled !== wasScrolled) { wasScrolled = scrolled; cluster(scrolled); }
    };
    const onResize = () => { if (wasScrolled) cluster(true); };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", onResize);
      cluster(false);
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
    <header id="navbar" ref={navbarRef}>
      <nav className="nav-inner">
        <Link href="/" className="nav-logo nav-logo-mobile" aria-label="Home"><img src="/images/let-him-fly-logo.webp" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link>
        <ul className="nav-links">
          <li><Link href="/skydive"><span className="nav-hit">Overcome your fear</span></Link></li>
          <li><Link href="/journey"><span className="nav-hit">My Journey</span></Link></li>
          <li className="nav-logo-item"><Link href="/" className="nav-logo" aria-label="Home"><img src="/images/let-him-fly-logo.webp" alt="Let Him Fly" className="nav-logo-badge nav-hit" /></Link></li>
          <li><Link href={getSectionHref("#gallery")}><span className="nav-hit">Gallery</span></Link></li>
          <li><Link href="/news"><span className="nav-hit">News</span></Link></li>
          <li className="nav-pill-item"><Link href="/speaking" className="btn-fund nav-act">Book Now</Link></li>
          <li className="nav-pill-item"><a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" className="btn-fund nav-act">Fuel my dream</a></li>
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
          <li><Link href="/speaking" onClick={closeMenu}><span className="nav-hit">Book Now</span></Link></li>
          <li><a href="https://buymeacoffee.com/skillhace" target="_blank" rel="noopener noreferrer" onClick={closeMenu}><span className="nav-hit">Fuel my dream</span></a></li>
        </ul>
      </div>
    </header>
  );
}
