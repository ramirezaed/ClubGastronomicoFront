import { createPlanRequest, getPlanRequests } from "@/services/planRequest.service";
import { CreatePlanRequestPayload, PlanRequestListItem } from "@/types/planRequest.types";
import { useCallback, useState } from "react";

export const usePlanRequests = () => {
  const [requests, setRequests] = useState<PlanRequestListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getPlanRequests();
      setRequests(response);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error al cargar solicitudes de cambio de plan");
    } finally {
      setLoading(false);
    }
  }, []);

  const submitRequest = useCallback(async (payload: CreatePlanRequestPayload) => {
    setSubmitting(true);
    try {
      return await createPlanRequest(payload);
    } finally {
      setSubmitting(false);
    }
  }, []);

  return { requests, loading, error, submitting, fetchRequests, submitRequest };
};
