"use client";

import { useEffect, useRef } from "react";

interface Props {
  variant?: "gold" | "cyan" | "mixed";
  intensity?: "low" | "medium" | "high";
}

export default function FuturisticBg({ variant = "mixed", intensity = "medium" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gold = "245,197,24";
    const cyan = "0,200,255";
    const primary = variant === "gold" ? gold : variant === "cyan" ? cyan : gold;
    const secondary = variant === "gold" ? gold : variant === "cyan" ? cyan : cyan;

    const alpha = intensity === "low" ? 0.35 : intensity === "high" ? 0.9 : 0.6;

    let W = 0, H = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      W = parent.offsetWidth;
      H = parent.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener("resize", resize);

    /* ── Particles ── */
    const COUNT = intensity === "low" ? 28 : intensity === "high" ? 70 : 45;
    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * 1000,
      y: Math.random() * 1000,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.4,
      color: i % 3 === 0 ? secondary : primary,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI * 2,
    }));

    /* ── Horizontal scan lines ── */
    const lines = Array.from({ length: 4 }, (_, i) => ({
      y: (i / 4) * 800,
      speed: 0.15 + Math.random() * 0.25,
      color: i % 2 === 0 ? primary : secondary,
      opacity: 0.06 + Math.random() * 0.06,
    }));

    /* ── Grid nodes (intersection dots) ── */
    const GRID = 80;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.008;

      /* Grid */
      const cols = Math.ceil(W / GRID) + 1;
      const rows = Math.ceil(H / GRID) + 1;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const gx = c * GRID;
          const gy = r * GRID;
          const wave = Math.sin(t + c * 0.4 + r * 0.3) * 0.5 + 0.5;
          const col = (c + r) % 2 === 0 ? primary : secondary;
          ctx.beginPath();
          ctx.arc(gx, gy, wave * 1.5 + 0.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${col},${wave * alpha * 0.25})`;
          ctx.fill();
        }
      }

      /* Grid lines — vertical */
      for (let c = 0; c < cols; c++) {
        const wave = (Math.sin(t * 0.7 + c * 0.5) * 0.5 + 0.5) * alpha * 0.07;
        ctx.beginPath();
        ctx.moveTo(c * GRID, 0);
        ctx.lineTo(c * GRID, H);
        ctx.strokeStyle = `rgba(${primary},${wave})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      /* Scan lines */
      lines.forEach((ln) => {
        ln.y = (ln.y + ln.speed) % H;
        const grad = ctx.createLinearGradient(0, ln.y - 2, 0, ln.y + 2);
        grad.addColorStop(0, `rgba(${ln.color},0)`);
        grad.addColorStop(0.5, `rgba(${ln.color},${ln.opacity})`);
        grad.addColorStop(1, `rgba(${ln.color},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, ln.y - 2, W, 4);
      });

      /* Particles */
      particles.forEach((p) => {
        p.x = ((p.x + p.vx + W) % W + W) % W;
        p.y = ((p.y + p.vy + H) % H + H) % H;
        p.pulse += 0.02;
        const op = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3) * alpha;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${op})`;
        ctx.fill();

        /* Glow */
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${op * 0.15})`;
        ctx.fill();
      });

      /* Connection lines between nearby particles */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const op = (1 - dist / 100) * 0.12 * alpha;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${primary},${op})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [variant, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 1 }}
    />
  );
}
