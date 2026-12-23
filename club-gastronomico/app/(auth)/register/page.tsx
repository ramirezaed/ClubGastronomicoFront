// app/(auth)/register/page.tsx
"use client";

import { registerUser } from "@/services/auth.service";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Modal from "@/app/components/ui/Modal";
import { Eye, EyeOff } from "lucide-react";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500";

export default function RegisterPage() {
  const router = useRouter();

  // seteo los valores iniciales del formulario, por defecto estan en blanco
  const [name, setName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setCargando(true);
      setError("");

      const response = await registerUser({
        name,
        lastname,
        email,
        password,
      });

      setModalMessage(response.message || "Usuario registrado exitosamente");
      setModalOpen(true);

      setName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error al registrar usuario");
    } finally {
      setCargando(false);
    }
  }

  const handleCloseModal = () => {
    setModalOpen(false);
    router.push("/");
  };

  return (
    <>
      <div className="min-h-screen bg-[#F3F5F9]">
        <div className="w-full">
          <div className="overflow-hidden bg-white shadow-xl shadow-slate-900/10">
            <div className="flex flex-col md:flex-row">
              {/* Lado izquierdo - Logo y descripción */}
              <div className="flex w-full flex-col justify-center bg-[#16294A] p-8 md:w-1/2 md:p-12">
                <div className="mb-6">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-[#1E88E5]">
                    <span className="text-5xl">🍽️</span>
                  </div>
                  <h1 className="mb-4 text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
                    Club Gastronómico
                  </h1>
                  <p className="text-center text-lg text-slate-300">
                    La plataforma completa para la gestión de tu negocio gastronómico
                  </p>
                </div>

                <div className="mt-8 space-y-3 text-center text-slate-200">
                  <p className="flex justify-center gap-2">
                    <span className="text-blue-300">✓</span> Gestión de negocio
                  </p>
                  <p className="flex justify-center gap-2">
                    <span className="text-blue-300">✓</span> Menús digitales interactivos
                  </p>
                  <p className="flex justify-center gap-2">
                    <span className="text-blue-300">✓</span> Asistente IA
                  </p>
                  <p className="flex justify-center gap-2">
                    <span className="text-blue-300">✓</span> Reportes avanzados
                  </p>
                </div>
              </div>

              {/* Lado derecho - Formulario */}
              <div className="w-full p-8 md:w-1/2 md:p-12">
                <div className="mb-8 text-center">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">Crear cuenta</h2>
                  <p className="mt-2 text-slate-500">Regístrate para comenzar</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nombre</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                        placeholder="Tu nombre"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Apellido</label>
                      <input
                        type="text"
                        value={lastname}
                        onChange={(e) => setLastName(e.target.value)}
                        className={inputClass}
                        placeholder="Tu apellido"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                      placeholder="tu@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Contraseña</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                        placeholder="••••••••"
                        required
                        minLength={6}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                      >
                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Confirmar Contraseña</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                      >
                        {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={cargando}
                    className="w-full cursor-pointer rounded-lg bg-blue-600 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {cargando ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Registrando...</span>
                      </div>
                    ) : (
                      "Registrarse"
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-slate-600">
                    ¿Ya tienes una cuenta?{" "}
                    <Link href="/login" className="font-semibold text-blue-600 transition-colors hover:text-blue-700">
                      Iniciar sesión
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title="¡Registro exitoso!"
        message={modalMessage}
        theme="admin"
      />
    </>
  );
}
