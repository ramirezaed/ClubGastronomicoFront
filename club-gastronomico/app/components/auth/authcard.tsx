"use client";

import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface AuthCardProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const AuthCard = ({ icon: Icon, title, subtitle, children }: AuthCardProps) => {
  return (
    <div className="w-full max-w-md">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
        <div className="h-1 bg-linear-to-r from-[#16294A] via-[#1E88E5] to-[#1E4E8C]" />

        <div className="p-8">
          {/* Logo y título */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1E88E5] shadow-sm">
              <Icon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="mt-1 text-slate-500">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>

      {/* Texto decorativo */}
      <p className="mt-6 text-center text-sm text-slate-400">Gestiona tu negocio de manera inteligente</p>
    </div>
  );
};
