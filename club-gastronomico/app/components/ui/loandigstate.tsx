"use client";

import { LoadingBackground } from "@/app/components/ui/loadingbackground";

interface LoadingStateProps {
  title?: string;
  description?: string;
  maxWidth?: "sm" | "md" | "lg";
  theme?: "light" | "admin";
}

export function LoadingState({
  title = "Cargando...",
  description = "Por favor, espera un momento.",
  maxWidth = "sm",
  theme = "light",
}: LoadingStateProps) {
  const widthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  };

  if (theme === "admin") {
    return (
      <LoadingBackground>
        <div className="flex min-h-[70vh] items-center justify-center p-6">
          <div className={`w-full ${widthClasses[maxWidth]}`}>
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mb-5 flex justify-center">
                <div className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
              </div>

              <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
              <p className="mt-1 text-sm text-slate-500">{description}</p>
            </div>

            <p className="mt-4 text-center text-[11px] uppercase tracking-wider text-slate-400">Cargando información</p>
          </div>
        </div>
      </LoadingBackground>
    );
  }
}
