"use client";
import { DeleteButton } from "@/app/components/ui/DeleteButton";
import { ErrorState } from "@/app/components/ui/errorState";
import { LoadingState } from "@/app/components/ui/loandigstate";
import Modal from "@/app/components/ui/Modal";
import { useCompany } from "@/hook/useCompany";
import { usePlans } from "@/hook/usePlans";
import { Building2, Home, Mail, Package } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Badge,
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
} from "@/app/components/admin/ui";

export default function CompanyDetailPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;
  const { loading, error, company, fetchCompanyId, changePlanCompany, deleteCompany } = useCompany();
  const { plans, fetchPlans } = usePlans();
  const [selectedPlan, setSelectedPlan] = useState(company?.subscription_plan?.id || "");

  const [modalOpen, setModalOpen] = useState(false); //seteo el modal, por defecto false (cerrado)
  const [modalMessage, setModalMessage] = useState(""); //mensaje del modal, por defcto vacio

  //funcion para obtener datos de la empresa, se ejecuta cuando se renderiza lapagina
  useEffect(() => {
    fetchCompanyId(id);
  }, [id, fetchCompanyId]); //si el id cambia, se vuelve a ejecutar la funcion

  useEffect(() => {
    if (company) {
      setSelectedPlan(company?.subscription_plan?.id);
    }
  }, [company]);

  //muestra todos los planes
  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  //funciona para manejar el cambio de plan de una empresa
  const handleChangePlan = async () => {
    if (!company) return;
    if (selectedPlan === company.subscription_plan?.name) return;

    const response = await changePlanCompany(company.id, selectedPlan);
    if (response) {
      await fetchCompanyId(id);
    }
  };

  // funcion para eliminar una empresa
  const handleDelete = async () => {
    if (!company) return;
    const response = await deleteCompany(company.id);
    if (response) {
      setModalMessage("La compañía ha sido eliminada exitosamente");
      setModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    router.push("/company");
  };

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando datos de la empresa"
        description="Por favor espere un momento"
      />
    );
  }

  if (error) {
    return (
      <ErrorState theme="admin" title={error} onRetry={() => fetchCompanyId(id)} />
    );
  }

  if (!company) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center p-5 lg:p-8">
        <div className={`${cardClass} w-full p-10 text-center`}>
          <Package className="mx-auto mb-4 h-10 w-10 text-slate-400" />
          <p className="text-sm text-slate-500">Empresa no encontrada</p>
          <button onClick={() => router.back()} className={`${btnPrimary} mt-5`}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={Building2}
        title={company.name}
        subtitle="Detalle de la empresa y su suscripción"
        actions={
          <>
            <Badge tone="blue">{company.subscription_plan?.name || "Sin plan"}</Badge>
            <Badge tone={company.is_active ? "emerald" : "red"}>{company.is_active ? "Activo" : "Inactivo"}</Badge>
          </>
        }
      />

      {/* Información */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className={`${cardClass} p-5`}>
          <h2 className="text-sm font-semibold text-slate-800">Información de contacto</h2>

          <div className="mt-4 space-y-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                <Building2 className="h-3.5 w-3.5" />
                Nombre
              </p>
              <p className="mt-1.5 break-all text-sm font-medium text-slate-800">{company.name}</p>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                <Home className="h-3.5 w-3.5" />
                Dirección
              </p>
              <p className="mt-1.5 break-all text-sm font-medium text-slate-800">{company.phone}</p>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                <Mail className="h-3.5 w-3.5" />
                Email del dueño
              </p>
              <p className="mt-1.5 break-all text-sm font-medium text-slate-800">
                {company.owner?.email || "No disponible"}
              </p>
            </div>
          </div>
        </section>

        <section className={`${cardClass} p-5`}>
          <h2 className="text-sm font-semibold text-slate-800">Información de suscripción</h2>

          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              <Package className="h-3.5 w-3.5" />
              Plan actual
            </p>
            <p className="mt-1.5 text-sm font-medium text-slate-800">
              {company.subscription_plan?.name || "Sin plan"}
            </p>
          </div>
        </section>
      </div>

      {/* Plan de suscripción */}
      <section className={`${cardClass} flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Plan de suscripción</h3>
          <p className="mt-1 text-sm text-slate-500">Cambia el plan de suscripción de esta empresa.</p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <select
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value)}
            className={`${inputClass} sm:min-w-[260px]`}
          >
            <option value="" disabled>
              Seleccionar plan
            </option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} {plan.price ? `- $${plan.price}` : ""}
              </option>
            ))}
          </select>

          <button
            onClick={handleChangePlan}
            disabled={selectedPlan === company.subscription_plan?.id || !selectedPlan}
            className={`${btnPrimary} whitespace-nowrap`}
          >
            Cambiar plan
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
          itemName={`la empresa ${company.name}`}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        theme="admin"
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title="¡Compañía Eliminada!"
        message={modalMessage}
      />
    </div>
  );
}
