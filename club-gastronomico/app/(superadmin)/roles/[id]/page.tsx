"use client";

import { DeleteButton } from "@/app/components/ui/DeleteButton";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import Modal from "@/app/components/ui/Modal";
import { useRole } from "@/hook/useRole";
import { Shield, Save, AlignLeft } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Badge,
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
  labelClass,
} from "@/app/components/admin/ui";

export default function RoleDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { role, loading, error, fetchRoleById, softDeleteRole, updateRole } = useRole();
  const [modalOpen, setModalOpen] = useState(false); //modal por defecto cerrado
  const [modalMessage, setModalMessage] = useState(""); // por defecto el mensaje en el modal es ""

  const [description, setDescription] = useState(""); //seteo el campo description para modificar
  const [formError, setFormError] = useState("");

  //carga los datos del rol cuando se renderiza la pagina
  useEffect(() => {
    fetchRoleById(id);
  }, [id, fetchRoleById]); //cuando cambia el id se vuelve a ejecutar la funcion

  useEffect(() => {
    if (role) {
      setDescription(role.description || "");
    }
  }, [role]);

  //funcion para manejar el boton eliminar
  const handleDelete = async () => {
    if (!role) return;
    const response = await softDeleteRole(role.id);
    if (response) {
      setModalMessage(response.message || "Rol eliminado exitosamente");
      setModalOpen(true);
    }
  };

  //funcion para cerrar el modal
  const handleCloseModal = () => {
    setModalOpen(false);
    router.push("/roles");
  };

  //funcion para modificar el rol
  const handleUpdate = async () => {
    setFormError("");
    if (!description.trim()) {
      setFormError("La descripción es obligatoria");
      return;
    }
    const response = await updateRole(id, description);
    if (response) {
      await fetchRoleById(id);
    }
  };

  //si esta cargando muestra la barra
  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando datos del Rol"
        description="Espere un momento por favor"
      />
    );
  }

  //si hay un error lanza el error que viene desde la api
  if (error) {
    return <ErrorState theme="admin" title={error} onRetry={() => fetchRoleById(id)} />;
  }

  if (!role) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-10 text-center`}>
          <Shield className="mx-auto mb-4 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-500">No contamos con datos del rol</p>
          <button onClick={() => router.back()} className={`${btnPrimary} mt-5`}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Shield}
        title={`Rol ${role.name}`}
        subtitle="Edita la descripción y revisa el estado del rol"
        actions={
          <Badge tone={role.is_active ? "emerald" : "red"}>{role.is_active ? "Activo" : "Inactivo"}</Badge>
        }
      />

      {/* Formulario */}
      <section className={`${cardClass} flex flex-col gap-5 p-5`}>
        <div>
          <label className={labelClass}>
            <span className="flex items-center gap-2">
              <AlignLeft className="h-3.5 w-3.5" />
              Descripción
            </span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className={`${inputClass} resize-none`}
            placeholder="Ingresa la descripción del rol"
          />
        </div>

        <div>
          <p className={labelClass}>Estado</p>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <Badge tone={role?.is_active ? "emerald" : "red"}>{role?.is_active ? "Activo" : "Inactivo"}</Badge>
          </div>
        </div>

        {formError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {formError}
          </div>
        )}

        <button onClick={handleUpdate} className={`${btnPrimary} w-full`}>
          <Save className="h-4 w-4" />
          Guardar cambios
        </button>
      </section>

      {/* Botones Volver y Eliminar */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
        <button onClick={() => router.back()} className={btnSubtle}>
          Volver
        </button>

        <DeleteButton
          theme="admin"
          loading={loading}
          itemName={`el Rol ${role.name}`}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        theme="admin"
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title="¡Rol Eliminado!"
        message={modalMessage}
      />
    </div>
  );
}
