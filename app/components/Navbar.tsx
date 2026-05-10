"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const WHATSAPP_URL =
  "https://wa.me/524422039953?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20servicios.";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Planes", href: "#planes" },
  { label: "Cotizador", href: "#cotizador" },
  { label: "Contacto", href: "#contacto" },
];

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.from(navRef.current, { y: -60, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.2 });
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(4,6,14,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,197,24,0.08)" : "none",
      }}
    >
      {/* Single row — always logo left, links center, CTA right on desktop */}
      <div className="max-w-7xl mx-auto px-5 xl:px-8" style={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <a href="#inicio" className="shrink-0 leading-none">
          <span
            className="font-orbitron font-black text-glow-gold"
            style={{ color: "#f5c518", fontSize: "1.25rem", letterSpacing: "0.12em" }}
          >
            AGENZEEK
          </span>
        </a>

        {/* Desktop nav links — hidden below lg */}
        <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-chakra text-xs uppercase tracking-widest transition-colors duration-200 relative group"
                style={{ color: "rgba(255,255,255,0.6)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f5c518")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: "#f5c518" }}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 rounded-full font-chakra font-semibold uppercase tracking-wider shrink-0 transition-all duration-300 hover:scale-105"
          style={{
            fontSize: "0.68rem",
            padding: "9px 18px",
            background: "linear-gradient(135deg, #f5c518, #e6b800)",
            color: "#04060e",
            boxShadow: "0 0 18px rgba(245,197,24,0.3)",
          }}
        >
          <WhatsAppIcon />
          WhatsApp
        </a>

        {/* Mobile / tablet burger */}
        <button
          className="lg:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-0.5 transition-all duration-300 origin-center"
              style={{
                width: i === 1 ? (menuOpen ? "0px" : "22px") : "22px",
                backgroundColor: "#f5c518",
                transform:
                  i === 0 && menuOpen ? "translateY(8px) rotate(45deg)" :
                  i === 2 && menuOpen ? "translateY(-8px) rotate(-45deg)" : "none",
                opacity: i === 1 && menuOpen ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "340px" : "0",
          background: "rgba(4,6,14,0.97)",
          backdropFilter: "blur(20px)",
          borderTop: menuOpen ? "1px solid rgba(245,197,24,0.07)" : "none",
        }}
      >
        <div className="px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-chakra text-sm uppercase tracking-wider py-1"
              style={{ color: "rgba(255,255,255,0.72)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-fit mt-1 px-5 py-3 rounded-full font-chakra text-sm font-semibold uppercase tracking-wider"
            style={{ background: "linear-gradient(135deg, #f5c518, #e6b800)", color: "#04060e" }}
            onClick={() => setMenuOpen(false)}
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
