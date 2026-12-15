"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePlan } from "@/hook/useplan";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { Save, Package, DollarSign, AlignLeft } from "lucide-react";
import {
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
  labelClass,
} from "@/app/components/admin/ui";

export default function RegisterPlanPage() {
  const router = useRouter();
  const { register, loading, error } = usePlan();
  const [name, setName] = useState(""); //seteo los campos, por default vacios
  const [price, setPrice] = useState(""); //seteo los campos, por default vacios
  const [description, setDescription] = useState(""); //seteo los campos, por default vacios
  const [formError, setFormError] = useState("");

  //funcion maneja el boton para crear nuevo plan
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    // Validaciones
    if (!name.trim() || !price.trim() || !description.trim()) {
      setFormError("Todos los campos son obligatorios");
      return;
    }
    if (Number(price) < 0) {
      setFormError("El precio no puede ser menor a 0");
      return;
    }
    //llama al hook para registrar un nuevo plan
    const response = await register({
      name,
      price,
      description,
    });
    if (response) {
      router.push("/planes");
    }
  };

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Registrando plan"
        description="Espere un momento por favor"
      />
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Package}
        title="Crear nuevo plan"
        subtitle="Completa los datos del plan que quieres ofrecer"
      />

      {/* Formulario */}
      <section className={`${cardClass} flex flex-col gap-5 p-5`}>
        {/* Campo: Nombre */}
        <div>
          <label className={labelClass}>Nombre del plan</label>
          <input
            type="text"
            placeholder="Ej: Plan Básico, Plan Premium"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Campo: Precio */}
        <div>
          <label className={labelClass}>
            <span className="flex items-center gap-2">
              <DollarSign className="h-3.5 w-3.5" />
              Precio
            </span>
          </label>
          <div className="relative">
            <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={`${inputClass} pl-10`}
              required
            />
          </div>
        </div>

        {/* Campo: Descripción */}
        <div>
          <label className={labelClass}>
            <span className="flex items-center gap-2">
              <AlignLeft className="h-3.5 w-3.5" />
              Descripción
            </span>
          </label>
          <textarea
            placeholder="Describe las características del plan..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className={`${inputClass} resize-none`}
            required
          />
        </div>

        {/* Mensaje de error del formulario */}
        {formError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {formError}
          </div>
        )}

        {/* Mensaje de error de la API */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Botón Guardar */}
        <button type="submit" onClick={handleSubmit} disabled={loading} className={`${btnPrimary} w-full`}>
          {loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Guardando...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Crear plan
            </>
          )}
        </button>
      </section>

      {/* Botón Volver */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-start">
        <button onClick={() => router.back()} className={btnSubtle}>
          Volver
        </button>
      </div>
    </div>
  );
}
