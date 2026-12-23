"use client";

import { CheckCircle, Crown, Star } from "lucide-react";
import Link from "next/link";

export default function Planes() {
  return (
    <section id="planes" className="bg-[#F3F5F9] px-6 py-20">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900">
            Elige el plan perfecto para tu negocio
          </h2>
          <p className="text-xl text-slate-600">Sin sorpresas, sin costos ocultos</p>
        </div>

        <div className="mx-auto mb-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Plan Free */}
          <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-blue-200">
            <div className="flex h-full flex-col p-8">
              <div className="mb-6 text-center">
                <h3 className="text-2xl font-bold text-slate-900">Plan Free</h3>
                <p className="mt-2 text-slate-500">Perfecto para empezar</p>
              </div>
              <div className="mb-6 text-center">
                <span className="text-5xl font-bold tracking-tight text-slate-900">$0</span>
                <span className="text-slate-500">/mes</span>
              </div>
              <ul className="mb-8 grow space-y-3">
                {["Toma de pedidos básica", "Gestión de pedidos", "Reportes básicos", "Soporte por email"].map(
                  (item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700">
                      <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>

          {/* Plan Premium */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#0F1E38] bg-[#16294A] shadow-xl">
            <div className="absolute right-4 top-4 z-10 flex items-center gap-1 rounded-full bg-[#1E88E5] px-3 py-1 text-sm font-semibold text-white">
              <Star className="h-4 w-4" />
              Más popular
            </div>
            <div className="flex h-full flex-col p-8 text-white">
              <div className="mb-6 text-center">
                <div className="mb-2 flex justify-center">
                  <Crown className="h-10 w-10 text-blue-300" />
                </div>
                <h3 className="text-2xl font-bold">Plan Premium</h3>
                <p className="mt-2 text-slate-300">Para negocios en crecimiento</p>
              </div>
              <div className="mb-6 text-center">
                <span className="text-5xl font-bold tracking-tight">$49.000</span>
                <span className="text-slate-300">/mes</span>
              </div>
              <ul className="mb-8 grow space-y-3">
                {[
                  "Toma de pedidos con IA",
                  "Reportes Enfocados",
                  "Agente IA en Telegram",
                  "Soporte prioritario 24/7",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 shrink-0 text-blue-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Botón centrado debajo */}
        <div className="flex justify-center">
          <Link
            href="/register"
            className="inline-block rounded-lg bg-blue-600 px-8 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Comenzar Ahora
          </Link>
        </div>
      </div>
    </section>
  );
}
