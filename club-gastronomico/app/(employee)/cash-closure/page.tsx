"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  DollarSign,
  History,
  Package,
  RefreshCw,
  Wallet,
  X,
} from "lucide-react";
import { useCashClosure } from "@/hook/useCashClosure";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { ErrorState } from "@/app/components/ui/errorState";
import Pagination from "@/app/components/ui/pagination";
import { CashClosureConfirmModal } from "@/app/components/employee/CashClosureConfirmModal";
import {
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
  labelClass,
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

export default function CashClosurePage() {
  const { summary, closures, pagination, loading, error, closing, fetchCashData, submitClosure } =
    useCashClosure();

  const [declaredInput, setDeclaredInput] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchCashData(1);
  }, [fetchCashData]);

  const parsedDeclared = Number(declaredInput);
  const hasValidDeclared =
    declaredInput.trim() !== "" && Number.isFinite(parsedDeclared) && parsedDeclared >= 0;
  const previewDifference =
    hasValidDeclared && summary
      ? Math.round((parsedDeclared - summary.expected_amount) * 100) / 100
      : 0;

  const handleOpenConfirm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!hasValidDeclared || closing) return;
    setModalError(null);
    setConfirmOpen(true);
  };

  const handleConfirmClosure = async () => {
    if (!summary || !hasValidDeclared) return;

    setModalError(null);
    try {
      await submitClosure({
        declared_amount: parsedDeclared,
        notes: notes.trim() || undefined,
      });

      setConfirmOpen(false);
      setDeclaredInput("");
      setNotes("");
      setSuccessMessage("Cierre de caja registrado correctamente.");
      await fetchCashData(1, true);
    } catch (error) {
      setModalError(error instanceof Error ? error.message : "Error al registrar el cierre de caja");
    }
  };

  if (!summary) {
    if (error) {
      return (
        <ErrorState
          theme="admin"
          title={error}
          subtitle="Por favor inténtelo más tarde"
          onRetry={() => fetchCashData(1)}
        />
      );
    }

    return (
      <LoadingState
        theme="admin"
        title="Cargando cierre de caja"
        description="Espere un momento por favor"
      />
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Wallet}
        title="Cierre de caja"
        subtitle="Revisá el resumen del turno y registrá el monto físico contado."
        actions={
          <button
            type="button"
            onClick={() => fetchCashData(pagination.page)}
            disabled={loading}
            className={`${btnSubtle} disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Actualizar
          </button>
        }
      />

      {successMessage && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="rounded-md p-0.5 text-emerald-700 transition-colors hover:bg-emerald-100"
            aria-label="Cerrar mensaje"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchCashData(pagination.page)}
            className="w-fit rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
          >
            Reintentar
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Resumen del turno */}
        <section className={`${cardClass} flex flex-col p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
              <Wallet className="h-5 w-5 text-blue-600" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900">Resumen del turno actual</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                {summary.last_closure_at
                  ? "Calculado desde tu último cierre de caja."
                  : "Calculado desde el inicio del día actual."}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
            <p className={labelClass}>Total esperado</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
              {formatMoney(summary.expected_amount)}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Incluye los pedidos completados del período, incluidos los pedidos recibidos por el bot.
            </p>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-3.5">
              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Package className="h-3.5 w-3.5 text-slate-400" />
                Ventas
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-800 tabular-nums">{summary.total_orders}</dd>
              <p className="text-xs text-slate-500">Pedidos completados</p>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Inicio del período
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800 tabular-nums">
                {formatDateTime(summary.period_start)}
              </dd>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Último cierre
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800 tabular-nums">
                {summary.last_closure_at ? formatDateTime(summary.last_closure_at) : "Sin cierres"}
              </dd>
            </div>
          </dl>
        </section>

        {/* Formulario de cierre */}
        <section className={`${cardClass} flex flex-col p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-100 bg-emerald-50">
              <DollarSign className="h-5 w-5 text-emerald-600" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900">Registrar cierre de caja</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Ingresá el monto físico contado al finalizar el turno.
              </p>
            </div>
          </div>

          <form onSubmit={handleOpenConfirm} className="mt-6 flex flex-1 flex-col space-y-4">
            <div>
              <label htmlFor="declared-amount" className={labelClass}>
                Monto físico contado
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm text-slate-400">
                  $
                </span>
                <input
                  id="declared-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={declaredInput}
                  onChange={(e) => setDeclaredInput(e.target.value)}
                  placeholder="0"
                  className={`${inputClass} pl-7 tabular-nums`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="cash-closure-notes" className={labelClass}>
                Observación <span className="normal-case tracking-normal text-slate-400">(opcional)</span>
              </label>
              <textarea
                id="cash-closure-notes"
                rows={3}
                maxLength={300}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej.: faltante en cambio, vuelto pendiente..."
                className={`${inputClass} resize-none`}
              />
              <p className="mt-1 text-right text-xs text-slate-400">{notes.length}/300</p>
            </div>

            {hasValidDeclared && (
              <div
                className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-sm ${
                  previewDifference === 0
                    ? "border-emerald-200 bg-emerald-50/70"
                    : previewDifference > 0
                      ? "border-blue-200 bg-blue-50/70"
                      : "border-red-200 bg-red-50/70"
                }`}
              >
                <span className="text-slate-600">Diferencia estimada</span>
                <span className={`font-semibold tabular-nums ${differenceTextClass(previewDifference)}`}>
                  {formatDifference(previewDifference)}
                </span>
              </div>
            )}

            <div className="mt-auto pt-1">
              <button
                type="submit"
                disabled={!hasValidDeclared || closing}
                className={`${btnPrimary} w-full`}
              >
                <CheckCircle2 className="h-4 w-4" />
                Confirmar cierre
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Historial */}
      <section className={`${cardClass} overflow-hidden`}>
        <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
              <History className="h-4 w-4 text-slate-600" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Historial de cierres</h2>
              <p className="mt-0.5 text-sm text-slate-500">Tus cierres de caja registrados.</p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {pagination.total} {pagination.total === 1 ? "cierre" : "cierres"}
          </span>
        </div>

        <div className={`overflow-x-auto ${loading ? "opacity-60 transition-opacity" : ""}`}>
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60">
                <th className={thClass}>Fecha</th>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {closures.length > 0 ? (
                closures.map((closure: CashClosure) => (
                  <tr key={closure.id} className="transition-colors hover:bg-slate-50">
                    <td className={`${tdClass} whitespace-nowrap tabular-nums`}>
                      {formatDateTime(closure.created_at)}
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
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50">
                        <History className="h-5 w-5 text-slate-400" />
                      </span>
                      <p className="mt-3 text-sm font-medium text-slate-600">
                        Todavía no registraste cierres de caja
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Cuando confirmes tu primer cierre, aparecerá en este historial.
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
              onPageChange={(page) => fetchCashData(page)}
              isLoading={loading}
              theme="admin"
            />
          </div>
        )}
      </section>

      <CashClosureConfirmModal
        open={confirmOpen}
        expectedAmount={summary.expected_amount}
        declaredAmount={hasValidDeclared ? parsedDeclared : 0}
        difference={previewDifference}
        notes={notes.trim() || undefined}
        submitting={closing}
        error={modalError}
        onClose={() => {
          if (!closing) {
            setConfirmOpen(false);
            setModalError(null);
          }
        }}
        onConfirm={handleConfirmClosure}
      />
    </div>
  );
}
