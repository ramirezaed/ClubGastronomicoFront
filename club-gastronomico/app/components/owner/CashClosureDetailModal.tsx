"use client";

import { Calendar, MessageSquareText, UserCircle, Wallet, X } from "lucide-react";
import type { CashClosure } from "@/types/cashClosure.types";

interface CashClosureDetailModalProps {
  closure: CashClosure | null;
  onClose: () => void;
}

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

export function CashClosureDetailModal({ closure, onClose }: CashClosureDetailModalProps) {
  if (!closure) return null;

  const employee = closure.employee;
  const employeeName = employee ? `${employee.name} ${employee.lastname}`.trim() : "Empleado";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cash-closure-detail-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
              <Wallet className="h-5 w-5 text-blue-600" />
            </span>
            <div>
              <h2 id="cash-closure-detail-title" className="text-base font-semibold text-slate-900">
                Detalle del cierre de caja
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">Registro #{closure.id.slice(-6).toUpperCase()}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <UserCircle className="h-3.5 w-3.5 text-slate-400" />
                Empleado
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-900">{employeeName}</p>
              <p className="mt-0.5 truncate text-xs text-slate-500" title={employee?.email}>
                {employee?.email || "Sin email"}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                Fecha del cierre
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-900 tabular-nums">
                {formatDateTime(closure.created_at)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Esperado</p>
              <p className="mt-1.5 text-base font-semibold text-slate-900 tabular-nums">
                {formatMoney(closure.expected_amount)}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Contado</p>
              <p className="mt-1.5 text-base font-semibold text-slate-900 tabular-nums">
                {formatMoney(closure.declared_amount)}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Diferencia</p>
              <p
                className={`mt-1.5 text-base font-semibold tabular-nums ${differenceTextClass(closure.difference)}`}
              >
                {formatDifference(closure.difference)}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <MessageSquareText className="h-3.5 w-3.5 text-slate-400" />
              Observación
            </p>
            <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-700">{closure.notes || "Sin observaciones."}</p>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50/60 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
