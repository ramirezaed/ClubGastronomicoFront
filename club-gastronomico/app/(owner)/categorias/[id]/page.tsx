"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCategoryById } from "@/hook/category/UseCategoryGetById";
import { useCategoryActivateDeactivate } from "@/hook/category/useCategoryActivateDeactivate";
import { StatusToggle } from "@/app/components/ui/togleStatus";
import { ArrowLeft, Package, Tag, XCircle } from "lucide-react";
import { LoadingState } from "@/app/components/ui/loandigstate";
import {
  Badge,
  PageHeader,
  btnSubtle,
  cardClass,
} from "@/app/components/admin/ui";

export default function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { category, loading, error, fetchById } = useCategoryById();
  const { toogglestatus, loading: toggleLoading } = useCategoryActivateDeactivate();

  // Cargar datos iniciales
  useEffect(() => {
    if (id) {
      fetchById(id);
    }
  }, [id, fetchById]);

  const handleToggleStatus = async () => {
    if (!category) return;
    const response = await toogglestatus(category.id, category.is_active);
    if (response) {
      await fetchById(id);
    }
  };

  // Loading inicial
  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando categoría"
        description="Espere un momento por favor"
      />
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <XCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
          <h3 className="mb-2 text-lg font-semibold text-slate-900">Error al cargar la categoría</h3>
          <p className="mb-6 text-sm text-slate-500">{error}</p>
          <button
            onClick={() => fetchById(id)}
            className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  // No encontrado
  if (!category) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-8 text-center`}>
          <Package className="mx-auto mb-3 h-12 w-12 text-slate-300" />
          <p className="text-sm text-slate-500">Categoría no encontrada</p>
          <button
            onClick={() => router.back()}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a categorías
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Tag}
        title={category.name}
        subtitle="Detalle de la categoría"
        actions={
          <Badge tone={category.is_active ? "emerald" : "red"}>
            {category.is_active ? "Activo" : "Inactivo"}
          </Badge>
        }
      />

      {/* Estado - Toggle */}
      <section className={`${cardClass} flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Estado de la categoría</h3>
          <p className="mt-1 text-sm text-slate-500">
            Activa o desactiva la visibilidad de esta categoría en el sistema.
          </p>
        </div>
        <StatusToggle isActive={category.is_active} onToggle={handleToggleStatus} loading={toggleLoading} />
      </section>

      {/* Botones de acción */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-start">
        <button onClick={() => router.back()} className={btnSubtle}>
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>
      </div>
    </div>
  );
}
