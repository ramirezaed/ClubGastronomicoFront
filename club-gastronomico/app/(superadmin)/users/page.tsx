"use client";

import { useEffect, useState } from "react";
import { useUsers } from "@/hook/useUsers";
import { Eye, Users as UsersIcon } from "lucide-react";
import Link from "next/link";
import { ErrorState } from "@/app/components/ui/errorState";
import { getUserParams } from "@/types/user.types";
import { LoadingState } from "@/app/components/ui/loandigstate";
import Pagination from "@/app/components/ui/pagination";
import {
  PageHeader,
  RoleBadge,
  StatusPill,
  btnGhost,
  inputClass,
  labelClass,
  tdClass,
  thClass,
} from "@/app/components/admin/ui";

export default function UsersPage() {
  const { users, loading, pageLoading, error, fetchUser, search, goToPage, pagination } = useUsers();
  //seteo el parametro de busqueda searchTrem, por defecto ""
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState({
    is_active: "",
    role: "",
  });

  //funcion para obtener la lista completa de usuarios
  const loadUsers = () => {
    const params: getUserParams = {};
    if (filter.is_active !== "") {
      params.is_active = filter.is_active === "true";
    }
    if (filter.role) {
      params.role = filter.role;
    }
    fetchUser(params);
  };

  //funcion que se ejecuta cuando cambia alguno de los filtros
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  //buscador se ejecuta cuando se quiere buscar un usuario
  // la busqueda se ejecuta 400ms dps de escribir la ultima letra
  useEffect(() => {
    if (searchTerm.trim() === "") return;
    const timer = setTimeout(() => {
      const isEmail = searchTerm.includes("");
      search(isEmail ? undefined : searchTerm, isEmail ? searchTerm : undefined);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, search]);

  //limpia el buscador cuando se vuelve a la lista general
  //si el buscador esta vacio llama carga la lista
  useEffect(() => {
    if (searchTerm.trim() === "") {
      loadUsers();
    }
  }, [searchTerm]);

  if (error) {
    return (
      <ErrorState
        theme="admin"
        title={error}
        subtitle="Por favor intentelo mas tarde"
        onRetry={loadUsers}
      />
    );
  }

  //muestra la barra de carga
  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando lista de usuarios"
        description="Espere un momento por favor"
      />
    );
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={UsersIcon}
        title="Usuarios"
        subtitle="Administra las cuentas, roles y accesos del sistema"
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

          <div>
            <label className={labelClass}>Rol</label>
            <select
              value={filter.role}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  role: e.target.value,
                })
              }
              className={inputClass}
            >
              <option value="">Todos los roles</option>
              <option value="SuperAdmin">SuperAdmin</option>
              <option value="owner">Owner</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Buscar</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ingrese el correo"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-full overflow-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Usuario</th>
                <th className={thClass}>Email</th>
                <th className={thClass}>Empresa</th>
                <th className={thClass}>Rol</th>
                <th className={thClass}>Estado</th>
                <th className={`${thClass} text-right`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-slate-100 transition-colors hover:bg-blue-50/40">
                  <td className={`${tdClass} font-medium text-slate-800`}>
                    {user.name} {user.lastname}
                  </td>

                  <td className={tdClass}>
                    <div className="max-w-xs truncate" title={user.email}>
                      {user.email}
                    </div>
                  </td>

                  <td className={tdClass}>{user.company?.name || "—"}</td>

                  <td className={tdClass}>
                    <RoleBadge name={user.role.name} />
                  </td>

                  <td className={tdClass}>
                    <StatusPill active={user.is_active} />
                  </td>

                  <td className={`${tdClass} text-right`}>
                    <Link href={`/users/${user.id}`} className={btnGhost}>
                      <Eye className="w-3.5 h-3.5" />
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {users.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-slate-500">No se encontraron usuarios en el sistema.</p>
            </div>
          )}
        </div>
      </div>

      {users.length > 0 && (
        <div className="shrink-0">
          <Pagination
            theme="admin"
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={(page) => {
              const params: getUserParams = {};
              if (filter.is_active !== "") params.is_active = filter.is_active === "true";
              if (filter.role) params.role = filter.role;
              goToPage(page, params);
            }}
            isLoading={pageLoading}
          />
        </div>
      )}
    </div>
  );
}
