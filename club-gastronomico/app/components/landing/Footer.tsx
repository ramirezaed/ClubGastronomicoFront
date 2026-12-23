"use client";

import { Store, Phone, MapPin, ArrowUp, Clock } from "lucide-react";

export default function Footer() {
  // función para volver arriba
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear(); // el año se actualiza solo

  return (
    <footer className="relative bg-[#0F1E38] text-white">
      {/* Efecto decorativo superior */}
      <div className="absolute left-0 right-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#1E88E5] to-transparent" />

      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Todo centrado */}
        <div className="flex flex-col items-center text-center">
          {/* Club Gastronomico - Centrado */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="rounded-lg bg-[#1E88E5] p-2">
              <Store className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Club Gastronómico</h2>
          </div>

          {/* Descripción debajo */}
          <p className="mx-auto mb-12 max-w-2xl text-sm leading-relaxed text-slate-300">
            Solución integral para la gestión de locales de comida. Optimiza tus operaciones, controla inventarios y
            aumenta tus ventas con nuestra plataforma inteligente.
          </p>

          {/* Título Contacto */}
          <h3 className="relative mb-6 inline-block text-lg font-semibold text-blue-300">
            Contacto
            <div className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-[#1E88E5]" />
          </h3>

          {/* Datos de contacto */}
          <div className="mb-12 flex flex-wrap justify-center gap-6 md:gap-8">
            <div className="group flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-300 transition-transform group-hover:scale-110" />
              <span className="text-sm text-slate-300">Corrientes, Argentina</span>
            </div>
            <div className="group flex items-center gap-2">
              <Phone className="h-5 w-5 text-blue-300 transition-transform group-hover:scale-110" />
              <span className="text-sm text-slate-300">+54 379 4768775</span>
              <span className="text-sm text-slate-300">+54 379 5001461</span>
            </div>
            <div className="group flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-300 transition-transform group-hover:scale-110" />
              <span className="text-sm text-slate-300">Lun - Vie: 9:00 - 18:00</span>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="my-8 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-center gap-4 text-sm text-slate-400 md:flex-row">
          <div>&copy; {currentYear} Club Gastronómico. Todos los derechos reservados.</div>
        </div>
      </div>

      {/* Botón para volver arriba */}
      <button
        onClick={scrollToTop}
        className="group fixed bottom-8 right-8 z-50 cursor-pointer rounded-full bg-[#1E88E5] p-3 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1E4E8C]"
        aria-label="Volver arriba"
      >
        <ArrowUp className="h-5 w-5 text-white group-hover:animate-bounce" />
      </button>
    </footer>
  );
}
