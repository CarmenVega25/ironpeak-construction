"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Logo = () => (
  <Link href="/" className="flex items-center gap-3">
    <div
      className="w-[42px] h-[42px] bg-red flex items-center justify-center flex-shrink-0"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)" }}
    >
      <span className="font-display text-[1.3rem] text-white leading-none">IP</span>
    </div>
    <div className="leading-[1.1]">
      <strong className="block font-display text-[1.05rem] tracking-[0.06em] text-white">
        IronPeak
      </strong>
      <small className="text-[0.62rem] font-medium tracking-[0.12em] uppercase text-white/50">
        Construction Group
      </small>
    </div>
  </Link>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#process", label: "Process" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-300 ${
          scrolled ? "bg-black shadow-[0_2px_20px_rgba(0,0,0,0.4)]" : ""
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
          <Logo />
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => (
              <li key={l.href}>
                
                <a href={l.href}
                  className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-white/75 hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          
            <a href="tel:4085550198"
            className="hidden md:block text-[0.78rem] font-semibold tracking-[0.1em] uppercase text-white bg-red px-5 py-[0.65rem] hover:bg-red-dark transition-colors"
          >
            (408) 555-0198
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed top-20 left-0 right-0 bg-black z-40 border-t border-white/10 px-6 py-4 flex flex-col gap-0 md:hidden">
          {navLinks.map((l) => (
            
            <a key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-4 text-[0.85rem] font-medium tracking-[0.1em] uppercase text-white/70 hover:text-white border-b border-white/[0.06]"
            >
              {l.label}
            </a>
          ))}
          
            <a href="tel:4085550198"
            className="mt-5 btn-primary justify-center text-center"
          >
            (408) 555-0198
          </a>
        </div>
      )}
    </>
  );
}