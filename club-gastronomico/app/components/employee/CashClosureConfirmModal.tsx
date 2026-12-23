"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { ModalConfirmacion } from "@/app/components/ui/ModalConfirmacion";

interface CashClosureConfirmModalProps {
  open: boolean;
  expectedAmount: number;
  declaredAmount: number;
  difference: number;
  notes?: string;
  submitting: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

function formatMoney(value: number) {
  return `$${Math.abs(value).toLocaleString("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function formatDifference(value: number) {
  if (value === 0) return "$0";
  return `${value > 0 ? "+" : "-"}${formatMoney(value)}`;
}

export function CashClosureConfirmModal({
  open,
  expectedAmount,
  declaredAmount,
  difference,
  notes,
  submitting,
  error,
  onClose,
  onConfirm,
}: CashClosureConfirmModalProps) {
  const differenceClass =
    difference === 0 ? "text-emerald-700" : difference > 0 ? "text-blue-700" : "text-red-600";

  return (
    <ModalConfirmacion
      open={open}
      onClose={() => !submitting && onClose()}
      title="Confirmar cierre de caja"
      maxWidth="md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Volver
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Registrando...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Sí, registrar cierre
              </>
            )}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50">
            <AlertCircle className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">¿Registrar el cierre de caja?</p>
            <p className="mt-1 text-sm text-slate-500">
              El próximo resumen del turno comenzará desde la fecha y hora de este cierre.
            </p>
          </div>
        </div>

        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Monto esperado</span>
            <span className="font-semibold text-slate-800 tabular-nums">{formatMoney(expectedAmount)}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-500">Monto contado</span>
            <span className="font-semibold text-slate-800 tabular-nums">{formatMoney(declaredAmount)}</span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-2">
            <span className="text-slate-500">Diferencia</span>
            <span className={`font-semibold tabular-nums ${differenceClass}`}>{formatDifference(difference)}</span>
          </div>
          {notes && (
            <div className="border-t border-slate-200 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Observación</p>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700">{notes}</p>
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </ModalConfirmacion>
  );
}
