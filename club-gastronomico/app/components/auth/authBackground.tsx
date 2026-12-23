"use client";

import { ReactNode } from "react";

interface AuthBackgroundProps {
  children: ReactNode;
}

export const AuthBackground = ({ children }: AuthBackgroundProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F3F5F9]">
      {/* Fondo con texto diagonal paralelo */}
      <div className="absolute inset-0 h-full w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-full w-full">
            {/* Diagonal 1 - arriba */}
            <div className="absolute -top-20 left-1/2 w-[200%] -translate-x-1/2 -rotate-12">
              <p className="whitespace-nowrap text-center text-[6rem] font-black tracking-wide text-[#16294A]/5 md:text-[8rem] lg:text-[9rem]">
                Club Gastronómico
              </p>
            </div>
            {/* Diagonal 2 - centro */}
            <div className="absolute left-1/2 top-1/2 w-[200%] -translate-x-1/2 -translate-y-1/2 -rotate-12">
              <p className="whitespace-nowrap text-center text-[6rem] font-black tracking-wide text-[#1E88E5]/10 md:text-[8rem] lg:text-[9rem]">
                Club Gastronómico
              </p>
            </div>
            {/* Diagonal 3 - abajo */}
            <div className="absolute -bottom-20 left-1/2 w-[200%] -translate-x-1/2 -rotate-12">
              <p className="whitespace-nowrap text-center text-[6rem] font-black tracking-wide text-[#16294A]/5 md:text-[8rem] lg:text-[9rem]">
                Club Gastronómico
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">{children}</div>
    </div>
  );
};
