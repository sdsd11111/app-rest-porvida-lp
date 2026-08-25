"use client";

import React, { useState } from "react";
import { Clock, Zap, FileText, HelpCircle, CheckCircle2 } from "lucide-react";

const timelines = [
  {
    id: 0,
    icon: Zap,
    label: "Todo listo",
    time: "2 a 4 horas",
    condition: "Si nos das el menú, fotos y recetas organizadas",
    color: "text-emerald-400",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    barWidth: "w-1/3",
    barColor: "bg-emerald-400",
  },
  {
    id: 1,
    icon: FileText,
    label: "A medias",
    time: "1 a 2 días",
    condition: "Si nos das la información a medias",
    color: "text-amber-400",
    bg: "bg-amber-500/15",
    border: "border-amber-500/30",
    barWidth: "w-2/3",
    barColor: "bg-amber-400",
  },
  {
    id: 2,
    icon: HelpCircle,
    label: "Desde cero",
    time: "3 a 5 días",
    condition: "Si no tienes nada organizado todavía — te ayudamos a levantarlo desde cero",
    color: "text-primary",
    bg: "bg-primary/15",
    border: "border-primary/30",
    barWidth: "w-full",
    barColor: "bg-primary",
  },
];

export default function DeliveryTimeline() {
  const [active, setActive] = useState(0);
  const current = timelines[active];

  return (
    <section id="tiempos" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <Clock className="w-3.5 h-3.5" />
            Tiempos de entrega
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading mb-4">
            Cuánto tarda en{" "}
            <span className="text-gradient-orange">estar listo</span>
          </h2>
          <p className="text-white/50 text-base max-w-lg mx-auto">
            Depende de qué tan organizada tengas tu información. Selecciona tu caso:
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {timelines.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`glass-card rounded-2xl p-5 border text-center transition-all duration-300 ${
                  active === i
                    ? `${t.border} shadow-lg`
                    : "border-white/5 hover:border-white/15 opacity-60 hover:opacity-80"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${t.bg} flex items-center justify-center mx-auto mb-3`}
                >
                  <t.icon className={`w-6 h-6 ${t.color}`} />
                </div>
                <p className={`text-xs font-black uppercase tracking-widest mb-1 ${t.color}`}>
                  {t.label}
                </p>
                <p className="text-2xl font-black text-white">{t.time}</p>
              </button>
            ))}
          </div>

          {/* Active Detail */}
          <div
            className={`glass-card rounded-3xl p-8 border ${current.border} transition-all duration-500`}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className={`w-12 h-12 rounded-2xl ${current.bg} flex items-center justify-center shrink-0`}>
                <current.icon className={`w-6 h-6 ${current.color}`} />
              </div>
              <div>
                <p className={`text-sm font-black uppercase tracking-widest ${current.color} mb-1`}>
                  Tiempo estimado: {current.time}
                </p>
                <p className="text-white/60 text-sm leading-relaxed">{current.condition}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full ${current.barColor} transition-all duration-700 ease-out ${current.barWidth}`}
              ></div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-white/40 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sin importar tu caso, te acompañamos en todo el proceso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
