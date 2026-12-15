"use client";

import type { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

/* --------------------------------------------------------------------------
   Primitivos visuales del panel SuperAdmin
   Estilo empresarial: sidebar azul oscuro + contenido blanco/gris con azul.
   -------------------------------------------------------------------------- */

export const cardClass = "rounded-xl border border-slate-200 bg-white shadow-sm";

export const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50";

export const btnSubtle =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900";

export const btnSubtle1 =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700";

export const thClass = "px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500";

export const tdClass = "px-5 py-3.5 text-sm text-slate-700";

/* -------------------------------------------------------------------------- */

interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

export function PageHeader({ icon: Icon, title, subtitle, actions, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
            <Icon className="h-5 w-5 text-blue-600" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
          </div>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>

      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const badgeTones = {
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  red: "border-red-200 bg-red-50 text-red-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  purple: "border-purple-200 bg-purple-50 text-purple-700",
  neutral: "border-slate-200 bg-slate-100 text-slate-600",
};

export type BadgeTone = keyof typeof badgeTones;

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeTones[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatusPill({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${active ? "text-emerald-600" : "text-red-600"}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-red-500"}`} />
      {active ? "Activo" : "Inactivo"}
    </span>
  );
}

const rolePresentation: Record<string, { label: string; tone: BadgeTone }> = {
  SuperAdmin: { label: "Administrador", tone: "purple" },
  owner: { label: "Propietario", tone: "blue" },
  employee: { label: "Empleado", tone: "emerald" },
};

export function RoleBadge({ name }: { name: string }) {
  const presentation = rolePresentation[name] ?? { label: name, tone: "neutral" as BadgeTone };
  return <Badge tone={presentation.tone}>{presentation.label}</Badge>;
}
