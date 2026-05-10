"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import FuturisticBg from "./FuturisticBg";

const WHATSAPP_BASE =
  "https://wa.me/524422039953?text=Hola%2C%20me%20interesa%20el%20";

const plans = [
  {
    name: "Plan A",
    price: 6000,
    color: "#00c8ff",
    highlight: false,
    tagline: "Perfecto para iniciar",
    features: [
      "Gestión de campañas en Meta e Instagram",
      "Segmentación geográfica y por intereses",
      "Optimización diaria de pauta",
      "Reportes mensuales de rendimiento",
      "Soporte por WhatsApp",
      "Dashboard de métricas en tiempo real",
    ],
    notIncluded: ["Videos con VFX IA", "Fotografía profesional", "Account manager dedicado"],
    ctaText: "Plan A",
  },
  {
    name: "Plan B",
    price: 8000,
    color: "#f5c518",
    highlight: true,
    tagline: "El más popular",
    badge: "MÁS POPULAR",
    features: [
      "Gestión de campañas en Meta e Instagram",
      "4 videos grabados y producidos con VFX IA",
      "Sesión fotográfica profesional",
      "Segmentación avanzada por intereses",
      "Reportes semanales detallados",
      "Soporte prioritario",
      "Dashboard en tiempo real",
      "A/B Testing de creativos",
    ],
    notIncluded: ["Account manager dedicado"],
    ctaText: "Plan B",
  },
  {
    name: "Plan C",
    price: 19000,
    color: "#f5c518",
    highlight: false,
    tagline: "Domina el mercado",
    badge: "FULL SERVICE",
    features: [
      "Todo lo del Plan B",
      "8+ videos con VFX IA nivel broadcast",
      "Fotografía profesional mensual",
      "Account manager dedicado",
      "Estrategia digital 360°",
      "SEO local para propiedades",
      "Reportes personalizados",
      "Reuniones estratégicas semanales",
      "Soporte 24/7",
    ],
    notIncluded: [],
    ctaText: "Plan C",
  },
];

function PlanCard({ plan, index }: { plan: typeof plans[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 12;
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -12;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
    });
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl p-8 h-full flex flex-col"
        style={{
          background: plan.highlight
            ? "linear-gradient(145deg, rgba(245,197,24,0.08) 0%, rgba(4,6,14,0.9) 100%)"
            : "rgba(255,255,255,0.03)",
          border: plan.highlight
            ? "1px solid rgba(245,197,24,0.4)"
            : "1px solid rgba(255,255,255,0.08)",
          boxShadow: plan.highlight
            ? "0 0 40px rgba(245,197,24,0.15), 0 20px 60px rgba(0,0,0,0.5)"
            : "0 20px 60px rgba(0,0,0,0.3)",
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 && tilt.y === 0 ? "none" : "transform 0.1s ease-out",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Badge */}
        {plan.badge && (
          <div
            className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full font-chakra text-xs font-bold tracking-widest whitespace-nowrap"
            style={{
              background: plan.highlight
                ? "linear-gradient(135deg, #f5c518, #e6b800)"
                : "rgba(0,200,255,0.15)",
              color: plan.highlight ? "#04060e" : "#00c8ff",
              border: plan.highlight ? "none" : "1px solid rgba(0,200,255,0.3)",
            }}
          >
            {plan.badge}
          </div>
        )}

        {/* Inner content lifted */}
        <div style={{ transform: "translateZ(30px)" }}>
          {/* Plan name */}
          <div className="mb-2">
            <span
              className="font-chakra text-xs uppercase tracking-widest"
              style={{ color: plan.color + "99" }}
            >
              {plan.tagline}
            </span>
          </div>
          <h3
            className="font-orbitron text-2xl font-black mb-1"
            style={{ color: "#ffffff" }}
          >
            {plan.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-1 my-6 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <span
              className="font-orbitron text-5xl font-black"
              style={{ color: plan.color }}
            >
              ${plan.price.toLocaleString("es-MX")}
            </span>
            <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              MXN/mes
            </span>
          </div>

          {/* Features */}
          <ul className="flex flex-col gap-3 flex-1 mb-8">
            {plan.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="mt-0.5 shrink-0"
                >
                  <circle cx="8" cy="8" r="7" fill={plan.color + "20"} stroke={plan.color + "60"} strokeWidth="1" />
                  <path d="M5 8l2 2 4-4" stroke={plan.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                  {f}
                </span>
              </li>
            ))}
            {plan.notIncluded.map((f, i) => (
              <li key={`no-${i}`} className="flex items-start gap-3 opacity-35">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                  <circle cx="8" cy="8" r="7" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <path d="M5.5 10.5l5-5M10.5 10.5l-5-5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {f}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href={`${WHATSAPP_BASE}${encodeURIComponent(plan.name)}%20de%20AgenZeek%20%24${plan.price.toLocaleString("es-MX")}%20MXN%2Fmes`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-4 rounded-2xl font-chakra font-semibold text-sm uppercase tracking-wider text-center transition-all duration-300 hover:scale-105"
            style={
              plan.highlight
                ? {
                    background: "linear-gradient(135deg, #f5c518, #e6b800)",
                    color: "#04060e",
                    boxShadow: "0 0 30px rgba(245,197,24,0.4)",
                  }
                : {
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#ffffff",
                  }
            }
          >
            Quiero el {plan.ctaText}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function PlansSection() {
  return (
    <section
      id="planes"
      className="relative py-28 px-6"
      style={{ background: "linear-gradient(180deg, #060a18 0%, #04060e 100%)" }}
    >
      <FuturisticBg variant="mixed" intensity="low" />
      <div className="absolute inset-0 bg-grid opacity-8" />

      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(245,197,24,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
            style={{ color: "#00c8ff" }}
          >
            ★ Planes & Precios ★
          </span>
          <h2
            className="font-orbitron text-4xl md:text-5xl font-black mb-4"
            style={{ color: "#ffffff" }}
          >
            Elige tu{" "}
            <span className="gradient-text-gold">plan ideal</span>
          </h2>
          <p
            className="font-chakra text-lg max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Inversión mensual con resultados medibles. Sin contratos de largo plazo.
          </p>
        </motion.div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-10 font-chakra text-sm"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          * Todos los precios son en MXN. Sin contratos forzosos. Cancela cuando quieras.
        </motion.p>
      </div>
    </section>
  );
}
