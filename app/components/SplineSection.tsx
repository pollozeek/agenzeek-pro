'use client'

import { SplineScene } from "@/components/ui/splite"
import { Spotlight } from "@/components/ui/spotlight"
import { motion } from "framer-motion"

const stats = [
  { value: "+200%", label: "ROI promedio" },
  { value: "48h", label: "Entrega de videos" },
  { value: "3x", label: "Más leads calificados" },
]

export default function SplineSection() {
  return (
    <section
      className="relative py-10 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #04060e 0%, #060a18 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative w-full rounded-3xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(245,197,24,0.15)",
            minHeight: 480,
          }}
        >
          {/* Spotlight follows cursor */}
          <Spotlight
            size={400}
            fill="#f5c518"
            className="z-10"
          />

          {/* Scan line top border */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, #f5c518, #00c8ff, transparent)",
            }}
          />

          <div className="flex flex-col md:flex-row h-full min-h-[480px]">
            {/* Left: content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center"
            >
              <span
                className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
                style={{ color: "#00c8ff" }}
              >
                ★ El problema de 2026 ★
              </span>

              <h2
                className="font-orbitron font-black leading-tight mb-4"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", color: "#ffffff" }}
              >
                Retener atención
                <br />
                <span className="gradient-text-gold">nunca fue tan difícil</span>
              </h2>

              <p
                className="font-chakra text-sm md:text-base leading-relaxed mb-8 max-w-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                En 2026 el scroll no perdona. Tienes{" "}
                <span style={{ color: "#f5c518", fontWeight: 600 }}>menos de 2 segundos</span>{" "}
                para capturar a alguien antes de que siga. Usamos IA y VFX profesionales
                para crear contenido que detiene el scroll y convierte vistas en citas.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className="font-orbitron font-black text-2xl md:text-3xl mb-0.5"
                      style={{ color: i % 2 === 0 ? "#f5c518" : "#00c8ff" }}
                    >
                      {s.value}
                    </div>
                    <div
                      className="font-chakra text-xs uppercase tracking-wider"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="#planes"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full font-chakra text-sm font-semibold uppercase tracking-wider w-fit transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #f5c518, #e6b800)",
                  color: "#04060e",
                  boxShadow: "0 0 24px rgba(245,197,24,0.35)",
                }}
              >
                Ver Planes
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Right: 3D scene */}
            <div className="flex-1 relative min-h-[300px] md:min-h-0">
              {/* Gold vignette on left edge */}
              <div
                className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none hidden md:block"
                style={{ background: "linear-gradient(90deg, rgba(4,6,14,0.6), transparent)" }}
              />

              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />

              {/* POLLOZEEK — texto simple sobre el pecho del robot */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="absolute pointer-events-none z-20"
                style={{
                  left: "44%",
                  top: "46%",
                  transform: "translateX(-50%) translateY(-50%) perspective(300px) rotateX(8deg)",
                }}
              >
                <span
                  className="font-orbitron font-black"
                  style={{
                    fontSize: "0.55rem",
                    color: "#f5c518",
                    letterSpacing: "0.18em",
                    textShadow: "0 0 10px rgba(245,197,24,0.9), 0 0 24px rgba(245,197,24,0.5)",
                  }}
                >
                  POLLOZEEK
                </span>
              </motion.div>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r" style={{ borderColor: "rgba(0,200,255,0.3)" }} />
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l" style={{ borderColor: "rgba(245,197,24,0.3)" }} />
        </div>
      </div>
    </section>
  )
}
