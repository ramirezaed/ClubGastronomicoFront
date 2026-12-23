import api from "@/lib/axios";
import {
  CashClosuresParams,
  CashClosuresResponse,
  CashClosure,
  CashSummaryResponse,
  RegisterCashClosurePayload,
} from "@/types/cashClosure.types";

export async function getCurrentCashSummary(): Promise<CashSummaryResponse> {
  const { data } = await api.get<CashSummaryResponse>("/cash-closures/current");
  return data;
}

export async function registerCashClosure(payload: RegisterCashClosurePayload): Promise<CashClosure> {
  const { data } = await api.post<CashClosure>("/cash-closures", payload);
  return data;
}

export async function getCashClosures(params?: CashClosuresParams): Promise<CashClosuresResponse> {
  const { data } = await api.get<CashClosuresResponse>("/cash-closures", { params });
  return data;
}
