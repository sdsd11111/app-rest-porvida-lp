"use client";

import React from "react";
import { Globe, MonitorSmartphone, Package, Headphones, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Sitio web y menú digital",
    description:
      "Tu carta con fotos, precios y disponibilidad, lista para que el cliente la vea desde su celular.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-cyan-400",
    borderHover: "hover:border-cyan-500/30",
  },
  {
    icon: MonitorSmartphone,
    title: "Comandas para cocina",
    description:
      "El pedido llega directo, sin papelitos, sin gritos, sin errores de transcripción.",
    gradient: "from-primary/20 to-amber-500/20",
    iconColor: "text-primary",
    borderHover: "hover:border-primary/30",
  },
  {
    icon: Package,
    title: "Inventario automático",
    description:
      "Cada plato vendido descuenta solo los ingredientes que usa, según su receta.",
    gradient: "from-emerald-500/20 to-green-500/20",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-500/30",
  },
  {
    icon: Headphones,
    title: "Nosotros lo mantenemos",
    description:
      "No necesitas técnico, no necesitas actualizar nada, no necesitas preocuparte.",
    gradient: "from-violet-500/20 to-purple-500/20",
    iconColor: "text-violet-400",
    borderHover: "hover:border-violet-500/30",
  },
];

export default function FeaturesSection() {
  return (
    <section id="que-incluye" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[200px]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <Package className="w-3.5 h-3.5" />
            Todo incluido
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading mb-6">
            Qué incluye{" "}
            <span className="text-gradient-orange">tu sistema</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto">
            Todo lo que necesitas para que tu restaurante funcione como reloj.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group glass-card rounded-3xl p-7 sm:p-8 border border-white/5 ${feature.borderHover} transition-all duration-300 hover:translate-y-[-4px] hover:shadow-card-glass`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>

              <h3 className="text-lg sm:text-xl font-black text-white mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed font-medium">
                {feature.description}
              </p>

              {/* Subtle arrow */}
              <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/20 group-hover:text-primary transition-colors">
                <span>Descubrir más</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
