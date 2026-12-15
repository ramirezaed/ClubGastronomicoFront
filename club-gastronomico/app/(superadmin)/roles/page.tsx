"use client";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { useRoles } from "@/hook/useRoles";
import { useEffect } from "react";
import Link from "next/link";
import { Eye, Plus, Shield } from "lucide-react";
import { PageHeader, RoleBadge, StatusPill, btnGhost, btnPrimary, tdClass, thClass } from "@/app/components/admin/ui";

export default function Roles() {
  const { roles, loading, error, fetchRoles } = useRoles();

  //ejecuta la funcion loadRoles cuando se renderiza la pagina
  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  if (error) {
    return <ErrorState theme="admin" title={error} subtitle="Por favor intentelo mas tarde" onRetry={fetchRoles} />;
  }
  //muestra la barra de carga
  if (loading) {
    return <LoadingState theme="admin" title="Cargando Roles" description="Espere un momento por favor" />;
  }

  return (
    <div className="flex h-screen flex-col gap-6 p-5 lg:p-8">
      <PageHeader icon={Shield} title="Roles" subtitle="Gestiona los roles y permisos del sistema" />

      {/* Tabla */}
      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-full overflow-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className={thClass}>Nombre</th>
                <th className={thClass}>Descripción</th>
                <th className={thClass}>Estado</th>
                <th className={`${thClass} text-right`}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {roles.map((role) => (
                <tr key={role.id} className="border-b border-slate-100 transition-colors hover:bg-blue-50/40">
                  <td className={tdClass}>
                    <RoleBadge name={role.name} />
                  </td>

                  <td className={`${tdClass} text-slate-500`}>{role.description || "—"}</td>

                  <td className={tdClass}>
                    <StatusPill active={role.is_active} />
                  </td>

                  <td className={`${tdClass} text-right`}>
                    <Link href={`/roles/${role.id}`} className={btnGhost}>
                      <Eye className="w-3.5 h-3.5" />
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Estado vacío */}
          {roles.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-slate-500">No se encontraron roles en el sistema.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
