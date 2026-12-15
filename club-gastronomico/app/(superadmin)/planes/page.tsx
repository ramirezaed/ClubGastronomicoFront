"use client";

import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { usePlans } from "@/hook/usePlans";
import { Edit3, Plus, Package } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Badge, PageHeader, btnPrimary, btnSubtle, btnSubtle1, cardClass } from "@/app/components/admin/ui";

export default function PlansPage() {
  const { plans, loading, error, fetchPlans } = usePlans();

  //se ejecuta automaticamente dps de renderizar el componente
  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  // funcion para obtener despues de preionar el boton reintentar
  const loadPlans = () => {
    fetchPlans();
  };

  if (loading) {
    return <LoadingState theme="admin" title="Cargando lista de planes" description="Espere un momento por favor" />;
  }
  if (error) {
    return <ErrorState theme="admin" title={error} onRetry={loadPlans} />;
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Package}
        title="Planes"
        subtitle="Gestiona las suscripciones y tarifas de la plataforma"
        // actions={
        //   <Link href="/planes/newPlan/" className={btnPrimary}>
        //     <Plus className="w-4 h-4" />
        //     Nuevo plan
        //   </Link>
        // }
      />

      {plans.length === 0 ? (
        <div className={`${cardClass} mx-auto w-full max-w-md p-12 text-center`}>
          <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-500">No existen planes registrados actualmente.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.id} className={`${cardClass} flex flex-col p-6 transition-colors hover:border-blue-200`}>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                  <Package className="h-5 w-5 text-blue-600" />
                </div>

                <Badge tone={plan.is_active ? "emerald" : "red"}>{plan.is_active ? "Activo" : "Inactivo"}</Badge>
              </div>

              <h2 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">{plan.name}</h2>

              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight text-slate-900">${plan.price}</span>
                <span className="text-sm text-slate-500">/mes</span>
              </div>

              <p className="mt-4 min-h-[40px] text-sm leading-relaxed text-slate-500">{plan.description}</p>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <Link href={`/planes/${plan.id}`} className={`${btnSubtle1} w-full `}>
                  <Edit3 className="h-4 w-4" />
                  Editar plan
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
