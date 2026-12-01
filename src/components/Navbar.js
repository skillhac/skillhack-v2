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
        navbarRef.current.style.top = window.scrollY > 60 ? "6px" : "16px";
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        <Link href="/" className="nav-logo nav-logo-mobile" aria-label="Home"><img src="/images/let-him-fly-logo.png" alt="Let Him Fly" className="nav-logo-badge" /></Link>
        <ul className="nav-links">
          <li><Link href="/learn" onPointerEnter={hoverNav("/learn")}>Learn</Link></li>
          <li><Link href="/journey" onPointerEnter={hoverNav("/journey")}>Journey</Link></li>
          <li className="nav-logo-item"><Link href="/" className="nav-logo" aria-label="Home" onPointerEnter={hoverNav("/")}><img src="/images/let-him-fly-logo.png" alt="Let Him Fly" className="nav-logo-badge" /></Link></li>
          <li><Link href={getSectionHref("#gallery")} onPointerEnter={hoverNav(getSectionHref("#gallery"))}>Gallery</Link></li>
          <li><Link href="/news" onPointerEnter={hoverNav("/news")}>News</Link></li>
        </ul>
        <Link href="/skydive" className="btn-fund nav-cta nav-learn" onPointerEnter={hoverNav("/skydive")}>
          Overcome Instinctive Fear
        </Link>
        <a 
          href="https://buymeacoffee.com/skillhace" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-fund nav-cta"
        >
          Fuel my dream
        </a>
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
          <li><Link href="/" onClick={closeMenu}>Home</Link></li>
          <li><Link href="/learn" onClick={closeMenu}>Learn</Link></li>
          <li><Link href="/skydive" onClick={closeMenu}>Overcome Instinctive Fear</Link></li>
          <li><Link href="/journey" onClick={closeMenu}>Journey</Link></li>
          <li><Link href={getSectionHref("#gallery")} onClick={closeMenu}>Gallery</Link></li>
          <li><Link href="/news" onClick={closeMenu}>News</Link></li>
          <li>
            <a 
              href="https://buymeacoffee.com/skillhace" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-fund" 
              onClick={closeMenu}
            >
              Fuel my dream
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
