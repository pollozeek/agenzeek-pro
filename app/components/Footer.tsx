"use client";

import { motion } from "framer-motion";

const WHATSAPP_URL = "https://wa.me/524422039953";

const footerLinks = {
  Servicios: [
    { label: "Gestión de Pauta", href: "#servicios" },
    { label: "Video con IA", href: "#servicios" },
    { label: "Full Service", href: "#servicios" },
    { label: "Paquetes de Video", href: "#servicios" },
  ],
  Empresa: [
    { label: "Nuestro Diferenciador", href: "#diferenciador" },
    { label: "Planes", href: "#planes" },
    { label: "Cotizador", href: "#cotizador" },
    { label: "Contacto", href: "#contacto" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-20 pb-8 px-6 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #060a18 0%, #020408 100%)",
        borderTop: "1px solid rgba(245,197,24,0.1)",
      }}
    >
      {/* Ambient */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-32 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(245,197,24,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <a href="#inicio" className="flex items-center gap-1 mb-4">
                <span
                  className="font-orbitron text-3xl font-black tracking-widest text-glow-gold"
                  style={{ color: "#f5c518" }}
                >
                  AGENZEEK
                </span>
              </a>

              <p
                className="font-chakra text-sm leading-relaxed mb-6 max-w-xs"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Agencia de marketing digital especializada en bienes raíces en
                Querétaro, México. Pauta, video con IA y estrategia full service.
              </p>

              <div className="flex items-center gap-2 mb-6">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: "#00c8ff" }}
                />
                <span
                  className="font-chakra text-xs"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Querétaro, México
                </span>
              </div>

              {/* Social-ish: WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-chakra text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(0,200,255,0.08)",
                  border: "1px solid rgba(0,200,255,0.2)",
                  color: "#00c8ff",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp directo
              </a>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              viewport={{ once: true }}
            >
              <h4
                className="font-orbitron text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: "#f5c518" }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-chakra text-sm transition-colors duration-300 hover:text-white"
                      style={{ color: "rgba(255,255,255,0.4)" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(245,197,24,0.15), rgba(0,200,255,0.15), transparent)",
          }}
        />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-chakra text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            © {year} AgenZeek. Todos los derechos reservados. Querétaro, México.
          </p>

          <div className="flex items-center gap-2">
            <span className="font-chakra text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
              Powered by
            </span>
            <span
              className="font-orbitron text-xs font-bold"
              style={{ color: "rgba(245,197,24,0.5)" }}
            >
              PolloZeek AI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
