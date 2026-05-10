"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WHATSAPP_URL =
  "https://wa.me/524422039953?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20servicios%20de%20marketing%20digital%20para%20bienes%20ra%C3%ADces.";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Animate hero text in
    const tl = gsap.timeline({ delay: 0.4 });
    if (titleRef.current) {
      tl.from(titleRef.current.querySelectorAll(".char"), {
        opacity: 0,
        y: 60,
        rotateX: -90,
        stagger: 0.06,
        duration: 0.8,
        ease: "power3.out",
      });
    }
    if (subtitleRef.current) {
      tl.from(subtitleRef.current, { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" }, "-=0.4");
    }
    if (ctaRef.current) {
      tl.from(Array.from(ctaRef.current.children), { opacity: 0, y: 20, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.3");
    }
    if (scrollIndicatorRef.current) {
      tl.from(scrollIndicatorRef.current, { opacity: 0, duration: 0.5 }, "-=0.2");
    }

    // Fade text out on scroll
    const fadeTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "25% bottom",
      scrub: true,
      onUpdate: (self) => {
        const opacity = Math.max(0, 1 - self.progress * 2.5);
        if (titleRef.current) gsap.set(titleRef.current, { opacity });
        if (subtitleRef.current) gsap.set(subtitleRef.current, { opacity });
        if (ctaRef.current) gsap.set(ctaRef.current, { opacity });
        if (scrollIndicatorRef.current) gsap.set(scrollIndicatorRef.current, { opacity });
      },
    });

    // Video scrub setup
    const setupScrub = () => {
      setVideoReady(true);

      // Force browser to buffer frames by playing then immediately pausing
      video.play().then(() => {
        video.pause();
        video.currentTime = 0;
      }).catch(() => {
        // Autoplay blocked — seek still works in most cases
      });

      const scrubTrigger = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const t = self.progress * video.duration;
          if (isFinite(t)) video.currentTime = t;
        },
      });

      return scrubTrigger;
    };

    let scrubTrigger: ScrollTrigger | null = null;

    if (video.readyState >= 1) {
      scrubTrigger = setupScrub();
    } else {
      video.addEventListener("loadedmetadata", () => {
        scrubTrigger = setupScrub();
      }, { once: true });
    }

    return () => {
      fadeTrigger.kill();
      scrubTrigger?.kill();
      tl.kill();
    };
  }, []);

  const line2 = "potenciado por el poder de la IA".split(" ").map((word, i) => (
    <span key={i} className="char inline-block mr-[0.25em]">{word}</span>
  ));

  return (
    <section id="inicio" ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ── VIDEO ── */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
        >
          <source src="/agenzeek-hero.mp4" type="video/mp4" />
        </video>

        {/* Ambient glow — only shows before video is ready */}
        {!videoReady && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 50%, rgba(245,197,24,0.15) 0%, transparent 55%), radial-gradient(ellipse at 70% 30%, rgba(0,200,255,0.12) 0%, transparent 55%)",
            }}
          />
        )}

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Dark overlay — semi-transparent so video shows through */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(4,6,14,0.35) 0%, rgba(4,6,14,0.15) 40%, rgba(4,6,14,0.75) 100%)",
          }}
        />

        {/* Scan line */}
        <div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(0,200,255,0.5), transparent)",
            animation: "scan-line 4s linear infinite",
          }}
        />

        {/* ── CONTENT ── */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <div
            ref={titleRef}
            className="font-orbitron font-black leading-tight text-center mb-10"
          >
            <div className="text-3xl md:text-5xl lg:text-6xl gradient-text-mixed">
              {line2}
            </div>
          </div>

          <p ref={subtitleRef} className="hidden" />

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#planes"
              className="px-8 py-4 rounded-full font-chakra font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #f5c518, #e6b800)",
                color: "#04060e",
                boxShadow: "0 0 30px rgba(245,197,24,0.4)",
              }}
            >
              Ver Planes
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-chakra font-semibold text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#ffffff",
                backdropFilter: "blur(10px)",
              }}
            >
              Cotizar Ahora
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-chakra text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>
            Scroll
          </span>
          <div
            className="w-6 h-10 rounded-full border flex items-start justify-center pt-2"
            style={{ borderColor: "rgba(245,197,24,0.4)" }}
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{ backgroundColor: "#f5c518", animation: "scroll-dot 1.5s ease-in-out infinite" }}
            />
          </div>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-24 left-6 w-12 h-12 border-t-2 border-l-2" style={{ borderColor: "rgba(245,197,24,0.3)" }} />
        <div className="absolute top-24 right-6 w-12 h-12 border-t-2 border-r-2" style={{ borderColor: "rgba(0,200,255,0.3)" }} />
        <div className="absolute bottom-8 left-6 w-12 h-12 border-b-2 border-l-2" style={{ borderColor: "rgba(0,200,255,0.3)" }} />
        <div className="absolute bottom-8 right-6 w-12 h-12 border-b-2 border-r-2" style={{ borderColor: "rgba(245,197,24,0.3)" }} />
      </div>

      <style>{`
        @keyframes scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(10px); opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}
