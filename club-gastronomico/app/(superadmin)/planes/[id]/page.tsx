"use client";

import { DeleteButton } from "@/app/components/ui/DeleteButton";
import { usePlan } from "@/hook/useplan";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DollarSign, FileText, Save, Package } from "lucide-react";
import Modal from "@/app/components/ui/Modal";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { Badge, PageHeader, btnPrimary, btnSubtle, cardClass, inputClass, labelClass } from "@/app/components/admin/ui";

export default function PlanDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { plan, loading, error, deletePlan, fetchPlanById, update } = usePlan();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  //seteo el estado de los campos para modificar
  const [price, setPrice] = useState(plan?.price?.toString() || "");
  const [description, setDescription] = useState(plan?.description || "");
  const [formError, setFormError] = useState("");

  //obtiene los datos del plan cuando se renderiz la pagina
  useEffect(() => {
    fetchPlanById(id);
  }, [id, fetchPlanById]); //cuando cambia el id del plan se vuele a ejecutar la funcion
  useEffect(() => {
    if (plan) {
      setDescription(plan.description || "");
      setPrice(plan.price || "");
    }
  }, [plan]);

  //fucnion para eliminar un plan
  const handleDelete = async () => {
    if (!plan) return;
    const response = await deletePlan(plan.id);
    if (response) {
      setModalMessage(response.message || "Plan eliminado exitosamente");
      setModalOpen(true);
    }
  };

  //funcion para modificar los datos del plan
  const handleUpdate = async () => {
    setFormError("");
    //si el precio o la description estan vacias lanza error
    if (!price.trim() || !description.trim()) {
      setFormError("Todos los campos son obligatorios");
      return;
    }
    //si se ingresa un precio para el plan menor a 0
    if (Number(price) < 0) {
      setFormError("El precio no puede ser menor a 0");
      return;
    }

    const response = await update(id, price, description);
    if (response) {
      await fetchPlanById(id);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    router.push("/planes");
  };

  //si esta cargando muestra la barra
  if (loading) {
    return <LoadingState theme="admin" title="Cargando datos del plan" description="Espere un momento por favor" />;
  }

  //si hay un error lanza el error que viene desde la api
  if (error) {
    return <ErrorState theme="admin" title={error} onRetry={() => fetchPlanById(id)} />;
  }

  if (!plan) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-10 text-center`}>
          <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-500">Plan no encontrado</p>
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
        icon={Package}
        title={`Plan ${plan.name}`}
        subtitle="Actualiza la descripción y el precio del plan"
        actions={<Badge tone={plan.is_active ? "emerald" : "red"}>{plan.is_active ? "Activo" : "Inactivo"}</Badge>}
      />

      {/* Formulario */}
      <section className={`${cardClass} flex flex-col gap-5 p-5`}>
        {/* Descripción */}
        <div>
          <label className={labelClass}>
            <span className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5" />
              Descripción
            </span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className={`${inputClass} resize-none`}
            placeholder="Ingresa la descripción del plan"
          />
        </div>

        {/* Precio */}
        <div>
          <label className={labelClass}>
            <span className="flex items-center gap-2">
              <DollarSign className="h-3.5 w-3.5" />
              Precio
            </span>
          </label>
          <div className="relative">
            <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={`${inputClass} pl-10`}
              placeholder="Ingresa el precio"
            />
          </div>
        </div>

        {formError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{formError}</div>
        )}

        {/* Botón Guardar cambios */}
        <button onClick={handleUpdate} className={`${btnPrimary} w-full hover:cursor-pointer`}>
          <Save className="h-4 w-4" />
          Guardar cambios
        </button>
      </section>

      {/* Botones Volver y Eliminar */}
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 hover:cursor-pointer sm:flex-row sm:justify-between">
        <button onClick={() => router.back()} className={`${btnSubtle} hover:cursor-pointer`}>
          Volver
        </button>

        <DeleteButton theme="admin" loading={loading} itemName={`el plan ${plan.name}`} onDelete={handleDelete} />
      </div>

      <Modal
        theme="admin"
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title="¡Plan Eliminado!"
        message={modalMessage}
      />
    </div>
  );
}
