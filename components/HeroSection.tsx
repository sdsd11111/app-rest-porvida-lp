"use client";

import React from "react";
import { MessageCircle, ArrowDown, Zap, ChefHat, BarChart3 } from "lucide-react";

export default function HeroSection() {
  const waMessage = encodeURIComponent(
    "¡Hola! Vi la landing de Pide, Sirve, Vuelve y quiero agendar una demo para mi restaurante."
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-16">
      {/* Background Gradient Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[150px] -translate-y-1/3 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF6B2B]/3 rounded-full blur-[200px]"></div>
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="container mx-auto relative z-10 px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="max-w-2xl">
            {/* Live Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-8 animate-pulse-glow">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px] font-black uppercase tracking-[0.15em] text-primary">
                Sistema para Restaurantes en 3 Clics
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-8 font-heading">
              <span className="text-gradient-orange">Pide, Sirve,</span>
              <br />
              <span className="text-gradient-orange">Vuelve</span>
              <span className="block text-lg sm:text-xl md:text-2xl text-white/60 font-semibold tracking-normal mt-4 leading-relaxed font-sans">
                — el sistema que organiza tu restaurante en{" "}
                <span className="text-primary font-black">3 clics</span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/55 leading-relaxed mb-10 max-w-lg font-medium">
              Del pedido a la cocina, del inventario al cliente que vuelve.
              Sin papelitos, sin errores, sin complicaciones.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-primary text-white px-8 py-4 sm:py-5 rounded-full font-black text-sm sm:text-base uppercase tracking-[0.12em] shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:translate-y-[-3px] active:translate-y-0 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Agendar Demo Gratis
              </a>
              <a
                href="#como-funciona"
                className="bg-white/5 backdrop-blur-sm text-white px-8 py-4 sm:py-5 rounded-full font-bold text-sm sm:text-base border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-3 group"
              >
                Ver cómo funciona
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 text-white/30 text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Sin contratos
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Sin mantenimiento
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Listo en horas
              </span>
            </div>
          </div>

          {/* Right: Visual Mockup */}
          <div className="relative flex justify-center items-center">
            {/* Glow behind */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 bg-primary/15 rounded-full blur-[100px]"></div>
            </div>

            {/* 3 Floating Cards */}
            <div className="relative w-full max-w-md h-[420px]">
              {/* Card 1 - Pedido */}
              <div className="absolute top-0 left-0 sm:left-4 w-52 sm:w-56 glass-card rounded-3xl p-5 shadow-card-glass border border-white/10 animate-float z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-primary">Clic 1</p>
                    <p className="text-sm font-bold text-white">Pedido</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60 bg-white/5 rounded-xl px-3 py-2">
                    <span>🍔 Hamburguesa Clásica</span>
                    <span className="text-primary font-bold">x2</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/60 bg-white/5 rounded-xl px-3 py-2">
                    <span>🥗 Ensalada César</span>
                    <span className="text-primary font-bold">x1</span>
                  </div>
                </div>
              </div>

              {/* Card 2 - Cocina */}
              <div className="absolute top-28 right-0 sm:right-2 w-52 sm:w-56 glass-card rounded-3xl p-5 shadow-card-glass border border-white/10 animate-float z-20" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center">
                    <ChefHat className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-amber-400">Clic 2</p>
                    <p className="text-sm font-bold text-white">Inventario</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/60 bg-white/5 rounded-xl px-3 py-2">
                    <span>Pan brioche</span>
                    <span className="text-emerald-400 font-bold">120 u</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/60 bg-white/5 rounded-xl px-3 py-2">
                    <span>Lechuga</span>
                    <span className="text-amber-400 font-bold">⚠ 8 u</span>
                  </div>
                </div>
              </div>

              {/* Card 3 - Vuelve */}
              <div className="absolute bottom-0 left-6 sm:left-12 w-60 sm:w-64 glass-card rounded-3xl p-5 shadow-card-glass border border-primary/20 animate-float z-30" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-400">Clic 3</p>
                    <p className="text-sm font-bold text-white">Vuelve</p>
                  </div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3 text-xs text-emerald-300 font-semibold">
                  ✅ Experiencia cerrada — cliente fidelizado
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
