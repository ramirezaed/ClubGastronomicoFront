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
        className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-xl bg-white shadow-lg border border-gray-200 hover:scale-105 transition-all duration-200"
      >
        {isOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
      </button>

      {/* Overlay - solo en celular*/}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside
        className={`
          fixed
          top-0 left-0
          h-screen
          w-72 lg:w-64
          bg-white
          border-r border-gray-200
          z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          flex flex-col
          shadow-xl
        `}
      >
        {/* HEADER DESPLEGABLE */}
        <div className="relative shrink-0 border-b border-gray-200" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors focus:outline-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 shadow-lg flex items-center justify-center shrink-0">
              <UserIcon className="w-5 h-5 text-white" />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-semibold text-gray-800 truncate">{session?.user.name || "Usuario"}</p>
              <p className="text-xs text-gray-500 truncate">{session?.user.email || "correo@ejemplo.com"}</p>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* MENÚ FLOTANTE DESPLEGABLE */}
          {isProfileOpen && (
            <div className="absolute top-full left-2 right-2 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50 py-1">
              <Link
                href="/me"
                onClick={() => {
                  setIsProfileOpen(false);
                  setIsOpen(false); // Cierra el menú móvil si está abierto
                }}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                <UserCircle className="w-4 h-4" />
                Mi Perfil
              </Link>

              <div className="h-px bg-gray-100 my-1 mx-2" />

              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:cursor-pointer hover:bg-red-50 transition-colors text-left"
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
                      ? "bg-linear-to-r from-indigo-50 to-purple-50 text-indigo-700 font-medium shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 hover:text-indigo-600 hover:scale-[1.02]"
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${item.active ? "text-indigo-600" : "text-gray-400"}`} />
                <span>{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-1 h-6 bg-linear-to-b from-indigo-500 to-purple-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer opcional (puedes dejar solo un pequeño espacio o info) */}
        <div className="p-4 text-center">
          <p className="text-xs text-gray-400">© Club Gastronómico</p>
        </div>
      </aside>
    </>
  );
}
