// components/ui/Modal.tsx
"use client";

import { CheckCircle, X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  theme?: "light" | "admin";
}

export default function Modal({ isOpen, onClose, title, message, theme = "light" }: ModalProps) {
  if (!isOpen) return null;

  const isAdmin = theme === "admin";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        className={`max-w-md w-full animate-in fade-in zoom-in duration-300 ${
          isAdmin
            ? "rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15"
            : "bg-white rounded-2xl shadow-2xl"
        }`}
      >
        <div className="relative p-6">
          {/* Botón cerrar */}
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 transition cursor-pointer ${
              isAdmin ? "text-slate-400 hover:text-slate-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <X size={20} />
          </button>

          {/* Icono de éxito */}
          <div className="flex justify-center mb-4">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                isAdmin ? "bg-emerald-50 border border-emerald-100" : "bg-green-100"
              }`}
            >
              <CheckCircle className={`w-8 h-8 ${isAdmin ? "text-emerald-600" : "text-green-600"}`} />
            </div>
          </div>

          {/* Título */}
          <h2 className={`text-xl font-bold text-center mb-2 ${isAdmin ? "text-slate-900" : "text-gray-800"}`}>
            {title}
          </h2>

          {/* Mensaje */}
          <p className={`text-center mb-6 ${isAdmin ? "text-slate-500" : "text-gray-600"}`}>{message}</p>

          {/* Botón */}
          <button
            onClick={onClose}
            className={
              isAdmin
                ? "w-full rounded-lg bg-blue-600 text-white py-2.5 font-medium hover:bg-blue-700 cursor-pointer transition"
                : "w-full bg-linear-to-r from-orange-500 to-orange-600 text-white py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 cursor-pointer transition"
            }
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
