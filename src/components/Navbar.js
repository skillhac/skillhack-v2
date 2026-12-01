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

  // Navigate on hover (desktop mouse only); touch keeps tap behavior
  const hoverNav = (href) => (e) => {
    if (e.pointerType === "mouse") router.push(href);
  };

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
      if (window.innerWidth <= 640 || nb.classList.contains("scrolled")) {
        pills.forEach((p) => (p.style.transition = ""));
        return;
      }
      const links = nb.querySelectorAll(".nav-links li");
      const targets = [links[0], links[2], links[4]];
      pills.forEach((p, i) => {
        const t = targets[i];
        if (!t) return;
        const a = p.getBoundingClientRect();
        const b = t.getBoundingClientRect();
        p.style.translate = `${Math.round(b.left + b.width / 2 - (a.left + a.width / 2))}px 0`;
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
      <nav className="nav-inner-2" aria-label="Actions">
        <Link href="/skydive" className="btn-fund nav2-pill" onPointerEnter={hoverNav("/skydive")}>
          For Your Fear
        </Link>
        <Link href="/speaking" className="btn-fund nav2-pill nav2-center" onPointerEnter={hoverNav("/speaking")}>
          Book Now
        </Link>
        <a
          href="https://buymeacoffee.com/skillhace"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-fund nav2-pill"
        >
          Fuel my dream
          <span className="fuel-tip" aria-hidden="true">
            <span className="fuel-tip-title">I want to inspire the world</span>
            <span className="fuel-tip-line">Told I had a 23% chance of survival, I&apos;m self-funding adaptive gear so any body can fly. Help me get to Munich 2027.</span>
          </span>
        </a>
      </nav>
      <nav className="nav-inner">
        <Link href="/" className="nav-logo nav-logo-mobile" aria-label="Home"><img src="/images/let-him-fly-logo.png" alt="Let Him Fly" className="nav-logo-badge" /></Link>
        <ul className="nav-links">
          <li><Link href="/learn" onPointerEnter={hoverNav("/learn")}>Learn with me</Link></li>
          <li><Link href="/journey" onPointerEnter={hoverNav("/journey")}>Journey</Link></li>
          <li className="nav-logo-item"><Link href="/" className="nav-logo" aria-label="Home" onPointerEnter={hoverNav("/")}><img src="/images/let-him-fly-logo.png" alt="Let Him Fly" className="nav-logo-badge" /></Link></li>
          <li><Link href={getSectionHref("#gallery")} onPointerEnter={hoverNav(getSectionHref("#gallery"))}>Gallery</Link></li>
          <li><Link href="/news" onPointerEnter={hoverNav("/news")}>News</Link></li>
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
          <li><Link href="/learn" onClick={closeMenu}>Learn with me</Link></li>
          <li><Link href="/journey" onClick={closeMenu}>Journey</Link></li>
          <li><Link href="/" onClick={closeMenu}>Home</Link></li>
          <li><Link href={getSectionHref("#gallery")} onClick={closeMenu}>Gallery</Link></li>
          <li><Link href="/news" onClick={closeMenu}>News</Link></li>
        </ul>
      </div>
    </header>
  );
}
