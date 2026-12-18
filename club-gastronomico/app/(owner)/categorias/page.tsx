"use client";

import { useEffect, useState } from "react";
import { useCategoryGetAll } from "@/hook/category/UseCategoriesGetAlL";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { categoryResponse } from "@/types/category.types";
import { Search, Package, Eye, Plus, Tag, Building2 } from "lucide-react";
import { ErrorState } from "@/app/components/ui/errorState";
import Link from "next/link";
import { LoadingState } from "@/app/components/ui/loandigstate";
import {
  PageHeader,
  StatusPill,
  btnGhost,
  btnPrimary,
  inputClass,
  labelClass,
  tdClass,
  thClass,
} from "@/app/components/admin/ui";

interface FilterState {
  is_active: string;
}

export default function CategoriesPage() {
  const { loading, error, getAllCategories } = useCategoryGetAll();
  const { loading: companyLoading, hasCompany } = useOwnerCompany();
  const [categories, setCategories] = useState<categoryResponse[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCategories, setFilteredCategories] = useState<categoryResponse[]>([]);
  const [filter, setFilter] = useState<FilterState>({
    is_active: "",
  });

  // Cargar datos iniciales
  useEffect(() => {
    if (companyLoading || !hasCompany) return;

    const fetchCategories = async () => {
      const response = await getAllCategories();
      if (response?.data) {
        setCategories(response.data);
      }
    };
    fetchCategories();
  }, [getAllCategories, companyLoading, hasCompany]);

  // Filtrar categorías por búsqueda y estado
  useEffect(() => {
    let filtered = categories;

    // Filtrar por estado
    if (filter.is_active !== "") {
      const isActive = filter.is_active === "true";
      filtered = filtered.filter((cat) => cat.is_active === isActive);
    }

    // Filtrar por búsqueda
    if (searchTerm.trim() !== "") {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter((cat) => cat.name.toLowerCase().includes(search));
    }

    setFilteredCategories(filtered);
  }, [searchTerm, filter, categories]);

  if (companyLoading) {
    return (
      <LoadingState
        theme="admin"
        title="Verificando empresa"
        description="Espere un momento por favor"
      />
    );
  }

  if (!hasCompany) {
    return (
      <CompanyRequiredState
        subtitle="Necesitás una empresa registrada para ver las categorías"
        description="Para gestionar las categorías primero tenés que registrar los datos de tu empresa."
      />
    );
  }

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando categorias"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return (
      <ErrorState
        theme="admin"
        title={error}
        subtitle="Por favor intentelo mas tarde"
        onRetry={getAllCategories}
      />
    );
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Tag}
        title="Categorías"
        subtitle="Organiza los productos de tu carta por categorías"
        actions={
          hasCompany ? (
            <Link href="/categorias/create" className={btnPrimary}>
              <Plus className="w-4 h-4" />
              Agregar categoría
            </Link>
          ) : (
            <Link href="/mi-empresa" className={btnPrimary}>
              <Building2 className="w-4 h-4" />
              Registrar empresa
            </Link>
          )
        }
      />

      {/* Filtros */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className={labelClass}>Estado</label>
            <select
              value={filter.is_active}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  is_active: e.target.value,
                })
              }
              className={inputClass}
            >
              <option value="">Todos los estados</option>
              <option value="true">Activos</option>
              <option value="false">Inactivos</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Buscar</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-full overflow-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Categoría</th>
                <th className={`${thClass} text-center`}>Estado</th>
                <th className={`${thClass} text-right`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.map((category) => (
                <tr key={category.id} className="border-b border-slate-100 transition-colors hover:bg-blue-50/40">
                  <td className={tdClass}>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="font-medium text-slate-800">{category.name}</span>
                    </div>
                  </td>

                  <td className={`${tdClass} text-center`}>
                    <span className="inline-flex justify-center">
                      <StatusPill active={category.is_active} />
                    </span>
                  </td>

                  <td className={`${tdClass} text-right`}>
                    <Link href={`/categorias/${category.id}`} className={btnGhost}>
                      <Eye className="w-3.5 h-3.5" />
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {filteredCategories.length === 0 && (
            <div className="py-16 text-center">
              <Package className="mx-auto mb-3 h-12 w-12 text-slate-300" />
              {searchTerm ? (
                <>
                  <p className="text-sm font-medium text-slate-500">No se encontraron resultados</p>
                  <p className="mt-1 text-sm text-slate-400">
                    No hay categorías que coincidan con &quot;{searchTerm}&quot;
                  </p>
                </>
              ) : (
                <p className="text-sm font-medium text-slate-500">No hay categorías disponibles</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
