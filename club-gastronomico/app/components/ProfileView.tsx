"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/hook/useAuth";
import { LoadingState } from "@/app/components/ui/loandigstate";
import {
  Badge,
  PageHeader,
  btnPrimary,
  btnSubtle,
  cardClass,
  inputClass,
  labelClass,
} from "@/app/components/admin/ui";

export function ProfileView() {
  const { data: session, status } = useSession();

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
      <LoadingState
        theme="admin"
        title="Cargando perfil"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <XCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
          <h3 className="mb-2 text-lg font-semibold text-slate-900">Error al cargar el perfil</h3>
          <p className="mb-6 text-sm text-slate-500">{error}</p>
          <button onClick={() => meProfile()} className={btnPrimary}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const initialName = formData.name && isEditing ? formData.name : profile.name;
  const initialLastname = formData.lastname && isEditing ? formData.lastname : profile.lastname;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={UserIcon}
        title="Mi perfil"
        subtitle="Gestiona tu información personal y la seguridad de tu cuenta"
      />

      <div className="space-y-6">
        {/* TARJETA 1: Información del Perfil */}
        <div className={`${cardClass} overflow-hidden`}>
          <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Información personal</h2>
            <div className="flex flex-wrap items-center gap-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className={btnSubtle}
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className={btnPrimary}
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Guardar cambios
                  </button>
                </>
              ) : (
                <button
                  onClick={handleEditClick}
                  className={btnPrimary}
                >
                  <Edit2 className="h-4 w-4" /> Editar perfil
                </button>
              )}
            </div>
          </div>

          <div className="p-6">
            {editError && (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {editError}
              </div>
            )}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Lado Izquierdo: Avatar y Estado */}
              <div className="flex flex-col items-center border-b border-slate-100 pb-6 lg:col-span-1 lg:items-start lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-4xl font-light text-blue-600 shadow-sm">
                  {initialName.charAt(0).toUpperCase()}
                  {initialLastname.charAt(0).toUpperCase()}
                </div>

                <div className="w-full text-center lg:text-left">
                  <Badge tone={profile.is_active ? "emerald" : "red"}>
                    {profile.is_active ? (
                      <CheckCircle className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {profile.is_active ? "Cuenta activa" : "Cuenta inactiva"}
                  </Badge>
                </div>
              </div>

              {/* Lado Derecho: Formulario */}
              <div className="space-y-6 lg:col-span-2">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Nombre */}
                  <div>
                    <label className={labelClass}>Nombre</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    ) : (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800">
                        {profile.name}
                      </div>
                    )}
                  </div>

                  {/* Apellido */}
                  <div>
                    <label className={labelClass}>Apellido</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    ) : (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800">
                        {profile.lastname}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Correo electrónico</label>
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500">
                      {profile.email}
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Lock className="h-3 w-3" /> No editable
                      </span>
                    </div>
                  </div>

                  {/* Empresa */}
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <Building className="h-3.5 w-3.5 text-slate-400" /> Empresa
                    </label>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800">
                      {profile.company?.name || "No asignada"}
                    </div>
                    {!profile.company && session?.user.role_name === "owner" && (
                      <Link href="/mi-empresa" className={`${btnPrimary} mt-2 w-fit`}>
                        Registrar empresa
                      </Link>
                    )}
                  </div>

                  {/* Sucursal */}
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" /> Sucursal
                    </label>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800">
                      {profile.branch?.name || "No asignada"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TARJETA 2: Seguridad */}
        <div className={`${cardClass} flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <KeyRound className="h-4 w-4 text-slate-400" /> Seguridad de la cuenta
            </h3>
            <p className="text-sm text-slate-500">
              Actualiza tu contraseña periódicamente para mantener tu cuenta segura.
            </p>
          </div>
          <button
            onClick={() => setShowPasswordModal(true)}
            className={`${btnSubtle} shrink-0`}
          >
            Cambiar contraseña
          </button>
        </div>
      </div>

      {/* MODAL DE CAMBIO DE CONTRASEÑA */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900">
                <KeyRound className="h-5 w-5 text-blue-600" /> Cambiar contraseña
              </h3>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="rounded-md bg-slate-100 p-1.5 text-slate-400 transition-colors hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4 p-5">
              {passwordError && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-center text-sm text-red-600">
                  {passwordError}
                </div>
              )}

              <div>
                <label className={labelClass}>Contraseña actual</label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className={`${inputClass} pr-10`}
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
                <label className={labelClass}>Nueva contraseña</label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className={`${inputClass} pr-10`}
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

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className={`${btnSubtle} flex-1`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`${btnPrimary} flex-1`}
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
