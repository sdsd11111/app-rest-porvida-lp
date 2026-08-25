"use client";

import React from "react";
import { CreditCard, Check, ShieldCheck, Sparkles, MessageCircle, ArrowRight } from "lucide-react";

export default function PricingSection() {
  const waMessage = encodeURIComponent(
    "¡Hola! Vi los precios de Pide, Sirve, Vuelve ($600 primer año / $150 renovación) y deseo agendar una demo o consultar formas de pago con Payphone."
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <section id="precios" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em] mb-6">
            <CreditCard className="w-3.5 h-3.5" />
            Inversión Transparente
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading mb-6">
            Precios claros,{" "}
            <span className="text-gradient-orange">sin sorpresas</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Sin costos ocultos ni mensualidades sorpresa. Todo listo para que tu restaurante facture desde el primer día.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {/* Card 1: Instalación + Primer Año */}
          <div className="relative glass-card rounded-[2.5rem] p-8 sm:p-10 border-2 border-primary/40 shadow-glow-primary flex flex-col justify-between overflow-hidden group">
            {/* Top Tag */}
            <div className="absolute -top-px right-10 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-b-xl shadow-lg">
              ⭐ Todo Incluido
            </div>

            <div>
              <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mb-2">
                <Sparkles className="w-4 h-4" />
                Paso Inicial
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">
                Instalación + primer año
              </h3>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">$600</span>
                <span className="text-white/40 text-sm font-bold uppercase tracking-wider">/ primer año</span>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Incluye tu sitio web, menú digital, comandas para cocina, inventario automático y todo el proceso de configuración (menú, recetas, mesas).
              </p>

              {/* Payphone Financing Highlight */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-xs">
                    💳
                  </div>
                  <span className="text-xs font-black text-white uppercase tracking-wider">
                    ¿Prefieres pagar en cuotas?
                  </span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  ¿No tienes los $600 de una sola vez? <strong className="text-white">Fracciónalo hasta en 12 cuotas</strong> con tu tarjeta, a través de <strong className="text-primary">Payphone</strong>.
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {[
                  "Sitio web propio y menú digital con fotos",
                  "Sistema de comandas directas para cocina",
                  "Inventario automático por receta de cada plato",
                  "Configuración completa de tus mesas, platos e ingredientes",
                  "Capacitación rápida de 1 solo clic para meseros",
                  "Soporte continuo y mantenimiento sin costo técnico",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-white/80 font-medium">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-black text-xs sm:text-sm uppercase tracking-[0.15em] text-center shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4" />
              Contratar con Instalación
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Renovación Anual */}
          <div className="relative glass-card rounded-[2.5rem] p-8 sm:p-10 border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-white/40 text-xs font-black uppercase tracking-widest mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Continuidad Total
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">
                Renovación anual
              </h3>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">$150</span>
                <span className="text-white/40 text-sm font-bold uppercase tracking-wider">/ año (desde año 2)</span>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6">
                A partir del segundo año, solo pagas $150 al año. Incluye hosting, dominio y mantenimiento. Nosotros seguimos cuidando que todo funcione, tú sigues atendiendo tu restaurante.
              </p>

              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 mb-8">
                <p className="text-xs text-emerald-300 font-bold leading-relaxed">
                  ✅ Sin mensualidades. Solo $150 una vez al año para que todo siga funcionando impecable.
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {[
                  "Hosting de alta velocidad certificado",
                  "Renovación de dominio web incluida",
                  "Mantenimiento técnico preventivo",
                  "Actualizaciones de plataforma continuas",
                  "Soporte prioritario ante cualquier cambio de menú",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-white/80 font-medium">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white/10 hover:bg-white/15 text-white py-4 rounded-full font-black text-xs sm:text-sm uppercase tracking-[0.15em] text-center border border-white/10 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-primary" />
              Consultar detalles
            </a>
          </div>
        </div>

        {/* Summary Table */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h4 className="text-lg font-black text-white uppercase tracking-wider">
              Tabla resumen
            </h4>
          </div>

          <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-white/40 text-[11px] font-black uppercase tracking-[0.15em]">
                    <th className="py-4 px-6">Concepto</th>
                    <th className="py-4 px-6">Costo</th>
                    <th className="py-4 px-6">Forma de pago</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-bold text-white">
                      Instalación + primer año
                    </td>
                    <td className="py-4 px-6 font-black text-primary text-base">
                      $600
                    </td>
                    <td className="py-4 px-6 text-white/70">
                      Contado o hasta <strong className="text-white">12 cuotas</strong> (Payphone)
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 font-bold text-white">
                      Renovación (desde el año 2)
                    </td>
                    <td className="py-4 px-6 font-black text-emerald-400 text-base">
                      $150/año
                    </td>
                    <td className="py-4 px-6 text-white/70">
                      Contado
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
