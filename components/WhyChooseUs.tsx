"use client";

import React from "react";
import { ShieldCheck, Hand, Coffee, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Orden",
    description:
      "Se acabó el caos de comandas perdidas y platos que se venden sin ingredientes en stock.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/15",
    border: "border-cyan-500/20",
  },
  {
    icon: Hand,
    title: "Comodidad",
    description:
      "Tu mesero no es reemplazado, es ayudado. El sistema trabaja detrás, él sigue siendo la cara del restaurante.",
    color: "text-primary",
    bg: "bg-primary/15",
    border: "border-primary/20",
  },
  {
    icon: Coffee,
    title: "Experiencia",
    description:
      "Como el café de $4: no vendes comida, vendes que el cliente se sienta bien atendido y quiera volver.",
    color: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/20",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="por-que-elegirnos" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            La diferencia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading">
            Por qué los dueños{" "}
            <span className="text-gradient-orange">lo eligen</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reasons.map((r, i) => (
            <div
              key={i}
              className={`glass-card glass-card-hover rounded-3xl p-8 border ${r.border} text-center flex flex-col items-center`}
            >
              <div
                className={`w-16 h-16 rounded-2xl ${r.bg} flex items-center justify-center mb-6`}
              >
                <r.icon className={`w-8 h-8 ${r.color}`} />
              </div>
              <h3 className="text-xl font-black text-white mb-3 tracking-tight">{r.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
