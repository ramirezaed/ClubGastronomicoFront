"use client";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { useRole } from "@/hook/useRole";
import { AlignLeft, Save, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
  labelClass,
} from "@/app/components/admin/ui";

export default function NewRolePage() {
  const router = useRouter();
  const { loading, error, registerRole } = useRole();
  const [name, setName] = useState(""); //seteo el campo , por default vacio
  const [description, setDescription] = useState(""); //seteo el campo , por default vacio
  const [formError, setFormError] = useState(""); // maneja los errores del formulario,

  //funcion para registrar un nuevo rol
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!name.trim || !description.trim) {
      setFormError("Todos los campos son necesarios ");
    }
    const response = await registerRole({
      name,
      description,
    });
    if (response) {
      router.push("/roles");
    }
  };

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Registrando nuevo rol"
        description="Espere un momento por favor"
      />
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Shield}
        title="Crear nuevo rol"
        subtitle="Define un nombre y una descripción para el nuevo rol"
      />

      {/* Formulario */}
      <section className={`${cardClass} flex flex-col gap-5 p-5`}>
        {/* Campo: Nombre */}
        <div>
          <label className={labelClass}>Nombre del rol</label>
          <input
            type="text"
            placeholder="Ej: Administrador, Usuario"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            required
          />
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
            placeholder="Describe las funciones y permisos del rol..."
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
              Crear rol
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
