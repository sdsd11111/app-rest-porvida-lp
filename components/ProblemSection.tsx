"use client";

import React from "react";
import { AlertTriangle, FileX, PackageX, UserX } from "lucide-react";

const problems = [
  {
    icon: FileX,
    text: "Comandas perdidas",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  },
  {
    icon: PackageX,
    text: "Inventario que nunca cuadra",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: AlertTriangle,
    text: "Papelitos y gritos entre mesa y cocina",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
  {
    icon: UserX,
    text: "Clientes que no vuelven",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
];

export default function ProblemSection() {
  return (
    <section id="problema" className="relative py-24 sm:py-32 overflow-hidden">
      {/* BG Effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Badge */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.15em]">
            <AlertTriangle className="w-3.5 h-3.5" />
            El problema que ya conoces
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center tracking-tight mb-8 font-heading max-w-4xl mx-auto leading-tight">
          Comandas perdidas. Inventario que nunca cuadra.{" "}
          <span className="text-gradient-orange">Y clientes que no vuelven.</span>
        </h2>

        <p className="text-center text-white/50 text-base sm:text-lg max-w-2xl mx-auto mb-16 leading-relaxed font-medium">
          Meseros corriendo entre mesa y cocina con papelitos. Y al final del día,
          no sabes si el cliente que vino ayer va a volver.{" "}
          <span className="text-white/70 font-semibold">
            No es falta de esfuerzo. Es falta de un sistema que trabaje contigo, no contra ti.
          </span>
        </p>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {problems.map((p, i) => (
            <div
              key={i}
              className={`glass-card glass-card-hover rounded-2xl p-6 text-center flex flex-col items-center gap-4 border ${p.border}`}
            >
              <div
                className={`w-14 h-14 rounded-2xl ${p.bg} flex items-center justify-center`}
              >
                <p.icon className={`w-7 h-7 ${p.color}`} />
              </div>
              <p className="text-sm font-bold text-white/80">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
