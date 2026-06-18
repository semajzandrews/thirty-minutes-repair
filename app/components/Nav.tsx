"use client";

import { useEffect, useState } from "react";
import StopwatchMark from "./StopwatchMark";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#top" className="brand" aria-label="30 Minutes Repair home">
        <StopwatchMark className="brand-badge" />
        <span className="brand-name">
          30 <span>Minutes</span> Repair
        </span>
      </a>
      <div className="nav-links">
        <a href="#repairs">Repairs</a>
        <a href="#how">The 30</a>
        <a href="#visit">Visit</a>
      </div>
      <a href="tel:+19733300063" className="btn btn-primary" style={{ minHeight: 44, padding: "0 20px" }}>
        Call now
      </a>
    </nav>
  );
}
