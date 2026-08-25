"use client";

import React from "react";
import { HeartHandshake, MessageCircle } from "lucide-react";

export default function DifferentiatorSection() {
  const waMessage = encodeURIComponent(
    "¡Hola! Quiero saber más sobre cómo trabajan con restaurantes. Vengo de la landing de Pide, Sirve, Vuelve."
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto glass-card rounded-[2.5rem] p-8 sm:p-12 md:p-16 border border-primary/15 shadow-glow-primary text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-3xl bg-primary/15 flex items-center justify-center mx-auto mb-8">
            <HeartHandshake className="w-10 h-10 text-primary" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight font-heading mb-6">
            Nosotros,{" "}
            <span className="text-gradient-orange">
              no un proveedor más
            </span>
          </h2>

          <p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            No te vendemos un sistema y desaparecemos. Trabajamos junto a ti:{" "}
            <span className="text-white/80 font-semibold">
              configuramos tu menú, tus recetas, tus mesas,
            </span>{" "}
            y seguimos ahí cuando algo cambia.
          </p>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full font-black text-sm uppercase tracking-[0.12em] shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:translate-y-[-3px] active:translate-y-0 transition-all group"
          >
            <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Hablemos sobre tu restaurante
          </a>
        </div>
      </div>
    </section>
  );
}
