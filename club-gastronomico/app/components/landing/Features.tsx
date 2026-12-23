// app/components/landing/Features.tsx
import { Menu, ClipboardList, Users, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Menu,
    title: "Menús Digitales",
    description: "Crea y actualiza menús fácilmente.",
  },
  {
    icon: ClipboardList,
    title: "Toma de Pedidos",
    description: "Sistema de pedidos intuitivo.",
  },
  {
    icon: Users,
    title: "Gestión de Empleados",
    description: "Crea cuentas para empleados. Define roles.",
  },
  {
    icon: BarChart3,
    title: "Reportes Avanzados",
    description: "Análisis detallados de ventas, productos más vendidos y métricas clave.",
  },
];

export default function Features() {
  return (
    <section id="servicios" className="bg-white px-6 py-20">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-slate-900">
            Todo lo que necesitas para <span className="text-[#1E88E5]">gestionar tu negocio</span>
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-slate-600">
            Herramientas poderosas para optimizar cada aspecto de tu operación
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                <feature.icon className="h-6 w-6 text-[#1E88E5]" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
