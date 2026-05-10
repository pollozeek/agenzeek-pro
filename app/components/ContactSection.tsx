"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FuturisticBg from "./FuturisticBg";

const WHATSAPP_PHONE = "524422039953";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola AgenZeek 👋

*Nombre:* ${form.name}
*Teléfono:* ${form.phone}
*Servicio de interés:* ${form.service || "No especificado"}
*Mensaje:* ${form.message}

Me gustaría recibir más información sobre sus servicios de marketing digital para bienes raíces en Querétaro.`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass = "w-full px-5 py-4 rounded-xl font-chakra text-sm bg-transparent outline-none transition-all duration-300 focus:border-opacity-100";
  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#ffffff",
  };
  const inputFocusStyle = {
    border: "1px solid rgba(245,197,24,0.5)",
  };

  return (
    <section
      id="contacto"
      className="relative py-28 px-6"
      style={{ background: "linear-gradient(180deg, #04060e 0%, #060a18 100%)" }}
    >
      <FuturisticBg variant="gold" intensity="low" />
      <div className="absolute inset-0 bg-grid opacity-8" />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,197,24,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span
              className="font-chakra text-xs uppercase tracking-[0.3em] mb-4 inline-block"
              style={{ color: "#00c8ff" }}
            >
              ★ Contáctanos ★
            </span>
            <h2
              className="font-orbitron text-4xl md:text-5xl font-black mb-6 leading-tight"
              style={{ color: "#ffffff" }}
            >
              Hablemos de{" "}
              <span className="gradient-text-gold">tu proyecto</span>
            </h2>
            <p
              className="font-chakra text-base leading-relaxed mb-10"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              ¿Listo para potenciar tus ventas inmobiliarias? Contáctanos y en menos
              de 24 horas te enviamos una propuesta personalizada para tu negocio.
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-5">
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ),
                  label: "WhatsApp",
                  value: "+52 442 203 9953",
                  href: `https://wa.me/${WHATSAPP_PHONE}`,
                  color: "#00c8ff",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: "Ubicación",
                  value: "Querétaro, México",
                  href: null,
                  color: "#f5c518",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  label: "Horario",
                  value: "Lunes – Sábado, 9:00 – 19:00",
                  href: null,
                  color: "#00c8ff",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: item.color + "15", color: item.color, border: `1px solid ${item.color}25` }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="font-chakra text-xs uppercase tracking-widest mb-0.5"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-chakra text-sm font-semibold hover:underline"
                        style={{ color: item.color }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-chakra text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hola AgenZeek, me gustaría agendar una llamada para conocer más sobre sus servicios.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 px-7 py-4 rounded-2xl font-chakra font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,200,255,0.05))",
                border: "1px solid rgba(0,200,255,0.3)",
                color: "#00c8ff",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar llamada
            </a>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-8 md:p-10"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(20px)",
              }}
            >
              <h3
                className="font-orbitron text-xl font-bold mb-8"
                style={{ color: "#ffffff" }}
              >
                Enviar mensaje
              </h3>

              <div className="flex flex-col gap-4">
                <div>
                  <label
                    className="font-chakra text-xs uppercase tracking-widest mb-2 block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  />
                </div>

                <div>
                  <label
                    className="font-chakra text-xs uppercase tracking-widest mb-2 block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+52 442 000 0000"
                    className={inputClass}
                    style={inputStyle}
                    onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  />
                </div>

                <div>
                  <label
                    className="font-chakra text-xs uppercase tracking-widest mb-2 block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Servicio de interés
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ ...inputStyle, appearance: "none" }}
                    onFocus={(e) => Object.assign(e.target.style, { ...inputStyle, ...inputFocusStyle })}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  >
                    <option value="" style={{ background: "#060a18" }}>Selecciona un servicio</option>
                    <option value="Plan A" style={{ background: "#060a18" }}>Plan A — $6,000/mes</option>
                    <option value="Plan B" style={{ background: "#060a18" }}>Plan B — $8,000/mes</option>
                    <option value="Plan C Full Service" style={{ background: "#060a18" }}>Plan C Full Service — $19,000/mes</option>
                    <option value="Video Individual" style={{ background: "#060a18" }}>Video Individual — $1,700</option>
                    <option value="Paquete de Videos" style={{ background: "#060a18" }}>Paquete de Videos</option>
                  </select>
                </div>

                <div>
                  <label
                    className="font-chakra text-xs uppercase tracking-widest mb-2 block"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Cuéntanos sobre tu proyecto inmobiliario..."
                    className={inputClass}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => Object.assign(e.target.style, { ...inputStyle, ...inputFocusStyle })}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-5 rounded-2xl font-chakra font-bold text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 mt-2"
                  style={{
                    background: "linear-gradient(135deg, #f5c518, #e6b800)",
                    color: "#04060e",
                    boxShadow: "0 0 30px rgba(245,197,24,0.35)",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Enviar por WhatsApp
                </button>

                <p
                  className="text-center font-chakra text-xs"
                  style={{ color: "rgba(255,255,255,0.25)" }}
                >
                  Al enviar, se abrirá WhatsApp con tu mensaje pre-llenado.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
