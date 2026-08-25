"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  const waMessage = encodeURIComponent(
    "¡Hola! Tengo una consulta sobre Pide, Sirve, Vuelve para mi restaurante."
  );
  const waUrl = `https://wa.me/593963410409?text=${waMessage}`;

  return (
    <footer className="relative pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="https://activaqr.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <Image
                src="https://www.activaqr.com/_next/image?url=%2Fimages%2Flogo_header.png&w=128&q=75"
                alt="ActivaQR Logo"
                width={100}
                height={24}
                className="h-5 w-auto object-contain brightness-0 invert"
                unoptimized
              />
              <span className="text-white/20 text-sm">|</span>
              <span className="text-sm font-black text-primary uppercase tracking-wider">
                Pide, Sirve, Vuelve
              </span>
            </a>
            <p className="text-xs text-white/30 max-w-sm text-center md:text-left">
              Sistema para restaurantes que organiza pedidos, inventario y
              fidelización de clientes en 3 clics.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-white/40">
            <a href="#que-incluye" className="hover:text-white transition-colors">
              Qué incluye
            </a>
            <a href="#como-funciona" className="hover:text-white transition-colors">
              Cómo funciona
            </a>
            <a href="#por-que-elegirnos" className="hover:text-white transition-colors">
              Beneficios
            </a>
            <a href="#tiempos" className="hover:text-white transition-colors">
              Tiempos
            </a>
            <a href="#precios" className="text-primary hover:text-primary-hover transition-colors font-bold">
              Precios
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          {/* WhatsApp */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-primary/30 px-5 py-2.5 rounded-full text-xs font-bold transition-all"
          >
            <MessageCircle className="w-4 h-4 text-primary" />
            +593 96 341 0409
          </a>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/20">
          <p>© {new Date().getFullYear()} ActivaQR — Pide, Sirve, Vuelve. Todos los derechos reservados.</p>
          <p>
            Hecho con 🧡 en Ecuador por{" "}
            <a
              href="https://activaqr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-hover transition-colors"
            >
              ActivaQR
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
