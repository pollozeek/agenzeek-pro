"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import FuturisticBg from "./FuturisticBg";

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Gestión de Pauta",
    price: 6000,
    unit: "/mes",
    color: "#f5c518",
    description:
      "Campañas en Meta e Instagram 100% optimizadas para propiedades en Querétaro. Segmentación hiperlocalizada con resultados medibles.",
    features: ["Meta Ads & Instagram", "Segmentación geográfica", "Reportes semanales", "A/B Testing continuo"],
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M15 10l4.553-2.069A1 1 0 0121 8.876V15.12a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
      </svg>
    ),
    title: "Video VFX IA",
    price: 1700,
    unit: "/video",
    color: "#00c8ff",
    description:
      "Grabamos tu propiedad y la producimos con VFX profesionales potenciados por IA: motion graphics, color grading cinematic y efectos que detienen el scroll.",
    features: ["VFX & motion graphics IA", "Color grading cinematic", "Música + voz en off", "Formato Reels, Stories & TV"],
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Full Service",
    price: 19000,
    unit: "/mes",
    color: "#f5c518",
    badge: "PREMIUM",
    description:
      "Estrategia digital completa: campañas, videos con VFX IA de nivel broadcast, fotografía profesional y account manager dedicado.",
    features: ["Campañas + VFX IA", "Account manager dedicado", "Fotografía profesional", "Estrategia 360°"],
  },
];

function Counter({ target, prefix = "$", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = prefix + Math.round(obj.val).toLocaleString("es-MX") + suffix;
          },
        });
      },
    });

    return () => trigger.kill();
  }, [target, prefix, suffix]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (titleRef.current) {
      gsap.from(titleRef.current.children, {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      });
    }
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative py-24 px-6"
      style={{ background: "linear-gradient(180deg, #04060e 0%, #060a18 100%)" }}
    >
      <FuturisticBg variant="gold" intensity="low" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span
            className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
            style={{ color: "#00c8ff" }}
          >
            ★ Nuestros Servicios ★
          </span>
          <h2
            className="font-orbitron text-4xl md:text-5xl font-black mb-4"
            style={{ color: "#ffffff" }}
          >
            Lo que{" "}
            <span className="gradient-text-gold">hacemos</span>{" "}
            por ti
          </h2>
          <p
            className="font-chakra text-lg max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Servicios especializados en marketing para bienes raíces en Querétaro
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative rounded-2xl p-8 group overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${service.color}22`,
                transition: "border-color 0.3s",
              }}
              whileHover={{
                borderColor: service.color + "55",
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              {/* Badge */}
              {service.badge && (
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full font-chakra text-xs font-bold tracking-widest"
                  style={{
                    background: "linear-gradient(135deg, #f5c518, #e6b800)",
                    color: "#04060e",
                  }}
                >
                  {service.badge}
                </div>
              )}

              {/* Glow bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${service.color}10 0%, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: `${service.color}15`,
                  color: service.color,
                  border: `1px solid ${service.color}30`,
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="font-orbitron text-xl font-bold mb-2"
                style={{ color: "#ffffff" }}
              >
                {service.title}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-4">
                <span
                  className="font-orbitron text-3xl font-black"
                  style={{ color: service.color }}
                >
                  <Counter target={service.price} />
                </span>
                <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                  MXN{service.unit}
                </span>
              </div>

              {/* Description */}
              <p
                className="font-chakra text-sm leading-relaxed mb-6"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {service.description}
              </p>

              {/* Features */}
              <ul className="flex flex-col gap-2">
                {service.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2">
                    <span style={{ color: service.color }}>▸</span>
                    <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
