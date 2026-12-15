"use client";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { useCompanies } from "@/hook/useCompanies";
import { Building2, Eye, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Pagination from "@/app/components/ui/pagination";
import { getCompaniesParams } from "@/types/company.types";
import {
  Badge,
  PageHeader,
  StatusPill,
  btnGhost,
  inputClass,
  tdClass,
  thClass,
} from "@/app/components/admin/ui";

export default function CompanyPage() {
  const { companies, loading, pageLoading, error, pagination, goToPageCompanies, fetchCompanies, search } =
    useCompanies();

  //seteo el parametro de busqueda searchTrem, por defecto ""
  const [searchTerm, setSearchTerm] = useState("");
  //fncion para obtener la lista de empresas cuando renderiza la pagina
  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  // Buscador
  useEffect(() => {
    if (searchTerm.trim() === "") return;

    const timer = setTimeout(() => {
      search(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, searchTerm]);

  // Si el buscador queda vacío, vuelve a cargar la lista
  useEffect(() => {
    if (searchTerm.trim() === "") {
      fetchCompanies();
    }
  }, [fetchCompanies, searchTerm]);

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando lista de empresas"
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
        onRetry={() => fetchCompanies}
      />
    );
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Building2}
        title="Empresas"
        subtitle="Gestiona las empresas registradas en la plataforma"
        actions={
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre"
              className={`${inputClass} pl-9`}
            />
          </div>
        }
      />

      {/* Tabla */}
      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-full overflow-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Nombre</th>
                <th className={thClass}>Dirección</th>
                <th className={thClass}>Plan</th>
                <th className={thClass}>Propietario</th>
                <th className={thClass}>Estado</th>
                <th className={`${thClass} text-right`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {companies.map((company) => (
                <tr
                  key={company.id}
                  className="border-b border-slate-100 transition-colors hover:bg-blue-50/40"
                >
                  <td className={`${tdClass} font-medium text-slate-800`}>{company.name}</td>

                  <td className={tdClass}>{company.phone || "—"}</td>

                  <td className={tdClass}>
                    <Badge tone="blue">{company.subscription_plan?.name}</Badge>
                  </td>

                  <td className={tdClass}>{company.owner?.email || "—"}</td>

                  <td className={tdClass}>
                    <StatusPill active={company.is_active} />
                  </td>

                  <td className={`${tdClass} text-right`}>
                    <Link href={`/company/${company.id}`} className={btnGhost}>
                      <Eye className="w-3.5 h-3.5" />
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {companies.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-slate-500">No se encontraron empresas en el sistema.</p>
            </div>
          )}
        </div>
      </div>

      {companies.length > 0 && (
        <div className="shrink-0">
          <Pagination
            theme="admin"
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              const params: getCompaniesParams = {};
              goToPageCompanies(page, params);
            }}
            isLoading={pageLoading}
          />
        </div>
      )}
    </div>
  );
}
