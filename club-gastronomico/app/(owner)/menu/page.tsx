"use client";

import { useEffect, useState } from "react";
import { useMenu } from "@/hook/useMenu";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { getItemsParams, MenuItem } from "@/types/menu.types";
import { Search, Package, AlertCircle, Eye, Plus, UtensilsCrossed, Building2 } from "lucide-react";
import Pagination from "@/app/components/ui/pagination";
import { ErrorState } from "@/app/components/ui/errorState";
import Link from "next/link";
import { LoadingState } from "@/app/components/ui/loandigstate";
import {
  Badge,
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

export default function MenuPage() {
  const { menu, loading, pageLoading, error, fetchMenu, goToPage, pagination } = useMenu();
  const { loading: companyLoading, hasCompany } = useOwnerCompany();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredMenu, setFilteredMenu] = useState<MenuItem[]>([]);
  const [filter, setFilter] = useState<FilterState>({
    is_active: "",
  });

  // Cargar datos iniciales
  useEffect(() => {
    if (companyLoading || !hasCompany) return;

    const params: getItemsParams = {};
    if (filter.is_active !== "") params.is_active = filter.is_active === "true";
    fetchMenu(params);
  }, [fetchMenu, filter, companyLoading, hasCompany]);

  // Filtrar menú por búsqueda
  useEffect(() => {
    if (menu && menu.length > 0) {
      const filtered = menu.filter((item: MenuItem) => {
        const search = searchTerm.toLowerCase();
        return (
          item.name.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search) ||
          (item.category?.name && item.category.name.toLowerCase().includes(search))
        );
      });
      setFilteredMenu(filtered);
    } else {
      setFilteredMenu([]);
    }
  }, [searchTerm, menu]);

  // Formatear precio
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Obtener color de stock
  const getStockColor = (stock: number) => {
    if (stock === 0) return "text-red-600";
    if (stock < 10) return "text-amber-600";
    return "text-emerald-600";
  };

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
        subtitle="Necesitás una empresa registrada para ver el menú"
        description="Para gestionar los productos del menú primero tenés que registrar los datos de tu empresa."
      />
    );
  }

  if (loading) {
    return <LoadingState theme="admin" title="Cargando menu" description="Espere un momento por favor" />;
  }

  if (error) {
    return <ErrorState theme="admin" title={error} subtitle="Por favor intentelo mas tarde" onRetry={fetchMenu} />;
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={UtensilsCrossed}
        title="Menú"
        subtitle="Administra los productos, precios y stock de tu carta"
        actions={
          hasCompany ? (
            <Link href="/menu/create" className={btnPrimary}>
              <Plus className="w-4 h-4" />
              Agregar producto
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
                placeholder="Buscar por nombre, descripción o categoría..."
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
          {/* 1. Quitamos min-w-[900px] y usamos table-fixed o anchos controlados */}
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                {/* 2. Damos ancho ajustado a Producto y Categoría */}
                <th className={`${thClass} w-auto`}>Producto</th>
                <th className={`${thClass} w-32`}>Categoría</th>
                {/* 3. Ocultamos descripción en pantallas medianas/chicas para evitar scroll */}
                <th className={`${thClass} hidden lg:table-cell`}>Descripción</th>
                <th className={`${thClass} w-28 text-right`}>Precio</th>
                <th className={`${thClass} w-20 text-center`}>Stock</th>
                <th className={`${thClass} w-24 text-center`}>Estado</th>
                <th className={`${thClass} w-32 text-center`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {filteredMenu.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 transition-colors hover:bg-blue-50/40">
                  <td className={`${tdClass} max-w-[200px]`}>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="truncate font-medium text-slate-800">{item.name}</span>
                    </div>
                  </td>

                  <td className={tdClass}>
                    <Badge tone="blue">{item.category.name}</Badge>
                  </td>

                  <td className={`${tdClass} hidden lg:table-cell`}>
                    <p className="max-w-[220px] truncate text-slate-500">{item.description}</p>
                  </td>

                  <td className={`${tdClass} whitespace-nowrap text-right font-semibold text-slate-800`}>
                    {formatPrice(item.price)}
                  </td>

                  <td className={`${tdClass} text-center`}>
                    <span
                      className={`inline-flex items-center justify-center gap-1 font-medium ${getStockColor(item.stock)}`}
                    >
                      {item.stock < 10 && <AlertCircle className="h-3.5 w-3.5" />}
                      {item.stock}
                    </span>
                  </td>

                  <td className={`${tdClass} text-center`}>
                    <span className="inline-flex justify-center">
                      <StatusPill active={item.is_active} />
                    </span>
                  </td>

                  {/* 4. Botón compacto en una sola línea */}
                  <td className={`${tdClass} text-right`}>
                    <Link
                      href={`/menu/${item.id}`}
                      className={`${btnGhost} inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 text-xs`}
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" />
                      <span>Ver detalle</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {filteredMenu.length === 0 && (
            <div className="py-16 text-center">
              <Package className="mx-auto mb-3 h-12 w-12 text-slate-300" />
              {searchTerm ? (
                <>
                  <p className="text-sm font-medium text-slate-500">No se encontraron resultados</p>
                  <p className="mt-1 text-sm text-slate-400">
                    No hay productos que coincidan con &quot;{searchTerm}&quot;
                  </p>
                </>
              ) : (
                <p className="text-sm font-medium text-slate-500">No hay productos en el menú</p>
              )}
            </div>
          )}
        </div>
      </div>

      {filteredMenu.length > 0 && pagination.totalPages > 1 && (
        <div className="shrink-0">
          <Pagination
            theme="admin"
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              const params: getItemsParams = {};
              if (filter.is_active !== "") params.is_active = filter.is_active === "true";
              goToPage(page, params);
            }}
            isLoading={pageLoading}
          />
        </div>
      )}
    </div>
  );
}
