import { ReactNode } from "react";

interface Tab {
  id: string;
  label: string;
  icon: ReactNode;
}

interface ReportsTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: ReactNode;
  className?: string;
}

export function ReportsTabs({ tabs, activeTab, onTabChange, children, className = "" }: ReportsTabsProps) {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      {/* Contenedor de los Tabs con Scroll Horizontal */}
      <div className="border-b border-slate-200 w-full overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-none]">
        <div className="flex min-w-max gap-2.5 -mb-px px-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center gap-2 py-3 border-b-2 text-sm font-medium whitespace-nowrap hover:cursor-pointer transition-colors
                  ${
                    isActive
                      ? "border-blue-600 text-blue-700"
                      : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                  }
                `}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido del Tab */}
      <div className="flex-1 mt-6 w-full">{children}</div>
    </div>
  );
}
