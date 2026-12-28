"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  LogOut,
  Menu,
  X,
  Building2,
  Tag,
  UtensilsCrossed,
  ChevronDown,
  UserCircle,
  BarChart3,
  CreditCard,
  Wallet,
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
      label: "Empresa",
      icon: Building2,
      href: "/mi-empresa",
      active: pathname === "/mi-empresa" || pathname?.startsWith("/mi-empresa/"),
    },
    {
      label: "Informes",
      icon: BarChart3,
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      label: "Personal",
      icon: Users,
      href: "/personal",
      active: pathname === "/personal" || pathname?.startsWith("/personal/"),
    },
    {
      label: "Menú",
      icon: UtensilsCrossed,
      href: "/menu",
      active: pathname === "/menu" || pathname?.startsWith("/menu/"),
    },
    {
      label: "Categorías",
      icon: Tag,
      href: "/categorias",
      active: pathname === "/categorias" || pathname?.startsWith("/categorias/"),
    },
    {
      label: "Cierres de caja",
      icon: Wallet,
      href: "/cash-closures",
      active: pathname === "/cash-closures" || pathname?.startsWith("/cash-closures/"),
    },
    {
      label: "Planes disponibles",
      icon: CreditCard,
      href: "/planes-disponibles",
      active: pathname === "/planes-disponibles" || pathname?.startsWith("/planes-disponibles/"),
    },
  ];

  const displayName = session?.user.name || "Usuario";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <>
      {/* Botón hamburguesa - solo visible en móvil */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 rounded-lg border border-white/15 bg-[#16294A] p-2 text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-[#1E4E8C] cursor-pointer"
        aria-label="Abrir menú"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay - solo en móvil */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40 flex w-72 lg:w-64 flex-col
          bg-[#16294A] text-white
          border-r border-[#0F1E38]
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Marca */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E88E5]">
            <UtensilsCrossed className="h-[18px] w-[18px] text-white" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-white">Club Gastronómico</p>
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Panel del negocio</p>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Gestión</p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors
                    ${
                      item.active
                        ? "bg-[#1E4E8C] font-medium text-white shadow-sm"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      item.active ? "text-white" : "text-slate-400 group-hover:text-white"
                    }`}
                  />
                  <span>{item.label}</span>
                  {item.active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/90" />}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Pie: usuario */}
        <div className="relative shrink-0 border-t border-white/10 p-3" ref={dropdownRef}>
          {isProfileOpen && (
            <div className="absolute bottom-full left-3 right-3 mb-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-900/10">
              <Link
                href="/me"
                onClick={() => {
                  setIsProfileOpen(false);
                  setIsOpen(false);
                }}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <UserCircle className="h-4 w-4 text-slate-400" />
                Mi perfil
              </Link>

              <div className="h-px bg-slate-100" />

              <button
                onClick={logout}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Cerrar sesión
              </button>
            </div>
          )}

          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/5 focus:outline-none cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-xs font-semibold uppercase tracking-wide text-white">
              {initials || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{displayName}</p>
              <p className="truncate text-xs text-slate-400">{session?.user.email || "correo@ejemplo.com"}</p>
            </div>

            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Detalle decorativo */}
        <div className="shrink-0 border-t border-white/5 px-5 py-3">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Building2 className="h-3 w-3" />
            © Club Gastronómico
          </p>
        </div>
      </aside>
    </>
  );
}
