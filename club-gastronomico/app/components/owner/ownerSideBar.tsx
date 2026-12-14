"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  LogOut,
  Menu,
  X,
  User as UserIcon,
  Building2,
  Tag,
  Utensils,
  ChevronDown,
  UserCircle,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useAuth } from "@/hook/useAuth";

export function OwnerSideBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // Menú en móviles
  const [isProfileOpen, setIsProfileOpen] = useState(false); // Menú desplegable de perfil
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();
  const { logout } = useAuth();

  // Cerrar el menú desplegable si se hace clic afuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    {
      label: "Informes",
      icon: Building2,
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      label: "Personal",
      icon: Users,
      href: "/personal",
      active: pathname === "/personal",
    },
    {
      label: "Menu",
      icon: Utensils,
      href: "/menu",
      active: pathname === "/menu",
    },
    {
      label: "Categorias",
      icon: Tag,
      href: "/categorias",
      active: pathname === "/categorias",
    },
  ];

  return (
    <>
      {/* Botón hamburguesa - solo visible en el celular */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-xl bg-slate-800 shadow-lg shadow-black/30 border border-slate-700 hover:bg-slate-700 hover:scale-105 transition-all duration-200"
      >
        {isOpen ? <X className="w-6 h-6 text-slate-100" /> : <Menu className="w-6 h-6 text-slate-100" />}
      </button>

      {/* Overlay - solo en celular*/}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed
          top-0 left-0
          h-screen
          w-72 lg:w-64
          bg-slate-900
          border-r border-slate-700/70
          z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          flex flex-col
          shadow-xl shadow-black/40
        `}
      >
        {/* HEADER DESPLEGABLE */}
        <div className="relative shrink-0 border-b border-slate-700/70" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-full p-4 flex items-center gap-3 hover:bg-slate-800/80 transition-colors focus:outline-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-sky-500 to-indigo-600 shadow-lg flex items-center justify-center shrink-0">
              <UserIcon className="w-5 h-5 text-white" />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-semibold text-slate-100 truncate">{session?.user.name || "Usuario"}</p>
              <p className="text-xs text-slate-400 truncate">{session?.user.email || "correo@ejemplo.com"}</p>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* MENÚ FLOTANTE DESPLEGABLE */}
          {isProfileOpen && (
            <div className="absolute top-full left-2 right-2 mt-1 bg-slate-800 border border-slate-700 rounded-xl shadow-lg shadow-black/50 overflow-hidden z-50 py-1">
              <Link
                href="/me"
                onClick={() => {
                  setIsProfileOpen(false);
                  setIsOpen(false); // Cierra el menú móvil si está abierto
                }}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-100 hover:bg-sky-500/20 hover:text-sky-200 transition-colors"
              >
                <UserCircle className="w-4 h-4" />
                Mi Perfil
              </Link>

              <div className="h-px bg-slate-700 my-1 mx-2" />

              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-300 hover:cursor-pointer hover:bg-red-500/20 hover:text-red-200 transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>
          )}
        </div>

        {/* Navegación Principal */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 
                  ${
                    item.active
                      ? "bg-linear-to-r from-sky-500/25 to-indigo-500/25 text-sky-100 font-medium shadow-sm shadow-sky-900/30"
                      : "text-slate-300 hover:bg-slate-800 hover:text-sky-200 hover:scale-[1.02] hover:shadow-md hover:shadow-sky-950/30"
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${item.active ? "text-sky-300" : "text-slate-400"}`} />
                <span>{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-1 h-6 bg-linear-to-b from-sky-400 to-indigo-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer opcional (puedes dejar solo un pequeño espacio o info) */}
        <div className="p-4 text-center">
          <p className="text-xs text-slate-500">© Club Gastronómico</p>
        </div>
      </aside>
    </>
  );
}
