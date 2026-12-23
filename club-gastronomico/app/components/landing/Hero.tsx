"use client";

import { Zap, TrendingUp } from "lucide-react";
import Link from "next/link";

interface HeroProps {
  scrollToSection: (id: string) => void;
}

export default function Hero({ scrollToSection }: HeroProps) {
  return (
    <section id="hero" className="bg-[#F3F5F9] px-6 pb-20 pt-32">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
              <Zap className="mr-2 h-4 w-4 text-[#1E88E5]" />
              <span className="text-sm font-semibold text-blue-700">Gestión inteligente para tu negocio</span>
            </div>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
              La plataforma completa para{" "}
              <span className="text-[#1E88E5]">locales de comida</span>
            </h1>
            <p className="mb-8 text-xl text-slate-600">
              Administra tu local, crea menús digitales, gestiona pedidos. Todo desde una sola plataforma.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-8 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                Prueba gratis
              </Link>
              <button
                onClick={() => scrollToSection("planes")}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-8 py-3 text-center font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Ver Planes
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            {/* Mockup de teléfono */}
            <div className="relative h-125 w-72 rounded-3xl bg-[#16294A] p-3 shadow-2xl shadow-slate-900/25">
              <div className="absolute left-1/2 top-0 h-6 w-32 -translate-x-1/2 rounded-b-xl bg-[#16294A]" />
              <div className="h-full overflow-hidden rounded-2xl bg-white">
                <div className="bg-[#1E88E5] p-3">
                  <p className="text-sm font-bold text-white">Club Gastronómico</p>
                </div>
                <div className="space-y-3 p-3">
                  <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-2">
                    <p className="text-xs font-bold text-slate-800">🍕 Pizza Muzzarella</p>
                    <p className="text-xs text-slate-500">$11.500</p>
                  </div>
                  <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-2">
                    <p className="text-xs font-bold text-slate-800">🍔 Hamburguesa</p>
                    <p className="text-xs text-slate-500">$8.500</p>
                  </div>
                  <div className="rounded-lg border border-slate-200/80 bg-slate-50 p-2">
                    <p className="text-xs font-bold text-slate-800">🥤 Gaseosa</p>
                    <p className="text-xs text-slate-500">$5.000</p>
                  </div>
                  <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-2">
                    <p className="text-xs font-bold text-blue-700">Total: $25.000</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Badge flotante */}
            <div className="absolute -bottom-5 -left-5 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900">+245%</p>
                  <p className="text-xs text-slate-500">Crecimiento en ventas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
