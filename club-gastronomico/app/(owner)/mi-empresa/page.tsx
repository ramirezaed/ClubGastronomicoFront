"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, CheckCircle, CreditCard, MapPin, ArrowLeft } from "lucide-react";
import { useRegisterCompany } from "@/hook/useRegisterCompany";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { ErrorState } from "@/app/components/ui/errorState";
import { Badge, PageHeader, btnPrimary, btnSubtle, cardClass, inputClass, labelClass } from "@/app/components/admin/ui";

export default function RegisterCompanyPage() {
  const router = useRouter();
  const hasLoaded = useRef(false);

  const { checking, company, checkError, loading, error, loadCompany, createCompany } = useRegisterCompany();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [justRegistered, setJustRegistered] = useState(false);

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      loadCompany();
    }
  }, [loadCompany]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError("El nombre de la empresa es obligatorio");
      return;
    }
    if (!phone.trim()) {
      setFormError("La direccion de la empresa de la empresa es obligatorio");
      return;
    }

    setFormError(null);

    const response = await createCompany({
      name: name.trim(),
      phone: phone.trim(),
    });

    if (!response) return;

    setJustRegistered(true);
  };

  if (checking) {
    return <LoadingState theme="admin" title="Cargando empresa" description="Espere un momento por favor" />;
  }

  if (checkError) {
    return (
      <ErrorState
        theme="admin"
        title="No se pudo obtener la información de tu empresa"
        subtitle={checkError}
        onRetry={() => loadCompany()}
      />
    );
  }

  if (company) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-5 lg:p-8">
        <PageHeader icon={Building2} title="Empresa" subtitle="Datos de la empresa registrada en tu cuenta" />

        {justRegistered && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">
            <CheckCircle className="h-4 w-4 shrink-0" />
            <span className="text-sm font-medium">Empresa registrada correctamente.</span>
          </div>
        )}

        <div className={`${cardClass} overflow-hidden`}>
          <div className="border-b border-slate-100 bg-slate-50/60 p-5">
            <h2 className="text-sm font-semibold text-slate-800">Información de la empresa</h2>
            <p className="mt-1 text-sm text-slate-500">
              Solo se permite una empresa registrada por cuenta de propietario.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">
            <div>
              <p className={labelClass}>Nombre</p>
              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800">
                {company.name}
              </p>
            </div>

            <div>
              <p className={labelClass}>Direccion</p>
              <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800">
                {company.phone || "—"}
              </p>
            </div>

            <div>
              <p className={labelClass}>Plan</p>
              <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-2.5">
                <CreditCard className="h-4 w-4 text-blue-600" />
                <Badge tone="blue">{company.subscription_plan?.name || "Sin plan"}</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const displayError = formError || error;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Building2}
        title="Registrar empresa"
        subtitle="Registrá los datos de tu negocio para comenzar a operar"
        actions={
          <button type="button" onClick={() => router.push("/dashboard")} className={`${btnSubtle} cursor-pointer`}>
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
        }
      />

      <div className={cardClass}>
        <div className="border-b border-slate-100 bg-slate-50/60 p-5">
          <h2 className="text-sm font-semibold text-slate-800">Datos de la empresa</h2>
          <p className="mt-1 text-sm text-slate-500">
            Completá la información básica. Se te asignará automáticamente el plan Free.
          </p>
        </div>

        <div className="p-6">
          {displayError && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
              <span className="text-sm font-medium">{displayError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="company-name" className={labelClass}>
                Nombre de la empresa <span className="text-red-500">*</span>
              </label>
              <input
                id="company-name"
                type="text"
                name="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Ej: Restaurante El Buen Sabor"
                required
                disabled={loading}
                className={inputClass}
              />
              <p className="mt-1.5 text-xs text-slate-400">Nombre comercial con el que operará tu negocio.</p>
            </div>

            <div>
              <label htmlFor="company-phone" className={labelClass}>
                Ubicacion <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="company-phone"
                  type="tel"
                  inputMode="tel"
                  name="phone"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Ej: Calle 10"
                  required
                  disabled={loading}
                  className={`${inputClass} pl-10`}
                />
              </div>
              <p className="mt-1.5 text-xs text-slate-400">Direccion de la empresa.</p>
            </div>

            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-medium text-blue-800">Una sola empresa por cuenta</p>
              <p className="mt-1 text-sm text-blue-700/80">
                Una vez registrada tu empresa no podrás registrar otra desde esta cuenta.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                disabled={loading}
                className={`${btnSubtle} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
              >
                Cancelar
              </button>

              <button type="submit" disabled={loading} className={`${btnPrimary} cursor-pointer`}>
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Registrando...
                  </>
                ) : (
                  <>
                    <Building2 className="h-4 w-4" />
                    Registrar empresa
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
