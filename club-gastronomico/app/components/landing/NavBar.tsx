"use client";

import { useState, useEffect } from "react";
import { Store } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  scrollToSection: (id: string) => void;
}

export default function Navbar({ scrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b border-[#0F1E38] bg-[#16294A] transition-all duration-300 ${
        isScrolled ? "py-2 shadow-lg shadow-slate-900/20" : "py-3"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E88E5]">
            <Store className="h-5 w-5 text-white" />
          </div>
          <span className="whitespace-nowrap text-sm font-semibold text-white sm:text-base">
            Club Gastronómico
          </span>
        </div>

        {/* Menú Desktop */}
        <div className="hidden space-x-8 md:flex">
          {["Inicio", "Servicios", "Planes"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item === "Inicio" ? "hero" : item.toLowerCase())}
              className="cursor-pointer font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Botones Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-[#1E88E5] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-colors hover:bg-[#1E4E8C]"
          >
            Registrarse
          </Link>
        </div>

        {/* Botones Móvil */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            href="/login"
            className="whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Ingresar
          </Link>
          <Link
            href="/register"
            className="whitespace-nowrap rounded-lg bg-[#1E88E5] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E4E8C]"
          >
            Registrar
          </Link>
        </div>
      </div>
    </nav>
  );
}
