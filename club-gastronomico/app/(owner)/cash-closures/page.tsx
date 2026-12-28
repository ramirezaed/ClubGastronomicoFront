"use client";

import { useEffect, useState } from "react";
import { Eye, History, RefreshCw, Wallet } from "lucide-react";
import { useCashClosures } from "@/hook/useCashClosures";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { CashClosureDetailModal } from "@/app/components/owner/CashClosureDetailModal";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { ErrorState } from "@/app/components/ui/errorState";
import Pagination from "@/app/components/ui/pagination";
import {
  PageHeader,
  btnGhost,
  btnSubtle,
  cardClass,
  tdClass,
  thClass,
} from "@/app/components/admin/ui";
import type { CashClosure } from "@/types/cashClosure.types";

function formatMoney(value: number) {
  return `$${value.toLocaleString("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function formatDifference(value: number) {
  if (value === 0) return "$0";
  return `${value > 0 ? "+" : "-"}${formatMoney(value)}`;
}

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

function differenceTextClass(value: number) {
  if (value === 0) return "text-emerald-700";
  return value > 0 ? "text-blue-700" : "text-red-600";
}

function employeeInitials(closure: CashClosure) {
  const employee = closure.employee;
  if (!employee) return "E";
  const initials = `${employee.name} ${employee.lastname}`
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return initials || "E";
}

export default function OwnerCashClosuresPage() {
  const { closures, pagination, loading, error, fetchClosures } = useCashClosures();
  const { loading: companyLoading, hasCompany } = useOwnerCompany();
  const [selectedClosure, setSelectedClosure] = useState<CashClosure | null>(null);

  useEffect(() => {
    if (companyLoading || !hasCompany) return;
    fetchClosures(1);
  }, [fetchClosures, companyLoading, hasCompany]);

  if (companyLoading) {
    return (
      <LoadingState
        theme="admin"
        title="Verificando empresa"
        description="Espere un momento por favor"
      />
    );
  }

  if (!hasCompany) {
    return (
      <CompanyRequiredState
        subtitle="Necesitás una empresa registrada para ver los cierres de caja"
        description="Para consultar los cierres de caja del personal primero tenés que registrar los datos de tu empresa."
      />
    );
  }

  if (loading && closures.length === 0 && !error) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando cierres de caja"
        description="Espere un momento por favor"
      />
    );
  }

  if (error && closures.length === 0) {
    return <ErrorState theme="admin" title={error} onRetry={() => fetchClosures(1)} />;
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Wallet}
        title="Cierres de caja"
        subtitle="Registro de los cierres de caja realizados por el personal de tu empresa."
        actions={
          <button
            type="button"
            onClick={() => fetchClosures(pagination.page)}
            disabled={loading}
            className={`${btnSubtle} disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Actualizar
          </button>
        }
      />

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className={`${cardClass} overflow-hidden`}>
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
              <History className="h-4 w-4 text-slate-600" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Historial de cierres</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Todos los cierres registrados en la empresa, ordenados del más reciente al más antiguo.
              </p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {pagination.total} {pagination.total === 1 ? "cierre" : "cierres"}
          </span>
        </div>

        <div className={`overflow-x-auto ${loading ? "opacity-60 transition-opacity" : ""}`}>
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60">
                <th className={thClass}>Fecha</th>
                <th className={thClass}>Empleado</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Monto esperado
                </th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Monto contado
                </th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Diferencia
                </th>
                <th className={thClass}>Notas</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Detalle
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {closures.length > 0 ? (
                closures.map((closure) => (
                  <tr key={closure.id} className="transition-colors hover:bg-slate-50">
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>
                      {formatDateTime(closure.created_at)}
                    </td>
                    <td className={tdClass}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-[11px] font-semibold uppercase text-blue-700">
                          {employeeInitials(closure)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-800">
                            {closure.employee
                              ? `${closure.employee.name} ${closure.employee.lastname}`.trim()
                              : "Empleado"}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {closure.employee?.email || `ID ${closure.employee_id.slice(-6).toUpperCase()}`}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={`${tdClass} text-right font-medium text-slate-800 tabular-nums`}>
                      {formatMoney(closure.expected_amount)}
                    </td>
                    <td className={`${tdClass} text-right font-medium text-slate-800 tabular-nums`}>
                      {formatMoney(closure.declared_amount)}
                    </td>
                    <td
                      className={`${tdClass} text-right font-semibold tabular-nums ${differenceTextClass(
                        closure.difference,
                      )}`}
                    >
                      {formatDifference(closure.difference)}
                    </td>
                    <td className={tdClass}>
                      <span
                        className="block max-w-xs truncate text-slate-600"
                        title={closure.notes || undefined}
                      >
                        {closure.notes || "—"}
                      </span>
                    </td>
                    <td className={`${tdClass} text-right`}>
                      <button
                        type="button"
                        onClick={() => setSelectedClosure(closure)}
                        className={btnGhost}
                        aria-label="Ver detalle del cierre"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Ver detalle
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50">
                        <History className="h-5 w-5 text-slate-400" />
                      </span>
                      <p className="mt-3 text-sm font-medium text-slate-600">
                        Todavía no hay cierres de caja registrados
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Cuando un empleado registre su primer cierre, aparecerá en este historial.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {pagination.totalPages > 1 && (
          <div className="border-t border-slate-200 px-5 py-4 sm:px-6">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={(page) => fetchClosures(page)}
              isLoading={loading}
              theme="admin"
            />
          </div>
        )}
      </section>

      <CashClosureDetailModal closure={selectedClosure} onClose={() => setSelectedClosure(null)} />
    </div>
  );
}
