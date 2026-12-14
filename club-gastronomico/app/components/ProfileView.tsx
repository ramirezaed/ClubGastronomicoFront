"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useUser } from "@/hook/useUser";
import {
  Building,
  MapPin,
  CheckCircle,
  XCircle,
  Loader2,
  Edit2,
  Save,
  X,
  KeyRound,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";
import { useAuth } from "@/hook/useAuth";

export function ProfileView() {
  const { status } = useSession();

  const { profile, loading, error, meProfile, updateProfile } = useUser();
  const { updatePassword } = useAuth();

  const isFetched = useRef(false);

  // Estados para edición
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", lastname: "" });
  const [editError, setEditError] = useState<string | null>(null);

  // Estados para contraseña
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "" });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && !isFetched.current) {
      isFetched.current = true;
      meProfile();
    }
  }, [status, meProfile]);

  // --- Lógica de Perfil ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEditClick = () => {
    if (profile) {
      setFormData({ name: profile.name, lastname: profile.lastname });
      setIsEditing(true);
      setEditError(null);
    }
  };

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.lastname.trim()) {
      setEditError("El nombre y apellido son obligatorios");
      return;
    }

    setEditError(null);
    const res = await updateProfile({
      name: formData.name.trim(),
      lastname: formData.lastname.trim(),
    });

    if (res) {
      setIsEditing(false);
      meProfile();
    } else {
      setEditError("Error al actualizar el perfil");
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditError(null);
  };

  // --- Lógica de Contraseña ---
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      setPasswordError("Ambos campos son obligatorios");
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setPasswordError("La nueva contraseña debe tener al menos 6 caracteres");
      return;
    }

    setPasswordError(null);
    const res = await updatePassword({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    });

    if (res) {
      setShowPasswordModal(false);
      setPasswordData({ currentPassword: "", newPassword: "" });
    } else {
      setPasswordError("Error al cambiar la contraseña. Verifica tu contraseña actual.");
    }
  };

  if (status === "loading" || (loading && !profile)) {
    return (
      <div className="flex h-[calc(100vh-100px)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-slate-600">Cargando perfil...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[calc(100vh-100px)] items-center justify-center p-4">
        <div className="text-red-600 bg-red-50 p-6 rounded-xl border border-red-200 text-center max-w-md">
          <XCircle className="h-10 w-10 mx-auto mb-3 text-red-500" />
          <h2 className="text-lg font-bold mb-2">Error al cargar el perfil</h2>
          <p className="text-sm">{error}</p>
          <button
            onClick={() => meProfile()}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      <div className="space-y-6">
        {/* TARJETA 1: Información del Perfil */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">Información Personal</h2>
            <div className="flex items-center gap-3">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="inline-flex items-center justify-center px-4 py-2 border hover:cursor-pointer border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors bg-white"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Guardar cambios
                  </button>
                </>
              ) : (
                <button
                  onClick={handleEditClick}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 hover:cursor-pointer bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors shadow-sm"
                >
                  <Edit2 className="h-4 w-4" /> Editar perfil
                </button>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {editError && (
              <div className="mb-6 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                {editError}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Lado Izquierdo: Avatar y Estado */}
              <div className="lg:col-span-1 flex flex-col items-center lg:items-start border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
                <div className="h-28 w-28 bg-slate-100 border border-slate-200 text-slate-600 rounded-full flex items-center justify-center text-4xl font-light shadow-sm mb-4">
                  {formData.name && isEditing
                    ? formData.name.charAt(0).toUpperCase()
                    : profile.name.charAt(0).toUpperCase()}
                  {formData.lastname && isEditing
                    ? formData.lastname.charAt(0).toUpperCase()
                    : profile.lastname.charAt(0).toUpperCase()}
                </div>

                <div className="text-center lg:text-left w-full">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      profile.is_active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {profile.is_active ? <CheckCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                    {profile.is_active ? "Cuenta Activa" : "Cuenta Inactiva"}
                  </span>
                </div>
              </div>

              {/* Lado Derecho: Formulario */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nombre</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm">
                        {profile.name}
                      </div>
                    )}
                  </div>

                  {/* Apellido */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Apellido</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm">
                        {profile.lastname}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Correo Electrónico</label>
                    <div className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 text-sm flex items-center justify-between">
                      {profile.email}
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Lock className="h-3 w-3" /> No editable
                      </span>
                    </div>
                  </div>

                  {/* Empresa */}
                  <div>
                    <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                      <Building className="h-4 w-4 text-slate-400" /> Empresa
                    </label>
                    <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm">
                      {profile.company?.name || "No asignada"}
                    </div>
                  </div>

                  {/* Surcursal */}
                  <div>
                    <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                      <MapPin className="h-4 w-4 text-slate-400" /> Sucursal
                    </label>
                    <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 text-sm font-medium">
                      {profile.branch?.name || "No asignada"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TARJETA 2: Seguridad */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2 mb-1">
                <KeyRound className="h-5 w-5 text-slate-400" /> Seguridad de la cuenta
              </h3>
              <p className="text-sm text-slate-500">
                Actualiza tu contraseña periódicamente para mantener tu cuenta segura.
              </p>
            </div>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:cursor-pointer hover:bg-slate-50 transition-colors shadow-sm shrink-0"
            >
              Cambiar contraseña
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DE CAMBIO DE CONTRASEÑA */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <KeyRound className="h-5 w-5 text-blue-600" /> Cambiar contraseña
              </h3>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="text-slate-400 hover:text-slate-600 bg-slate-100 p-1.5 rounded-md transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="p-5 space-y-4">
              {passwordError && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 text-center">
                  {passwordError}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Contraseña actual</label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 pr-10 transition-all text-sm"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nueva contraseña</label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 pr-10 transition-all text-sm"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-2 border border-slate-300 hover:cursor-pointer text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                  {loading ? "Guardando..." : "Actualizar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
