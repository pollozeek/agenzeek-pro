"use client";

import { motion } from "framer-motion";
import FuturisticBg from "./FuturisticBg";

const packages = [
  {
    name: "Básico",
    videos: 2,
    price: 3400,
    includes: ["VFX IA profesional", "Subtítulos automáticos", "Música", "1 revisión"],
    color: "#00c8ff",
    highlight: false,
  },
  {
    name: "Estándar",
    videos: 4,
    price: 6400,
    includes: ["VFX IA profesional", "Subtítulos automáticos", "Música + Voz en off", "2 revisiones", "Formatos múltiples"],
    color: "#f5c518",
    highlight: true,
  },
  {
    name: "Premium",
    videos: 8,
    price: 11600,
    includes: ["VFX IA profesional Premium", "Subtítulos + Captions", "Música + Voz en off", "Revisiones ilimitadas", "Formatos múltiples", "Drone footage edit"],
    color: "#f5c518",
    highlight: false,
  },
  {
    name: "Elite",
    videos: 12,
    price: 15600,
    includes: ["Todo Premium", "Content planning", "Guión incluido", "Entrega en 24h", "Priority editing", "Branding personalizado"],
    color: "#00c8ff",
    highlight: false,
  },
];

const WHATSAPP_BASE = "https://wa.me/524422039953?text=Hola%2C%20me%20interesa%20el%20paquete%20de%20video%20";

export default function VideoPackagesSection() {
  return (
    <section
      className="relative py-24 px-6"
      style={{ background: "linear-gradient(180deg, #04060e 0%, #060a18 100%)" }}
    >
      <FuturisticBg variant="cyan" intensity="low" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
            style={{ color: "#00c8ff" }}
          >
            ★ Paquetes de Video ★
          </span>
          <h2
            className="font-orbitron text-4xl md:text-5xl font-black mb-4"
            style={{ color: "#ffffff" }}
          >
            Videos con{" "}
            <span className="gradient-text-electric">IA</span>
          </h2>
          <p
            className="font-chakra text-base max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Precio por unidad:{" "}
            <span style={{ color: "#f5c518", fontWeight: 700 }}>$1,700 MXN</span>. Ahorra más con paquetes.
          </p>
        </motion.div>

        {/* Table — desktop */}
        <div className="hidden md:block overflow-hidden rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Header row */}
          <div
            className="grid font-chakra text-xs uppercase tracking-widest"
            style={{
              gridTemplateColumns: "1fr 80px 120px 1fr 180px",
              background: "rgba(255,255,255,0.04)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              padding: "16px 24px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <span>Paquete</span>
            <span className="text-center">Videos</span>
            <span className="text-center">Precio</span>
            <span className="pl-4">Incluye</span>
            <span className="text-right">Acción</span>
          </div>

          {/* Rows */}
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="grid items-center group"
              style={{
                gridTemplateColumns: "1fr 80px 120px 1fr 180px",
                padding: "20px 24px",
                borderBottom: i < packages.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                background: pkg.highlight
                  ? "linear-gradient(90deg, rgba(245,197,24,0.06) 0%, transparent 100%)"
                  : "transparent",
                transition: "background 0.3s",
              }}
              whileHover={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {/* Name */}
              <div className="flex items-center gap-3">
                {pkg.highlight && (
                  <span
                    className="px-2 py-0.5 rounded-full font-chakra text-xs font-bold"
                    style={{
                      background: "rgba(245,197,24,0.15)",
                      color: "#f5c518",
                      border: "1px solid rgba(245,197,24,0.3)",
                    }}
                  >
                    TOP
                  </span>
                )}
                <span
                  className="font-orbitron font-bold text-sm"
                  style={{ color: pkg.color }}
                >
                  {pkg.name}
                </span>
              </div>

              {/* Videos */}
              <div className="text-center">
                <span
                  className="font-orbitron font-black text-2xl"
                  style={{ color: "#ffffff" }}
                >
                  {pkg.videos}
                </span>
              </div>

              {/* Price */}
              <div className="text-center">
                <span
                  className="font-orbitron font-black text-xl"
                  style={{ color: pkg.color }}
                >
                  ${pkg.price.toLocaleString("es-MX")}
                </span>
                <span className="font-chakra text-xs block" style={{ color: "rgba(255,255,255,0.35)" }}>
                  MXN
                </span>
              </div>

              {/* Features */}
              <div className="pl-4 flex flex-wrap gap-2">
                {pkg.includes.slice(0, 3).map((f, fi) => (
                  <span
                    key={fi}
                    className="font-chakra text-xs px-2 py-1 rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.55)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    {f}
                  </span>
                ))}
                {pkg.includes.length > 3 && (
                  <span
                    className="font-chakra text-xs px-2 py-1 rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    +{pkg.includes.length - 3} más
                  </span>
                )}
              </div>

              {/* CTA */}
              <div className="text-right">
                <a
                  href={`${WHATSAPP_BASE}${encodeURIComponent(pkg.name)}%20(${pkg.videos}%20videos%20%24${pkg.price.toLocaleString("es-MX")}%20MXN)`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2.5 rounded-xl font-chakra text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105"
                  style={
                    pkg.highlight
                      ? {
                          background: "linear-gradient(135deg, #f5c518, #e6b800)",
                          color: "#04060e",
                        }
                      : {
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.12)",
                          color: "#ffffff",
                        }
                  }
                >
                  Contratar
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cards — mobile */}
        <div className="md:hidden grid gap-4">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl p-6"
              style={{
                background: pkg.highlight
                  ? "rgba(245,197,24,0.06)"
                  : "rgba(255,255,255,0.03)",
                border: pkg.highlight
                  ? "1px solid rgba(245,197,24,0.3)"
                  : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span
                    className="font-orbitron font-black text-lg"
                    style={{ color: pkg.color }}
                  >
                    {pkg.name}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span
                      className="font-orbitron font-black text-2xl"
                      style={{ color: "#ffffff" }}
                    >
                      ${pkg.price.toLocaleString("es-MX")}
                    </span>
                    <span className="font-chakra text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                      MXN
                    </span>
                  </div>
                </div>
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ background: pkg.color + "15", border: `1px solid ${pkg.color}30` }}
                >
                  <span className="font-orbitron font-black text-xl" style={{ color: pkg.color }}>
                    {pkg.videos}
                  </span>
                  <span className="font-chakra text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>vid</span>
                </div>
              </div>

              <ul className="flex flex-col gap-1.5 mb-5">
                {pkg.includes.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2">
                    <span style={{ color: pkg.color, fontSize: "10px" }}>▸</span>
                    <span className="font-chakra text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`${WHATSAPP_BASE}${encodeURIComponent(pkg.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded-xl font-chakra text-xs font-semibold uppercase tracking-wider text-center"
                style={
                  pkg.highlight
                    ? {
                        background: "linear-gradient(135deg, #f5c518, #e6b800)",
                        color: "#04060e",
                      }
                    : {
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        color: "#ffffff",
                      }
                }
              >
                Contratar
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
