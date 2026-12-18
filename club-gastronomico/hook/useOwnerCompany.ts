"use client";

import { useCallback, useEffect, useState } from "react";
import { me } from "@/services/user.service";
import { UserCompany } from "@/types/user.types";

export const useOwnerCompany = () => {
  const [loading, setLoading] = useState(true);
  const [company, setCompany] = useState<UserCompany | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    const loadCompany = async () => {
      setLoading(true);
      setError(null);
      try {
        const profile = await me();
        if (!active) return;
        setCompany(profile.company ?? null);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Error al verificar la empresa del propietario");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCompany();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return {
    loading,
    company,
    hasCompany: Boolean(company),
    error,
    reload,
  };
};
