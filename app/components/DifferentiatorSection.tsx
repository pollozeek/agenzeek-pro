"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

const features = [
  { icon: "🎬", title: "VFX Cinematográfico", desc: "Usamos IA para insertar efectos visuales profesionales que antes costaban miles de dólares de post-producción." },
  { icon: "✨", title: "Motion Graphics IA", desc: "Textos animados, transiciones y overlays de nivel broadcast generados y compuestos por IA en minutos." },
  { icon: "🎨", title: "Color Grading Pro", desc: "Gradación de color cinematográfica automática que hace que cada propiedad luzca de lujo." },
  { icon: "🚀", title: "Entrega en 24-48h", desc: "Sin semanas de espera en post-producción. IA que trabaja 24/7 para entregar resultados rápidos." },
];

/* ── Pollo SVG con gafas de sol ── */
function PolloZeek({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Glow behind */}
      <circle cx="60" cy="68" r="38" fill="url(#polloGlow)" />
      {/* Comb */}
      <path d="M44 35 Q48 22 53 30 Q58 18 63 30 Q68 22 72 35" fill="#ff5e3a" />
      {/* Head/body */}
      <circle cx="60" cy="68" r="34" fill="#f5c518" />
      {/* Wing left */}
      <ellipse cx="30" cy="78" rx="12" ry="8" fill="#e6b800" transform="rotate(-20 30 78)" />
      {/* Wing right */}
      <ellipse cx="90" cy="78" rx="12" ry="8" fill="#e6b800" transform="rotate(20 90 78)" />
      {/* Beak */}
      <path d="M52 76 L60 84 L68 76" fill="#ff8c00" />
      {/* Left lens */}
      <rect x="30" y="58" width="22" height="14" rx="6" fill="#111827" />
      {/* Right lens */}
      <rect x="68" y="58" width="22" height="14" rx="6" fill="#111827" />
      {/* Bridge */}
      <rect x="52" y="63" width="16" height="3" rx="1.5" fill="#f5c518" />
      {/* Arm left */}
      <path d="M30 65 Q22 62 18 66" stroke="#f5c518" strokeWidth="2" strokeLinecap="round" />
      {/* Arm right */}
      <path d="M90 65 Q98 62 102 66" stroke="#f5c518" strokeWidth="2" strokeLinecap="round" />
      {/* Lens shine left */}
      <ellipse cx="37" cy="62" rx="4" ry="3" fill="rgba(255,255,255,0.18)" />
      {/* Lens shine right */}
      <ellipse cx="75" cy="62" rx="4" ry="3" fill="rgba(255,255,255,0.18)" />
      {/* Cool star glint */}
      <path d="M96 50 L97.5 53 L101 53 L98.5 55 L99.5 59 L96 57 L92.5 59 L93.5 55 L91 53 L94.5 53 Z" fill="#f5c518" opacity="0.8" />
      <defs>
        <radialGradient id="polloGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5c518" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ── Orbiting particle ── */
function OrbitParticle({ radius, duration, delay, size, color }: {
  radius: number; duration: number; delay: number; size: number; color: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: `0 0 ${size * 3}px ${color}`,
        top: "50%",
        left: "50%",
        marginTop: -size / 2,
        marginLeft: -size / 2,
      }}
      animate={{
        x: [radius, 0, -radius, 0, radius],
        y: [0, -radius, 0, radius, 0],
      }}
      transition={{ duration, repeat: Infinity, ease: "linear", delay }}
    />
  );
}

export default function DifferentiatorSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const ring3Ref = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (ring1Ref.current) {
      gsap.to(ring1Ref.current, { rotation: 360, duration: 12, repeat: -1, ease: "none" });
    }
    if (ring2Ref.current) {
      gsap.to(ring2Ref.current, { rotation: -360, duration: 18, repeat: -1, ease: "none" });
    }
    if (ring3Ref.current) {
      gsap.to(ring3Ref.current, { rotation: 360, duration: 28, repeat: -1, ease: "none" });
    }
    if (coreRef.current) {
      gsap.to(coreRef.current, {
        boxShadow: "0 0 60px rgba(245,197,24,0.5), 0 0 120px rgba(245,197,24,0.2)",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, []);

  return (
    <section
      id="diferenciador"
      ref={sectionRef}
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #060a18 0%, #04060e 50%, #060a18 100%)" }}
    >
      {/* Background radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,197,24,0.05) 0%, transparent 65%)" }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: VISUAL ── */}
          <div className="relative flex items-center justify-center order-2 lg:order-1" style={{ height: 480 }}>

            {/* Ring 3 — outermost, slow */}
            <div
              ref={ring3Ref}
              className="absolute rounded-full"
              style={{
                width: 420, height: 420,
                border: "1px dashed rgba(0,200,255,0.12)",
              }}
            >
              <div className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: "#00c8ff", top: "50%", left: -4, marginTop: -4, boxShadow: "0 0 8px #00c8ff" }} />
              <div className="absolute w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#00c8ff", bottom: "20%", right: -3, marginBottom: -3, boxShadow: "0 0 6px #00c8ff" }} />
            </div>

            {/* Ring 2 — mid, reverse */}
            <div
              ref={ring2Ref}
              className="absolute rounded-full"
              style={{
                width: 310, height: 310,
                border: "1px solid rgba(245,197,24,0.15)",
                boxShadow: "0 0 20px rgba(245,197,24,0.04) inset",
              }}
            >
              <div className="absolute w-3 h-3 rounded-full" style={{ backgroundColor: "#f5c518", top: -6, left: "30%", boxShadow: "0 0 12px rgba(245,197,24,0.9)" }} />
              <div className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: "#f5c518", bottom: -4, right: "25%", boxShadow: "0 0 8px rgba(245,197,24,0.8)" }} />
              <div className="absolute w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#f5c518", top: "70%", left: -3, boxShadow: "0 0 6px rgba(245,197,24,0.7)" }} />
            </div>

            {/* Ring 1 — inner, fast */}
            <div
              ref={ring1Ref}
              className="absolute rounded-full"
              style={{
                width: 210, height: 210,
                border: "2px solid rgba(245,197,24,0.25)",
              }}
            >
              <div className="absolute w-4 h-4 rounded-full" style={{ backgroundColor: "#f5c518", top: -8, left: "50%", marginLeft: -8, boxShadow: "0 0 16px rgba(245,197,24,1), 0 0 32px rgba(245,197,24,0.4)" }} />
            </div>

            {/* Floating particles */}
            <OrbitParticle radius={140} duration={6} delay={0} size={4} color="#f5c518" />
            <OrbitParticle radius={120} duration={8} delay={1} size={3} color="#00c8ff" />
            <OrbitParticle radius={160} duration={10} delay={2} size={2.5} color="#f5c518" />
            <OrbitParticle radius={100} duration={5} delay={0.5} size={2} color="#00c8ff" />

            {/* Core: Pollo + PolloZeek label */}
            <div
              ref={coreRef}
              className="absolute flex flex-col items-center justify-center rounded-full z-10"
              style={{
                width: 160, height: 160,
                background: "radial-gradient(circle, rgba(245,197,24,0.12) 0%, rgba(4,6,14,0.9) 70%)",
                border: "1px solid rgba(245,197,24,0.3)",
                boxShadow: "0 0 40px rgba(245,197,24,0.3), 0 0 80px rgba(245,197,24,0.1)",
              }}
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <PolloZeek size={90} />
              </motion.div>
            </div>

            {/* Floating chips */}
            {[
              { label: "PolloZeek AI", style: { top: "8%", right: "5%" } },
              { label: "Auto-Edición", style: { bottom: "12%", left: "2%" } },
              { label: "24h Delivery", style: { top: "42%", right: "-2%" } },
            ].map((chip, i) => (
              <motion.div
                key={i}
                className="absolute px-3 py-1.5 rounded-full glass-gold whitespace-nowrap"
                style={chip.style}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
              >
                <span className="font-chakra text-xs font-semibold" style={{ color: "#f5c518" }}>
                  {chip.label}
                </span>
              </motion.div>
            ))}

            {/* Pulse rings emanating from core */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 160, height: 160,
                  border: "1px solid rgba(245,197,24,0.4)",
                }}
                animate={{ scale: [1, 2.8], opacity: [0.5, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.8,
                }}
              />
            ))}
          </div>

          {/* ── RIGHT: CONTENT ── */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <span
                className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
                style={{ color: "#00c8ff" }}
              >
                ★ Diferenciador Único ★
              </span>

              <h2 className="font-orbitron text-4xl md:text-5xl font-black leading-tight mb-4" style={{ color: "#ffffff" }}>
                Edición con IA
              </h2>

              <div className="flex items-center gap-3 mb-6">
                <span className="font-chakra text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Powered by
                </span>
                <span className="font-orbitron text-2xl font-black gradient-text-gold">
                  PolloZeek
                </span>
                {/* Mini pollo inline */}
                <motion.div
                  animate={{ rotate: [-8, 8, -8] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ display: "inline-block" }}
                >
                  <PolloZeek size={36} />
                </motion.div>
              </div>

              <p
                className="font-chakra text-base leading-relaxed mb-10"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                No es edición automática. Usamos el poder de la IA para insertar{" "}
                <span style={{ color: "#f5c518" }}>VFX profesionales</span> en cada video:
                motion graphics, color grading cinematic y efectos visuales que antes
                requerían semanas de post-producción y presupuestos enormes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div className="text-2xl mb-2">{f.icon}</div>
                    <h4 className="font-chakra text-sm font-semibold mb-1" style={{ color: "#f5c518" }}>
                      {f.title}
                    </h4>
                    <p className="font-chakra text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                      {f.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
