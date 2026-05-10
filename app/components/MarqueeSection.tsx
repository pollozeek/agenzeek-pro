"use client";

const items = [
  { text: "Gestión de Pauta Digital", gold: true },
  { text: "Videos con IA", gold: false },
  { text: "Full Service Marketing", gold: true },
  { text: "Fotografía Profesional", gold: false },
  { text: "Estrategia Digital", gold: true },
  { text: "Edición con IA", gold: false },
  { text: "SEO Local", gold: true },
  { text: "Reportes de Rendimiento", gold: false },
  { text: "Contenido Premium", gold: true },
  { text: "Captación de Leads", gold: false },
];

const allItems = [...items, ...items];

export default function MarqueeSection() {
  return (
    <section
      className="relative overflow-hidden py-5"
      style={{
        borderTop: "1px solid rgba(245,197,24,0.15)",
        borderBottom: "1px solid rgba(245,197,24,0.15)",
        background:
          "linear-gradient(90deg, rgba(4,6,14,1) 0%, rgba(10,15,30,1) 50%, rgba(4,6,14,1) 100%)",
      }}
    >
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #04060e 0%, transparent 100%)",
        }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(270deg, #04060e 0%, transparent 100%)",
        }}
      />

      <div className="animate-marquee flex items-center gap-0 whitespace-nowrap">
        {allItems.map((item, i) => (
          <div key={i} className="flex items-center">
            <span
              className="font-chakra text-sm font-semibold uppercase tracking-widest px-8"
              style={{ color: item.gold ? "#f5c518" : "#00c8ff" }}
            >
              {item.text}
            </span>
            <span
              className="text-xl font-bold"
              style={{ color: item.gold ? "rgba(245,197,24,0.4)" : "rgba(0,200,255,0.4)" }}
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
