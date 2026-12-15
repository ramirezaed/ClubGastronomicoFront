"use client";

import { AlertTriangle } from "lucide-react";
import { AuthBackground } from "@/app/components/auth/authBackground";
import { AuthCard } from "@/app/components/auth/authcard";

interface ErrorStateProps {
  title: string;
  subtitle?: string;
  message?: string;
  description?: string;
  retryText?: string;
  onRetry?: () => void;
  theme?: "light" | "admin";
}

export function ErrorState({
  title,
  subtitle,
  message,
  description,
  retryText = "Reintentar",
  onRetry,
  theme = "light",
}: ErrorStateProps) {
  if (theme === "admin") {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="h-0.5 bg-red-500/70" />

            <div className="p-8 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-100 bg-red-50">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>

              <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}

              {(message || description) && (
                <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-left">
                  {message && <p className="text-sm font-medium text-amber-800">{message}</p>}
                  {description && <p className="mt-1 text-sm text-amber-700/80">{description}</p>}
                </div>
              )}

              {onRetry && (
                <button
                  onClick={onRetry}
                  className="mt-6 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 cursor-pointer"
                >
                  {retryText}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthBackground>
      <AuthCard icon={AlertTriangle} title={title} subtitle={subtitle}>
        <div className="space-y-6 text-center">
          {(message || description) && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              {message && <p className="text-amber-800 font-medium">{message}</p>}

              {description && <p className="text-sm text-amber-700/70 mt-2">{description}</p>}
            </div>
          )}

          {onRetry && (
            <button
              onClick={onRetry}
              className="
                w-full
                bg-gray-900
                text-white
                py-3
                rounded-2xl
                font-semibold
                hover:bg-gray-800
                transition-all
                duration-200
                transform
                hover:scale-[1.02]
                hover:shadow-lg
                cursor-pointer
                text-sm
                tracking-wide
              "
            >
              {retryText}
            </button>
          )}
        </div>
      </AuthCard>
    </AuthBackground>
  );
}
