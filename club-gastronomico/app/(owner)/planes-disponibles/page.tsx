"use client";

import { useEffect } from "react";
import { CreditCard, Package } from "lucide-react";
import { usePlans } from "@/hook/usePlans";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { PageHeader, btnPrimary, cardClass } from "@/app/components/admin/ui";

export default function AvailablePlansPage() {
  const { plans, loading, error, fetchPlans } = usePlans();

  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  if (loading) {
    return <LoadingState theme="admin" title="Cargando planes disponibles" description="Espere un momento por favor" />;
  }

  if (error) {
    return <ErrorState theme="admin" title={error} subtitle="Por favor intentelo mas tarde" onRetry={fetchPlans} />;
  }

  const availablePlans = plans.filter((plan) => plan.is_active);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={CreditCard}
        title="Planes disponibles"
        subtitle="Conocé los planes que podés solicitar para tu empresa"
      />

      {availablePlans.length === 0 ? (
        <div className={`${cardClass} mx-auto w-full max-w-md p-12 text-center`}>
          <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-500">No hay planes disponibles por el momento.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-2">
          {availablePlans.map((plan) => (
            <div key={plan.id} className={`${cardClass} flex flex-col p-6 transition-colors hover:border-blue-200`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                <CreditCard className="h-5 w-5 text-blue-600" />
              </div>

              <h2 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">{plan.name}</h2>

              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight text-slate-900">${plan.price}</span>
                <span className="text-sm text-slate-500">/mes</span>
              </div>

              <p className="mt-4 min-h-[40px] text-sm leading-relaxed text-slate-500">{plan.description}</p>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <button type="button" className={`${btnPrimary} w-full cursor-pointer`}>
                  Solicitar cambio de plan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
