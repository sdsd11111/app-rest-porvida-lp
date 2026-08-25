"use client";

import React from "react";
import { MessageCircle, Rocket, ArrowRight } from "lucide-react";

export default function CtaSection() {
  const waMessage = encodeURIComponent(
    "¡Hola! Quiero agendar una demo de Pide, Sirve, Vuelve para mi restaurante. 🍽️"
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <section id="empieza" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      {/* Big glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[180px]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 text-primary px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.15em] mb-8 pulse-ring">
            <Rocket className="w-4 h-4" />
            Listo para despegar
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight font-heading mb-6 leading-tight">
            Empieza{" "}
            <span className="text-gradient-orange">hoy</span>
          </h2>

          <p className="text-white/55 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Agenda una demo y te mostramos cómo se ve tu restaurante funcionando
            en 3 clics. Sin compromiso, sin presión.
          </p>

          {/* CTA Button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-primary text-white px-10 py-5 sm:py-6 rounded-full font-black text-base sm:text-lg uppercase tracking-[0.1em] shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:translate-y-[-4px] active:translate-y-0 transition-all"
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            Agendar Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="text-white/30 text-xs mt-6 font-semibold uppercase tracking-widest">
            Respuesta en menos de 2 horas por WhatsApp
          </p>
        </div>
      </div>
    </section>
  );
}
