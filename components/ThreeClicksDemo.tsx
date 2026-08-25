"use client";

import React, { useState } from "react";
import {
  MousePointerClick,
  Zap,
  Package,
  Heart,
  ChefHat,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface Step {
  id: number;
  label: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  glowColor: string;
  mockup: React.ReactNode;
}

const steps: Step[] = [
  {
    id: 1,
    label: "Clic 1",
    title: "Pedido",
    description:
      "El mesero sigue dando la cara. Toma la orden, la registra con un clic, y listo.",
    icon: Zap,
    color: "text-primary",
    bgColor: "bg-primary/15",
    borderColor: "border-primary/30",
    glowColor: "shadow-primary/20",
    mockup: (
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
          <span className="text-sm text-white/80 font-medium">Mesa 5 — Mesero: Carlos</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
            Activo
          </span>
        </div>
        <div className="space-y-2">
          {[
            { name: "🍔 Hamburguesa Angus", qty: 2, price: "$12.50" },
            { name: "🥗 Ensalada César", qty: 1, price: "$8.00" },
            { name: "🍟 Papas Rústicas", qty: 2, price: "$5.50" },
            { name: "🥤 Limonada Natural", qty: 3, price: "$3.00" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-surface-card/60 rounded-xl px-4 py-2.5 border border-white/5"
            >
              <span className="text-sm text-white/70">{item.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/40 font-bold">x{item.qty}</span>
                <span className="text-xs text-primary font-black">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <span className="text-sm font-bold text-white/60">Total</span>
          <span className="text-lg font-black text-primary">$49.50</span>
        </div>
        <button className="w-full bg-primary/20 hover:bg-primary/30 text-primary font-black text-xs uppercase tracking-widest py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Enviar a Cocina
        </button>
      </div>
    ),
  },
  {
    id: 2,
    label: "Clic 2",
    title: "Inventario",
    description:
      "Sin que nadie lo piense, el sistema descuenta los ingredientes que ese plato necesitó. Sabes en tiempo real qué te queda y qué se está por acabar.",
    icon: Package,
    color: "text-amber-400",
    bgColor: "bg-amber-500/15",
    borderColor: "border-amber-500/30",
    glowColor: "shadow-amber-500/20",
    mockup: (
      <div className="space-y-3">
        <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
          <ChefHat className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-white/80 font-medium">
            Descuento automático — Receta: Hamburguesa Angus x2
          </span>
        </div>
        <div className="space-y-2">
          {[
            { name: "Pan brioche", before: "120", after: "118", status: "ok" },
            { name: "Carne Angus 200g", before: "45", after: "43", status: "ok" },
            { name: "Lechuga", before: "10", after: "8", status: "warning" },
            { name: "Queso cheddar", before: "60", after: "58", status: "ok" },
            { name: "Salsa especial", before: "5", after: "3", status: "critical" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-surface-card/60 rounded-xl px-4 py-2.5 border border-white/5"
            >
              <span className="text-sm text-white/70">{item.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/30 line-through">{item.before}</span>
                <ArrowRight className="w-3 h-3 text-white/20" />
                <span
                  className={`text-xs font-black ${
                    item.status === "critical"
                      ? "text-red-400"
                      : item.status === "warning"
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {item.after} u
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-amber-300 font-semibold flex items-center gap-2">
          ⚠️ Alerta: Salsa especial está por agotarse (3 unidades)
        </div>
      </div>
    ),
  },
  {
    id: 3,
    label: "Clic 3",
    title: "Vuelve",
    description:
      "Aquí no termina la venta, empieza la relación. El sistema cierra la experiencia del cliente para que la próxima vez, vuelva.",
    icon: Heart,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/15",
    borderColor: "border-emerald-500/30",
    glowColor: "shadow-emerald-500/20",
    mockup: (
      <div className="space-y-3">
        <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
          <Heart className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-white/80 font-medium">
            Experiencia del cliente — Mesa 5
          </span>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <p className="text-white font-black text-lg mb-1">¡Experiencia completada!</p>
          <p className="text-emerald-300/70 text-sm">
            El cliente recibió su beneficio de fidelización
          </p>
        </div>
        <div className="space-y-2">
          {[
            { label: "Pedido registrado", done: true },
            { label: "Cocina notificada", done: true },
            { label: "Inventario actualizado", done: true },
            { label: "Fidelización activada", done: true },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-surface-card/60 rounded-xl px-4 py-2.5 border border-white/5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-white/70 font-medium">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-emerald-500/20 to-primary/20 rounded-xl px-4 py-3 text-xs text-white/70 font-bold text-center">
          🔁 Próxima vez, este cliente es reconocido automáticamente
        </div>
      </div>
    ),
  },
];

export default function ThreeClicksDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep];

  return (
    <section id="como-funciona" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      {/* Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[180px] -translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <MousePointerClick className="w-3.5 h-3.5" />
            Simulador Interactivo
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading mb-6">
            Cómo funciona —{" "}
            <span className="text-gradient-orange">Pide, Sirve, Vuelve</span>
            <br />
            <span className="text-white/60 text-xl sm:text-2xl font-semibold">
              en 3 clics
            </span>
          </h2>
          <p className="text-white/50 text-base max-w-lg mx-auto">
            Haz clic en cada paso para ver exactamente qué pasa en tu restaurante.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
          {/* Left: Step Selector */}
          <div className="space-y-4">
            {steps.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left glass-card rounded-2xl p-6 border transition-all duration-300 group ${
                  activeStep === i
                    ? `${step.borderColor} shadow-xl ${step.glowColor}`
                    : "border-white/5 hover:border-white/15"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Step icon */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                      activeStep === i ? step.bgColor : "bg-white/5"
                    }`}
                  >
                    <step.icon
                      className={`w-6 h-6 transition-colors ${
                        activeStep === i ? step.color : "text-white/30"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] font-black uppercase tracking-[0.2em] ${
                          activeStep === i ? step.color : "text-white/30"
                        }`}
                      >
                        {step.label}
                      </span>
                      {activeStep === i && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      )}
                    </div>
                    <h3
                      className={`text-lg font-black transition-colors ${
                        activeStep === i ? "text-white" : "text-white/50"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm mt-1.5 leading-relaxed transition-colors ${
                        activeStep === i ? "text-white/60" : "text-white/30"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: Live Mockup */}
          <div className="sticky top-28">
            <div
              className={`glass-card rounded-3xl p-6 sm:p-8 border ${current.borderColor} shadow-xl ${current.glowColor} transition-all duration-500`}
            >
              {/* Mockup Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl ${current.bgColor} flex items-center justify-center`}>
                    <current.icon className={`w-4 h-4 ${current.color}`} />
                  </div>
                  <div>
                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${current.color}`}>
                      {current.label}
                    </p>
                    <p className="text-sm font-bold text-white">{current.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></div>
                </div>
              </div>

              {/* Mockup Content */}
              <div className="transition-all duration-300">{current.mockup}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
