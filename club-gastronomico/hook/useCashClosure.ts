import {
  getCashClosures,
  getCurrentCashSummary,
  registerCashClosure,
} from "@/services/cashClosure.service";
import {
  CashClosure,
  CashSummaryResponse,
  RegisterCashClosurePayload,
} from "@/types/cashClosure.types";
import { useCallback, useState } from "react";

export const useCashClosure = () => {
  const [summary, setSummary] = useState<CashSummaryResponse | null>(null);
  const [closures, setClosures] = useState<CashClosure[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);

  const fetchCashData = useCallback(async (page = 1, background = false) => {
    if (!background) {
      setLoading(true);
    }
    setError(null);

    try {
      const [summaryResponse, historyResponse] = await Promise.all([
        getCurrentCashSummary(),
        getCashClosures({ page, limit: 10 }),
      ]);

      setSummary(summaryResponse);
      setClosures(historyResponse.data);

      setPagination({
        page: historyResponse.page || 1,
        limit: historyResponse.limit || 10,
        total: historyResponse.total || 0,
        totalPages: historyResponse.totalPages || 1,
      });

      return { summaryResponse, historyResponse };
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Error al obtener los datos de cierre de caja",
      );
    } finally {
      if (!background) {
        setLoading(false);
      }
    }
  }, []);

  const submitClosure = useCallback(async (payload: RegisterCashClosurePayload) => {
    setClosing(true);
    try {
      return await registerCashClosure(payload);
    } finally {
      setClosing(false);
    }
  }, []);

  return {
    summary,
    closures,
    pagination,
    loading,
    error,
    closing,
    fetchCashData,
    submitClosure,
  };
};
