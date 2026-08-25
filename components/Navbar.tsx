"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { MessageCircle, Menu, X, ArrowRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waMessage = encodeURIComponent(
    "¡Hola! Vengo de la landing de Pide, Sirve, Vuelve y deseo agendar una demo para mi restaurante."
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-6">
      <nav
        className={`max-w-6xl mx-auto transition-all duration-300 rounded-full px-5 sm:px-8 py-3 flex items-center justify-between ${
          isScrolled
            ? "bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/80 ring-1 ring-white/5"
            : "bg-[#0a0a0a]/60 backdrop-blur-md border border-white/10 shadow-lg"
        }`}
      >
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <a
            href="https://activaqr.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center transition-transform hover:scale-105 shrink-0"
            title="Ir a ActivaQR"
          >
            {/* Logo ActivaQR */}
            <Image
              src="https://www.activaqr.com/_next/image?url=%2Fimages%2Flogo_header.png&w=128&q=75"
              alt="ActivaQR Logo"
              width={110}
              height={26}
              className="h-5 sm:h-6 w-auto object-contain brightness-0 invert"
              priority
              unoptimized
            />
          </a>
          <span className="hidden sm:inline-block w-px h-5 bg-white/20"></span>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-black uppercase tracking-wider text-primary"
          >
            <Sparkles className="w-3 h-3 text-primary animate-pulse" />
            Pide, Sirve, Vuelve
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="#que-incluye"
            className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors"
          >
            Qué incluye
          </a>
          <a
            href="#como-funciona"
            className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors"
          >
            Cómo funciona
          </a>
          <a
            href="#por-que-elegirnos"
            className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors"
          >
            Beneficios
          </a>
          <a
            href="#tiempos"
            className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors"
          >
            Tiempos
          </a>
          <a
            href="#precios"
            className="text-[13px] font-semibold text-primary hover:text-primary-hover transition-colors"
          >
            Precios
          </a>
          <a
            href="#faq"
            className="text-[13px] font-semibold text-white/70 hover:text-white transition-colors"
          >
            FAQ
          </a>
        </div>

        {/* CTA Actions */}
        <div className="flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-black text-xs sm:text-[13px] uppercase tracking-[0.12em] shadow-lg shadow-primary/25 hover:bg-primary-hover hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
          >
            <MessageCircle className="w-4 h-4 shrink-0 group-hover:rotate-12 transition-transform" />
            <span>Agendar Demo</span>
            <ArrowRight className="w-3.5 h-3.5 hidden sm:inline-block group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2 rounded-full text-white/80 hover:text-white bg-white/5 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-3 p-6 rounded-3xl bg-[#0d0d12]/95 backdrop-blur-2xl border border-white/15 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Pide, Sirve, Vuelve
              </span>
              <span className="text-[11px] text-white/50">Por ActivaQR</span>
            </div>
            <a
              href="#problema"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              El problema
            </a>
            <a
              href="#que-incluye"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              Qué incluye tu sistema
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              Cómo funciona (3 Clics)
            </a>
            <a
              href="#por-que-elegirnos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              Por qué los dueños lo eligen
            </a>
            <a
              href="#tiempos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              Tiempos de entrega
            </a>
            <a
              href="#precios"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-primary hover:text-primary-hover py-1.5"
            >
              Precios y Financiación
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-white py-1.5"
            >
              Preguntas frecuentes
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full bg-primary text-white py-3 rounded-2xl font-black text-center text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
            >
              <MessageCircle className="w-4 h-4" />
              Chatear al WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
