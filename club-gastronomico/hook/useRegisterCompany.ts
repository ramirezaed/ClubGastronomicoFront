"use client";

import { useCallback, useState } from "react";
import { useSession } from "next-auth/react";
import { meCompany, registerCompany } from "@/services/company.service";
import { me } from "@/services/user.service";
import { invalidateSessionCache } from "@/lib/session-cache";
import { Company, RegisterCompanyPayload } from "@/types/company.types";

export const useRegisterCompany = () => {
  const { update } = useSession();
  const [checking, setChecking] = useState(true);
  const [company, setCompany] = useState<Company | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // El registerCompany del backend actualiza la empresa del usuario en la BD.
  // Refrescamos la sesión para obtener un accessToken con el company_id nuevo.
  const refreshCompanySession = useCallback(async (): Promise<boolean> => {
    try {
      const updatedSession = await update({ refresh: true });
      invalidateSessionCache();

      if (
        !updatedSession?.accessToken ||
        !updatedSession.user?.company_id ||
        updatedSession.error === "RefreshAccessTokenError"
      ) {
        return false;
      }

      return true;
    } catch {
      return false;
    }
  }, [update]);

  const loadCompany = useCallback(async () => {
    setChecking(true);
    setCheckError(null);
    try {
      // /user/me consulta la empresa por el usuario del token (no por company_id),
      // así que sirve para distinguir "no tiene empresa" de un error real.
      const profile = await me();

      if (!profile.company) {
        setCompany(null);
        return;
      }

      try {
        const response = await meCompany();
        setCompany(response);
      } catch {
        // Si la empresa ya existe pero el accessToken todavía tiene company_id null,
        // refrescamos el token y volvemos a consultar.
        const refreshed = await refreshCompanySession();
        if (!refreshed) {
          throw new Error(
            "Tu empresa ya está registrada, pero la sesión no se actualizó. Volvé a iniciar sesión para verla.",
          );
        }

        const response = await meCompany();
        setCompany(response);
      }
    } catch (error) {
      setCheckError(error instanceof Error ? error.message : "Error al obtener los datos de la empresa");
    } finally {
      setChecking(false);
    }
  }, [refreshCompanySession]);

  const createCompany = async (payload: RegisterCompanyPayload): Promise<Company | undefined> => {
    setError(null);
    setLoading(true);
    try {
      await registerCompany(payload);

      const refreshed = await refreshCompanySession();
      if (!refreshed) {
        throw new Error(
          "La empresa se registró, pero no se pudo actualizar la sesión. Volvé a iniciar sesión para verla.",
        );
      }

      const companyData = await meCompany();
      setCompany(companyData);
      return companyData;
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error al registrar la empresa");
    } finally {
      setLoading(false);
    }
  };

  return {
    checking,
    company,
    checkError,
    loading,
    error,
    loadCompany,
    createCompany,
  };
};
