"use client";

import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { useUsers } from "@/hook/useUsers";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { Eye, Search, Users as UsersIcon, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Pagination from "@/app/components/ui/pagination";
import { getUserParams } from "@/types/user.types";
import {
  PageHeader,
  RoleBadge,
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

export default function Users() {
  const { users, loading, pageLoading, error, fetchUser, search, goToPage, pagination } = useUsers();
  const { loading: companyLoading, hasCompany } = useOwnerCompany();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [filter, setFilter] = useState<FilterState>({
    is_active: "",
  });

  useEffect(() => {
    if (companyLoading || !hasCompany) return;

    fetchUser();
  }, [fetchUser, companyLoading, hasCompany]);

  const loadUsers = () => {
    fetchUser();
  };

  // Filtro local de usuarios por búsqueda y estado
  useEffect(() => {
    let filtered = users;

    // Filtrar por estado
    if (filter.is_active !== "") {
      const isActive = filter.is_active === "true";
      filtered = filtered.filter((user) => user.is_active === isActive);
    }

    // Filtrar por búsqueda (nombre o email)
    if (searchTerm.trim() !== "") {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(search) ||
          user.lastname?.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search),
      );
    }

    setFilteredUsers(filtered);
  }, [searchTerm, filter, users]);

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
        subtitle="Necesitás una empresa registrada para gestionar el personal"
        description="Para ver y gestionar el personal primero tenés que registrar los datos de tu empresa."
      />
    );
  }

  if (loading) {
    return <LoadingState theme="admin" title="Cargando empleados" description="Espere un momento por favor" />;
  }
  if (error) {
    return <ErrorState theme="admin" title={error} onRetry={loadUsers} />;
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={UsersIcon}
        title="Personal"
        subtitle="Gestiona los empleados y accesos de tu empresa"
        actions={
          <Link href="/personal/create" className={btnPrimary}>
            <Plus className="w-4 h-4" />
            Agregar usuario
          </Link>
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
                placeholder="Buscar por nombre o email..."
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
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Nombre</th>
                <th className={thClass}>Apellido</th>
                <th className={thClass}>Email</th>
                <th className={thClass}>Empresa</th>
                <th className={thClass}>Rol</th>
                <th className={`${thClass} text-center`}>Estado</th>
                <th className={`${thClass} text-center`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-100 transition-colors hover:bg-blue-50/40">
                  <td className={`${tdClass} font-medium text-slate-800`}>{user.name}</td>
                  <td className={tdClass}>{user.lastname}</td>
                  <td className={tdClass}>
                    <div className="max-w-xs truncate" title={user.email}>
                      {user.email}
                    </div>
                  </td>
                  <td className={tdClass}>{user.company?.name || "—"}</td>
                  <td className={tdClass}>
                    <RoleBadge name={user.role.name} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <span className="inline-flex justify-center">
                      <StatusPill active={user.is_active} />
                    </span>
                  </td>
                  <td className={`${tdClass} text-right`}>
                    <Link
                      href={`/personal/${user.id}`}
                      className={`${btnGhost} inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 text-xs`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {filteredUsers.length === 0 && (
            <div className="py-16 text-center">
              <UsersIcon className="mx-auto mb-3 h-12 w-12 text-slate-300" />
              {searchTerm ? (
                <>
                  <p className="text-sm font-medium text-slate-500">No se encontraron resultados</p>
                  <p className="mt-1 text-sm text-slate-400">
                    No hay usuarios que coincidan con &quot;{searchTerm}&quot;
                  </p>
                </>
              ) : filter.is_active !== "" ? (
                <p className="text-sm font-medium text-slate-500">
                  No hay usuarios {filter.is_active === "true" ? "activos" : "inactivos"}
                </p>
              ) : (
                <p className="text-sm font-medium text-slate-500">No hay usuarios disponibles</p>
              )}
            </div>
          )}
        </div>
      </div>

      {filteredUsers.length > 0 && pagination.totalPages > 0 && (
        <div className="shrink-0">
          <Pagination
            theme="admin"
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              const params: getUserParams = {};
              goToPage(page, params);
            }}
            isLoading={pageLoading}
          />
        </div>
      )}
    </div>
  );
}
