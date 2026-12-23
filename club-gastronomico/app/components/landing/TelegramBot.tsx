import { Bot, CheckCircle } from "lucide-react";

export default function TelegramBot() {
  return (
    <section className="relative bg-[#16294A] px-6 py-20 text-white">
      {/* Efecto decorativo superior */}
      <div className="absolute left-0 right-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#1E88E5] to-transparent" />

      {/* Efecto decorativo inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[#1E88E5] to-transparent" />

      <div className="container mx-auto">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2">
              <Bot className="mr-2 h-5 w-5 text-blue-300" />
              <span className="font-semibold text-blue-200">Innovación en IA</span>
            </div>
            <h2 className="mb-4 text-4xl font-bold tracking-tight">Tu asistente IA en Telegram</h2>
            <p className="mb-6 text-xl text-slate-300">
              Un empleado virtual disponible 24/7 para tomar pedidos.
            </p>
            <ul className="mb-8 space-y-3">
              {[
                "Toma pedidos automáticamente",
                "Responde preguntas frecuentes",
                "Recomienda productos",
                "Integración total con tu sistema",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-slate-100">
                  <CheckCircle className="h-5 w-5 text-blue-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-4 shadow-2xl">
              <div className="rounded-2xl bg-white p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E88E5]">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">ClubGastronomicoBot</p>
                    <p className="text-xs text-slate-500">online</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="text-sm text-slate-800">🍕 Hola! ¿Qué te gustaría pedir hoy?</p>
                  </div>
                  <div className="ml-auto max-w-[80%] rounded-lg bg-blue-50 p-3">
                    <p className="text-sm text-slate-800">Quiero 2 pizzas muzzarella</p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="text-sm text-slate-800">✅ Perfecto! Son $20.000. ¿Confirmas el pedido?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
