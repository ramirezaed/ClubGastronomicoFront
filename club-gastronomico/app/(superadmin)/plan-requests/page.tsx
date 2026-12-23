"use client";

import { useEffect } from "react";
import { Inbox } from "lucide-react";
import { usePlanRequests } from "@/hook/usePlanRequests";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { ErrorState } from "@/app/components/ui/errorState";
import { Badge, PageHeader, tdClass, thClass } from "@/app/components/admin/ui";
import type { PlanRequestListItem } from "@/types/planRequest.types";

function formatDateTime(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ownerName(request: PlanRequestListItem) {
  if (!request.owner) return "—";
  return `${request.owner.name} ${request.owner.lastname}`.trim() || "—";
}

export default function PlanRequestsPage() {
  const { requests, loading, error, fetchRequests } = usePlanRequests();

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando solicitudes de cambio de plan"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return (
      <ErrorState
        theme="admin"
        title={error}
        subtitle="Por favor intentelo mas tarde"
        onRetry={fetchRequests}
      />
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Inbox}
        title="Solicitudes de cambio de plan"
        subtitle="Pedidos de cambio de plan enviados por los propietarios"
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Fecha</th>
                <th className={thClass}>Solicitante</th>
                <th className={thClass}>Negocio</th>
                <th className={thClass}>Email de contacto</th>
                <th className={thClass}>Teléfono de contacto</th>
                <th className={thClass}>Mensaje</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr
                  key={request.id}
                  className="border-b border-slate-100 transition-colors hover:bg-blue-50/40"
                >
                  <td className={`${tdClass} whitespace-nowrap tabular-nums`}>
                    {formatDateTime(request.created_at)}
                  </td>

                  <td className={tdClass}>
                    <div className="font-medium text-slate-800">{ownerName(request)}</div>
                    {request.owner?.email && (
                      <div className="text-xs text-slate-500">{request.owner.email}</div>
                    )}
                  </td>

                  <td className={tdClass}>
                    <div className="font-medium text-slate-800">{request.company?.name || "—"}</div>
                    {request.company?.subscription_plan?.name && (
                      <div className="mt-1">
                        <Badge tone="blue">{request.company.subscription_plan.name}</Badge>
                      </div>
                    )}
                  </td>

                  <td className={tdClass}>{request.contact_email || "—"}</td>

                  <td className={tdClass}>{request.contact_phone || "—"}</td>

                  <td className={`${tdClass} max-w-xs whitespace-pre-wrap break-words`}>
                    {request.message || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {requests.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-slate-500">No hay solicitudes de cambio de plan registradas.</p>
          </div>
        )}
      </div>
    </div>
  );
}
