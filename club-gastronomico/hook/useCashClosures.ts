import { getCashClosures } from "@/services/cashClosure.service";
import { CashClosure } from "@/types/cashClosure.types";
import { useCallback, useState } from "react";

export const useCashClosures = () => {
  const [closures, setClosures] = useState<CashClosure[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClosures = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getCashClosures({ page, limit: 10 });
      setClosures(response.data);
      setPagination({
        page: response.page || 1,
        limit: response.limit || 10,
        total: response.total || 0,
        totalPages: response.totalPages || 1,
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error al obtener los cierres de caja");
    } finally {
      setLoading(false);
    }
  }, []);

  return { closures, pagination, loading, error, fetchClosures };
};
