"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUser } from "@/hook/useUser";
import { StatusToggle } from "@/app/components/ui/togleStatus";
import { DeleteButton } from "@/app/components/ui/DeleteButton";
import { ArrowLeft, User, Mail, Building, AlertCircle } from "lucide-react";
import { LoadingState } from "@/app/components/ui/loandigstate";
import {
  Badge,
  PageHeader,
  RoleBadge,
  btnSubtle,
  cardClass,
} from "@/app/components/admin/ui";

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { user, loading, error, fetchById, toogglestatus, deleteUser } = useUser();

  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Cargar datos iniciales
  useEffect(() => {
    if (id) {
      fetchById(id);
    }
  }, [id, fetchById]);

  const handleToggleStatus = async () => {
    if (!user) return;
    const response = await toogglestatus(user.id, user.is_active);
    if (response) {
      await fetchById(id);
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteUser(id);
      router.push("/personal");
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Error al eliminar el usuario");
      throw error;
    }
  };

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando usuario"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
          <h3 className="mb-2 text-lg font-semibold text-slate-900">Error al cargar el usuario</h3>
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

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-8 text-center`}>
          <User className="mx-auto mb-3 h-12 w-12 text-slate-300" />
          <p className="text-sm text-slate-500">Usuario no encontrado</p>
          <button
            onClick={() => router.back()}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al listado
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={User}
        title={`${user.name} ${user.lastname}`}
        subtitle={user.email}
        actions={
          <>
            <RoleBadge name={user.role?.name || "employee"} />
            <Badge tone={user.is_active ? "emerald" : "red"}>
              {user.is_active ? "Activo" : "Inactivo"}
            </Badge>
          </>
        }
      />

      {/* Mensaje de error al eliminar */}
      {deleteError && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-medium">{deleteError}</span>
        </div>
      )}

      {/* Información */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className={`${cardClass} p-5`}>
          <h2 className="text-sm font-semibold text-slate-800">Información de contacto</h2>
          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              <Mail className="h-3.5 w-3.5" />
              Email
            </p>
            <p className="mt-1.5 break-all text-sm font-medium text-slate-800">{user.email}</p>
          </div>
        </section>

        <section className={`${cardClass} p-5`}>
          <h2 className="text-sm font-semibold text-slate-800">Información de empresa</h2>
          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              <Building className="h-3.5 w-3.5" />
              Empresa
            </p>
            <p className="mt-1.5 text-sm font-medium text-slate-800">
              {user.company?.name || "Sin empresa asignada"}
            </p>
          </div>
        </section>
      </div>

      {/* Estado del usuario */}
      <section className={`${cardClass} flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Estado del usuario</h3>
          <p className="mt-1 text-sm text-slate-500">Activa o desactiva el acceso de este usuario al sistema.</p>
        </div>
        <StatusToggle isActive={user.is_active} onToggle={handleToggleStatus} />
      </section>

      {/* Botones de acción */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={() => router.back()} className={btnSubtle}>
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <DeleteButton
          theme="admin"
          onDelete={handleDelete}
          itemName={`${user.name} ${user.lastname}`}
        />
      </div>
    </div>
  );
}
