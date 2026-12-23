"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/* --------------------------------------------------------------------------
   Primitivos visuales de la vista de informes del owner.
   Solo estilos: no contienen lógica de negocio ni acceso a datos.
   -------------------------------------------------------------------------- */

export const reportCardClass =
  "rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]";

export const reportInnerCardClass = "rounded-lg border border-slate-200/80 bg-slate-50/50";

export const reportButtonClass =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-600/15 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.99]";

export const reportDateInputClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

export const reportFieldLabelClass = "text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500";

/* -------------------------------------------------------------------------- */

interface ReportDateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  max?: string;
  className?: string;
}

export function ReportDateField({
  label,
  value,
  onChange,
  max,
  className = "w-full sm:w-[168px]",
}: ReportDateFieldProps) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <span className={reportFieldLabelClass}>{label}</span>
      <input
        type="date"
        value={value}
        max={max}
        onChange={(e) => {
          const value = e.target.value;
          if (max && value && value > max) return;
          onChange(value);
        }}
        className={reportDateInputClass}
      />
    </label>
  );
}

interface ReportStatProps {
  label: string;
  value: ReactNode;
}

export function ReportStat({ label, value }: ReportStatProps) {
  return (
    <div className="min-w-0">
      <p className={reportFieldLabelClass}>{label}</p>
      <p className="mt-0.5 truncate text-sm font-semibold text-slate-800 tabular-nums">{value}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

interface EmptyReportStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  compact?: boolean;
}

export function EmptyReportState({ icon: Icon, title, description, compact = false }: EmptyReportStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        compact ? "py-8" : "rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-6 py-12"
      }`}
    >
      <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
        <Icon className="h-5 w-5 text-slate-400" />
      </span>
      <p className="text-sm font-medium text-slate-600">{title}</p>
      {description && <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-400">{description}</p>}
    </div>
  );
}
