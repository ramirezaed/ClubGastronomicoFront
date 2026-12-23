import api from "@/lib/axios";
import {
  CreatePlanRequestPayload,
  PlanRequestListItem,
  PlanRequestResponse,
} from "@/types/planRequest.types";

export async function createPlanRequest(payload: CreatePlanRequestPayload): Promise<PlanRequestResponse> {
  const { data } = await api.post<PlanRequestResponse>("/plan-requests", payload);
  return data;
}

export async function getPlanRequests(): Promise<PlanRequestListItem[]> {
  const { data } = await api.get<PlanRequestListItem[]>("/plan-requests");
  return data;
}
