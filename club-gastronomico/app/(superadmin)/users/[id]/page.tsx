"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useUser } from "@/hook/useUser";
import { Mail, Building2, User as UserIcon } from "lucide-react";
import { StatusToggle } from "@/app/components/ui/togleStatus";
import { useRouter } from "next/navigation";
import { DeleteButton } from "@/app/components/ui/DeleteButton";
import Modal from "@/app/components/ui/Modal";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { useRoles } from "@/hook/useRoles";
import {
  Badge,
  PageHeader,
  RoleBadge,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
} from "@/app/components/admin/ui";

export default function UserDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { loading, updating, user, error, fetchById, toogglestatus, deleteUser, updateRolUser } = useUser();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const { roles, fetchRoles } = useRoles();
  // const [selectedRole, setSelectedRole] = useState("");
  const [selectedRole, setSelectedRole] = useState(user?.role?.id || "");

  // Cargar datos al renderizar la pagina
  useEffect(() => {
    const loadData = async () => {
      if (id) {
        await fetchById(id);
        await fetchRoles();
      }
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]); // Solo depende de id

  // Función para recargar el usuario
  const loadUser = async () => {
    if (id) {
      await fetchById(id);
    }
  };

  // Manejar cambio de estado
  const handleToggleStatus = async () => {
    if (!user) return;
    const response = await toogglestatus(user.id, user.is_active);
    if (response) {
      await loadUser(); // Recargar para actualizar el estado
    }
  };

  // Manejar eliminación
  const handleDelete = async () => {
    if (!user) return;
    const response = await deleteUser(user.id);
    if (response) {
      setModalMessage(response.message || "Usuario eliminado exitosamente");
      setModalOpen(true);
    }
  };

  // Cerrar modal
  const handleCloseModal = () => {
    setModalOpen(false);
    router.push("/users");
  };

  //  Cambiar rol
  const handleChangeRole = async () => {
    if (!user) return;
    if (selectedRole === user.role.id) return; // No hacer nada si es el mismo rol

    const response = await updateRolUser(user.id, selectedRole);
    if (response) {
      await loadUser(); // Recargar para actualizar el estado
    }
  };

  // Estados de carga y error
  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando datos del usuario"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return <ErrorState theme="admin" title={error} onRetry={loadUser} />;
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-8 text-center`}>
          <p className="text-sm text-slate-500">Usuario no encontrado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={UserIcon}
        title={`${user.name} ${user.lastname}`}
        subtitle={user.email}
        actions={
          <>
            <RoleBadge name={user.role.name} />
            <Badge tone={user.is_active ? "emerald" : "red"}>{user.is_active ? "Activo" : "Inactivo"}</Badge>
          </>
        }
      />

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
              <Building2 className="h-3.5 w-3.5" />
              Empresa
            </p>
            <p className="mt-1.5 text-sm font-medium text-slate-800">
              {user.company?.name ?? "Sin empresa asignada"}
            </p>
          </div>
        </section>
      </div>

      {/* Estado del usuario */}
      <section className={`${cardClass} flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Estado de la cuenta</h3>
          <p className="mt-1 text-sm text-slate-500">Activa o desactiva el acceso de este usuario al sistema.</p>
        </div>
        <StatusToggle isActive={user.is_active} loading={updating} onToggle={handleToggleStatus} />
      </section>

      {/* Rol del usuario */}
      <section className={`${cardClass} flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Rol del usuario</h3>
          <p className="mt-1 text-sm text-slate-500">Selecciona un nuevo rol para este usuario.</p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className={`${inputClass} sm:min-w-[260px]`}
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleChangeRole}
            disabled={selectedRole === user.role.id}
            className={`${btnPrimary} whitespace-nowrap`}
          >
            Cambiar rol
          </button>
        </div>
      </section>

      {/* Botones */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
        <button onClick={() => router.back()} className={`${btnSubtle} order-2 sm:order-1`}>
          Volver
        </button>

        <DeleteButton
          theme="admin"
          loading={loading}
          itemName={`al usuario ${user.name}`}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        theme="admin"
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title="¡Usuario Eliminado!"
        message={modalMessage}
      />
    </div>
  );
}
