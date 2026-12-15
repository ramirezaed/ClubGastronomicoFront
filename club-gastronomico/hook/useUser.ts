import {
  activate,
  deactivate,
  getById,
  me,
  meUpdate,
  registerEmployee,
  softDelete,
  updateRol,
} from "@/services/user.service";
import { IupdateUser, registerEmploye, registerEmployeResponse, User } from "@/types/user.types";
import { useCallback, useState } from "react";

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [employee, setEmployee] = useState<registerEmployeResponse | null>(null);
  const [profile, setProfile] = useState<User | null>(null);

  //obtener usuario por id
  const fetchById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getById(id);
      setUser(response);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : " error al obtener datos del usuario");
    } finally {
      setLoading(false);
    }
  }, []);

  // Activa una cuenta de usuario.
  const activateUser = async (id: string) => {
    setUpdating(true);
    setError(null);
    try {
      const response = await activate(id);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al activar usuario");
    } finally {
      setUpdating(false);
    }
  };
  //desactiva cuenta de usuario
  const deactivateUser = async (id: string) => {
    setUpdating(true);
    setError(null);
    try {
      const response = await deactivate(id);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al desactivar usuario");
    } finally {
      setUpdating(false);
    }
  };
  // alterna el estado de activado a desactivado, segun su estado actual
  const toogglestatus = async (id: string, isActive: boolean) => {
    if (isActive) {
      return deactivateUser(id);
    }
    return activateUser(id);
  };
  //baja logica de un usuario
  const deleteUser = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      return await softDelete(id);
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al eliminar usuario");
    } finally {
      setLoading(false);
    }
  };
  //hook para cambiar de rol a un usuario
  const updateRolUser = async (id: string, role_id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updateRol(id, role_id);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al cambiar el rol");
    } finally {
      setLoading(false);
    }
  };

  const addEmployee = async (data: registerEmploye) => {
    setError(null);
    setLoading(true);
    try {
      const response = await registerEmployee(data);
      setEmployee(response);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al registrar un nuevo empleado");
    } finally {
      setLoading(false);
    }
  };

  const meProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await me();
      setProfile(response);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al obtener datos de usuario");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = async (data: IupdateUser) => {
    setError(null);
    setLoading(true);
    try {
      const response = await meUpdate(data);
      setUser(response);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : "error al actualizar datos del usuario");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    user,
    employee,
    profile,
    updating,
    fetchById,
    activateUser,
    deactivateUser,
    toogglestatus,
    deleteUser,
    updateRolUser,
    addEmployee,
    meProfile,
    updateProfile,
  };
};
