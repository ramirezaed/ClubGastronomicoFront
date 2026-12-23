"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, Send } from "lucide-react";
import { ModalConfirmacion } from "@/app/components/ui/ModalConfirmacion";
import { btnPrimary, btnSubtle, inputClass, labelClass } from "@/app/components/admin/ui";

interface PlanRequestModalProps {
  open: boolean;
  planName?: string;
  defaultEmail?: string;
  loading: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (payload: { phone?: string; email: string }) => void | Promise<void>;
}

const FORM_ID = "plan-request-form";

export function PlanRequestModal({
  open,
  planName,
  defaultEmail = "",
  loading,
  error,
  onClose,
  onSubmit,
}: PlanRequestModalProps) {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(defaultEmail);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    onSubmit({ phone: phone.trim() || undefined, email: email.trim() });
  };

  return (
    <ModalConfirmacion
      open={open}
      onClose={() => !loading && onClose()}
      title="Solicitar cambio de plan"
      maxWidth="md"
      footer={
        <>
          <button type="button" onClick={onClose} disabled={loading} className={btnSubtle}>
            Cancelar
          </button>
          <button type="submit" form={FORM_ID} disabled={loading} className={`${btnPrimary} py-2`}>
            {loading ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Enviar solicitud
              </>
            )}
          </button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-lg border border-blue-100 bg-blue-50/70 px-3.5 py-3 text-sm text-slate-600">
          <p>
            Se enviará una solicitud con el mensaje{" "}
            <span className="font-semibold text-slate-800">&quot;Cambio de plan&quot;</span>.
          </p>
          {planName && (
            <p className="mt-1 text-xs text-slate-500">
              Plan consultado: <span className="font-medium text-slate-700">{planName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="plan-request-phone" className={labelClass}>
            Teléfono de contacto
          </label>
          <input
            id="plan-request-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ej.: 11 2345-6789"
            maxLength={40}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="plan-request-email" className={labelClass}>
            Email de contacto
          </label>
          <input
            id="plan-request-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@empresa.com"
            className={inputClass}
          />
        </div>

        {error && (
          <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </form>
    </ModalConfirmacion>
  );
}
