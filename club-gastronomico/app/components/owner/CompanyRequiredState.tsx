"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2 } from "lucide-react";
import { PageHeader, btnPrimary, btnSubtle, cardClass } from "@/app/components/admin/ui";

interface CompanyRequiredStateProps {
  subtitle: string;
  description: string;
}

export function CompanyRequiredState({ subtitle, description }: CompanyRequiredStateProps) {
  const router = useRouter();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Building2}
        title="Empresa requerida"
        subtitle={subtitle}
        actions={
          <button type="button" onClick={() => router.back()} className={btnSubtle}>
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
        }
      />

      <div className={`${cardClass} p-8`}>
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-blue-50">
            <Building2 className="h-7 w-7 text-blue-600" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">Primero debés registrar tu empresa</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">{description}</p>
          </div>

          <Link href="/mi-empresa" className={btnPrimary}>
            <Building2 className="h-4 w-4" />
            Registrar empresa
          </Link>
        </div>
      </div>
    </div>
  );
}
