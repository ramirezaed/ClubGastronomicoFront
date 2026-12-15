// src/hooks/useAuth.ts
import { signIn, signOut } from "next-auth/react";

import { IUpdatePassword, LoginCredentials } from "@/types/auth.types";
import { useState } from "react";
import { changePassword } from "@/services/auth.service";

export const useAuth = () => {
  // const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  // const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const [employee, setEmployee] = useState<registerEmployeResponse | null>(null);
  // const [profile, setProfile] = useState<User | null>(null);

  const login = async (credentials: LoginCredentials) => {
    const result = await signIn("credentials", {
      ...credentials,
      redirect: false,
    });

    if (result?.error) {
      throw new Error();
    }
    window.location.href = "/";
  };

  const logout = async () => {
    await signOut({
      redirect: true,
      callbackUrl: "/",
    });
  };

  const updatePassword = async (params: IUpdatePassword) => {
    setError(null);
    setLoading(true);
    try {
      const response = await changePassword(params);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al actualizar contraseña");
    } finally {
      setLoading(false);
    }
  };

  return { error, loading, login, logout, updatePassword };
};
