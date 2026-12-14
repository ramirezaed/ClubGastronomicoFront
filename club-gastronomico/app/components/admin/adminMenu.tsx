"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Package,
  Shield,
  LogOut,
  Menu,
  X,
  User as UserIcon,
  Building2,
  ChevronDown,
  UserCircle,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useAuth } from "@/hook/useAuth";

export function AdminMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: session } = useSession();
  const { logout } = useAuth();

  // Cerrar el menú si se hace clic afuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Quitamos "Mi perfil" de aquí porque ahora está en el desplegable
  const menuItems = [
    {
      label: "Usuarios",
      icon: Users,
      href: "/users",
      active: pathname === "/users" || pathname?.startsWith("/users/"),
    },
    {
      label: "Empresas",
      icon: Building2,
      href: "/company",
      active: pathname === "/company" || pathname?.startsWith("/company/"),
    },
    {
      label: "Planes",
      icon: Package,
      href: "/planes",
      active: pathname === "/planes" || pathname?.startsWith("/planes/"),
    },
    {
      label: "Roles",
      icon: Shield,
      href: "/roles",
      active: pathname === "/roles" || pathname?.startsWith("/roles/"),
    },
  ];

  return (
    <>
      {/* Botón hamburguesa - solo visible en móvil */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-xl bg-white/95 backdrop-blur-sm shadow-lg border border-gray-100 hover:scale-105 transition-all duration-200 cursor-pointer"
      >
        {isOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
      </button>

      {/* Overlay - solo en móvil */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen w-72 lg:w-64
          bg-linear-to-r from-orange-100 via-orange-50 to-orange-100
          border-r border-orange-100 z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 flex flex-col
        `}
      >
        {/* HEADER DESPLEGABLE */}
        <div className="relative shrink-0 border-b border-orange-200/50" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-full p-4 flex items-center gap-3 hover:bg-white/40 transition-colors focus:outline-none cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-linear-to-r from-orange-500 to-orange-600 shadow-lg flex items-center justify-center shrink-0">
              <UserIcon className="w-5 h-5 text-white" />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <p className="text-sm font-semibold text-gray-800 truncate">{session?.user.name || "Usuario"}</p>
              <p className="text-xs text-gray-600 truncate">{session?.user.email || "correo@ejemplo.com"}</p>
            </div>

            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* MENÚ FLOTANTE DESPLEGABLE */}
          {isProfileOpen && (
            <div className="absolute top-full left-2 right-2 mt-1 bg-white border border-orange-100 rounded-xl shadow-lg overflow-hidden z-50 py-1">
              <Link
                href="/me"
                onClick={() => {
                  setIsProfileOpen(false);
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <UserCircle className="w-4 h-4" />
                Mi Perfil
              </Link>

              <div className="h-px bg-orange-100 my-1 mx-2" />

              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>
          )}
        </div>

        {/* Navegación */}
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
                      ? "bg-orange-100 text-orange-600 font-medium shadow-md"
                      : "text-gray-700 hover:bg-white/50 hover:text-orange-600 hover:scale-[1.02]"
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${item.active ? "text-orange-500" : "text-gray-500"}`} />
                <span>{item.label}</span>
                {item.active && (
                  <div className="ml-auto w-1 h-6 bg-linear-to-r from-orange-500 to-orange-600 rounded-full" />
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
