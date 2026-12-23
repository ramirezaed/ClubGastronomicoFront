// app/components/landing/CTA.tsx
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="container mx-auto text-center">
        <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900">
          ¿Listo para transformar tu negocio?
        </h2>
        <p className="mb-8 text-xl text-slate-600">
          Únete a cientos de locales que ya confían en Club Gastronómico
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          Comenzar ahora
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
