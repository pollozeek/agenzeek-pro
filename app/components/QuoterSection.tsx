"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FuturisticBg from "./FuturisticBg";

const WHATSAPP_BASE = "https://wa.me/524422039953?text=";

const questions = [
  {
    id: "properties",
    question: "¿Cuántas propiedades publicas al mes?",
    options: [
      { label: "1 – 3", value: "low", icon: "🏠" },
      { label: "4 – 7", value: "mid", icon: "🏘️" },
      { label: "8 o más", value: "high", icon: "🏙️" },
    ],
  },
  {
    id: "content",
    question: "¿Qué tipo de contenido necesitas?",
    options: [
      { label: "Solo Fotos", value: "photos", icon: "📸" },
      { label: "Videos", value: "videos", icon: "🎬" },
      { label: "Foto + Video", value: "both", icon: "✨" },
    ],
  },
  {
    id: "budget",
    question: "¿Cuál es tu presupuesto mensual?",
    options: [
      { label: "Hasta $8,000", value: "low", icon: "💰" },
      { label: "$8,000 – $15,000", value: "mid", icon: "💎" },
      { label: "Más de $15,000", value: "high", icon: "🚀" },
    ],
  },
];

type Answers = {
  properties?: string;
  content?: string;
  budget?: string;
};

function getRecommendation(answers: Answers) {
  const score = {
    a: 0,
    b: 0,
    c: 0,
  };

  if (answers.properties === "low") score.a += 2;
  if (answers.properties === "mid") { score.a += 1; score.b += 2; }
  if (answers.properties === "high") { score.b += 1; score.c += 2; }

  if (answers.content === "photos") score.a += 1;
  if (answers.content === "videos") { score.a += 1; score.b += 1; }
  if (answers.content === "both") { score.b += 1; score.c += 2; }

  if (answers.budget === "low") score.a += 3;
  if (answers.budget === "mid") score.b += 3;
  if (answers.budget === "high") score.c += 3;

  const top = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  const plans: Record<string, { name: string; price: string; tagline: string; color: string }> = {
    a: {
      name: "Plan A",
      price: "$6,000 MXN/mes",
      tagline: "Pauta + 2 videos con IA. Ideal para empezar a escalar.",
      color: "#00c8ff",
    },
    b: {
      name: "Plan B",
      price: "$8,000 MXN/mes",
      tagline: "Pauta + 4 videos + fotografía. El equilibrio perfecto.",
      color: "#f5c518",
    },
    c: {
      name: "Plan C — Full Service",
      price: "$19,000 MXN/mes",
      tagline: "Todo incluido. Domina el mercado inmobiliario en Querétaro.",
      color: "#f5c518",
    },
  };

  return plans[top];
}

export default function QuoterSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<ReturnType<typeof getRecommendation> | null>(null);

  const question = questions[step];

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      const rec = getRecommendation(newAnswers);
      setTimeout(() => setResult(rec), 300);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  const getWhatsAppUrl = (plan: { name: string; price: string }) => {
    const msg = `Hola, el cotizador me recomendó el ${plan.name} (${plan.price}). Me gustaría conocer más detalles.`;
    return `${WHATSAPP_BASE}${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="cotizador"
      className="relative py-28 px-6"
      style={{ background: "linear-gradient(180deg, #060a18 0%, #04060e 100%)" }}
    >
      <FuturisticBg variant="mixed" intensity="low" />
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,200,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
            style={{ color: "#00c8ff" }}
          >
            ★ Cotizador Inteligente ★
          </span>
          <h2
            className="font-orbitron text-4xl md:text-5xl font-black mb-4"
            style={{ color: "#ffffff" }}
          >
            ¿Qué plan{" "}
            <span className="gradient-text-electric">necesitas?</span>
          </h2>
          <p
            className="font-chakra text-base"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            3 preguntas rápidas para encontrar tu plan ideal
          </p>
        </motion.div>

        {/* Quiz card */}
        <div
          className="rounded-3xl p-8 md:p-12"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={`question-${step}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress */}
                <div className="flex items-center gap-3 mb-8">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 h-1 rounded-full transition-all duration-500"
                      style={{
                        background:
                          i <= step
                            ? "linear-gradient(90deg, #f5c518, #00c8ff)"
                            : "rgba(255,255,255,0.1)",
                      }}
                    />
                  ))}
                </div>

                <div
                  className="font-chakra text-xs uppercase tracking-widest mb-3"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  Pregunta {step + 1} de {questions.length}
                </div>

                <h3
                  className="font-orbitron text-xl md:text-2xl font-bold mb-8"
                  style={{ color: "#ffffff" }}
                >
                  {question.question}
                </h3>

                <div className="grid gap-4">
                  {question.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(question.id, opt.value)}
                      className="flex items-center gap-4 p-5 rounded-2xl text-left transition-all duration-200 group"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <span className="text-3xl">{opt.icon}</span>
                      <span
                        className="font-chakra font-semibold text-base"
                        style={{ color: "rgba(255,255,255,0.85)" }}
                      >
                        {opt.label}
                      </span>
                      <svg
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path d="M7 10l3 3 3-3" stroke="#f5c518" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-90 10 10)" />
                      </svg>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center"
              >
                {/* Trophy */}
                <div className="text-6xl mb-6">🏆</div>

                <div
                  className="font-chakra text-sm uppercase tracking-widest mb-2"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Tu plan recomendado
                </div>

                <h3
                  className="font-orbitron text-3xl md:text-4xl font-black mb-2 text-glow-gold"
                  style={{ color: result.color }}
                >
                  {result.name}
                </h3>

                <div
                  className="font-orbitron text-2xl font-black mb-6"
                  style={{ color: "#ffffff" }}
                >
                  {result.price}
                </div>

                <p
                  className="font-chakra text-base mb-10 max-w-md mx-auto"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  {result.tagline}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={getWhatsAppUrl(result)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 rounded-2xl font-chakra font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #f5c518, #e6b800)",
                      color: "#04060e",
                      boxShadow: "0 0 30px rgba(245,197,24,0.4)",
                    }}
                  >
                    ¡Lo quiero!
                  </a>
                  <button
                    onClick={reset}
                    className="px-8 py-4 rounded-2xl font-chakra font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    Repetir quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
