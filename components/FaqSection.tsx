"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const faqs = [
  // General FAQs
  {
    q: "¿Qué es Pide, Sirve, Vuelve?",
    a: "Es un sistema para restaurantes que organiza el pedido, el inventario y la fidelización de clientes en 3 clics, sin necesitar capacitación larga ni mantenimiento técnico.",
    category: "General",
  },
  {
    q: "¿Cómo funciona el sistema de 3 clics?",
    a: "Clic 1: el mesero registra el pedido. Clic 2: el sistema descuenta el inventario automáticamente según la receta del plato. Clic 3: se activa el proceso de fidelización con el cliente.",
    category: "General",
  },
  {
    q: "¿Cuánto cuesta el sistema?",
    a: "$600 por la instalación y el primer año completo. A partir del segundo año, la renovación es de $150 anuales.",
    category: "Precios",
  },
  {
    q: "¿Puedo pagar en cuotas?",
    a: "Sí, el pago inicial de $600 se puede financiar hasta en 12 cuotas con tarjeta a través de Payphone.",
    category: "Precios",
  },
  {
    q: "¿Qué incluye la renovación de $150?",
    a: "Hosting, dominio y mantenimiento del sistema. No pagas nada aparte durante ese año.",
    category: "Precios",
  },
  {
    q: "¿Hay algún cobro mensual?",
    a: "No. Solo hay dos pagos: el inicial (financiable) y la renovación anual.",
    category: "Precios",
  },
  {
    q: "¿Necesito capacitación para usarlo?",
    a: "No. Cualquier persona del restaurante lo usa con un clic, sin curva de aprendizaje larga.",
    category: "General",
  },
  {
    q: "¿Necesito personal técnico para mantenerlo?",
    a: "No, el mantenimiento está incluido dentro del servicio.",
    category: "General",
  },
  {
    q: "¿Sirve para restaurantes pequeños o solo grandes cadenas?",
    a: "Sirve para ambos: se adapta al número de mesas y platos del negocio.",
    category: "General",
  },
  {
    q: "¿Cómo ayuda a que los clientes vuelvan?",
    a: "El tercer clic está diseñado para cerrar la experiencia del cliente y generar que regrese, no solo que pague y se vaya.",
    category: "General",
  },
  {
    q: "¿Incluye menú digital y sitio web?",
    a: "Sí, tu carta con fotos, precios y disponibilidad queda lista para que el cliente la vea desde su celular.",
    category: "General",
  },
  {
    q: "¿Cuánto tiempo toma implementarlo?",
    a: "Depende de qué tan organizada tengas la información: desde 2 horas hasta 5 días si hay que levantar todo desde cero.",
    category: "General",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <HelpCircle className="w-3.5 h-3.5" />
            Respuestas rápidas
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading">
            Preguntas{" "}
            <span className="text-gradient-orange">frecuentes</span>
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === i
                  ? "border-primary/25 shadow-lg shadow-primary/10"
                  : "border-white/5 hover:border-white/10"
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between text-left px-6 py-5 gap-4"
                aria-expanded={openIndex === i}
              >
                <span
                  className={`text-sm sm:text-base font-bold transition-colors flex items-center gap-2 ${
                    openIndex === i ? "text-white" : "text-white/70"
                  }`}
                >
                  {faq.category === "Precios" && (
                    <span className="text-[10px] font-black uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0">
                      Precios
                    </span>
                  )}
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                    openIndex === i
                      ? "text-primary rotate-180"
                      : "text-white/30"
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-5 pt-0">
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
