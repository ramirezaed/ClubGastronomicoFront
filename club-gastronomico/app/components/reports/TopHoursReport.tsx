"use client";

import { useState } from "react";
import { Loader2, Search, Clock, TrendingUp, Award, BarChart3 } from "lucide-react";
import { TopHoursResponse, topDayHour } from "@/types/reports.types";
import {
  EmptyReportState,
  ReportDateField,
  reportButtonClass,
  reportCardClass,
  reportFieldLabelClass,
} from "@/app/components/reports/reportUi";

interface TopHoursReportProps {
  topHours: TopHoursResponse | null;
  onSearch: (dateFrom: string, dateTo: string) => Promise<void>;
  today: string;
}

export function TopHoursReport({ topHours, onSearch, today }: TopHoursReportProps) {
  const [dateFrom, setDateFrom] = useState(today);
  const [dateTo, setDateTo] = useState(today);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (searching) return;
    setSearching(true);
    try {
      await onSearch(dateFrom, dateTo);
    } finally {
      setSearching(false);
    }
  };

  // Calcular el total de pedidos para mostrar estadísticas
  const totalOrders = topHours?.top_hours?.reduce((sum: number, hour: topDayHour) => sum + hour.total_orders, 0) || 0;

  // Encontrar la hora con más pedidos
  const topHour = topHours?.top_hours?.reduce((max: topDayHour | null, hour: topDayHour) => {
    if (!max || hour.total_orders > max.total_orders) return hour;
    return max;
  }, null);

  // Calcular el promedio
  const averageOrders = topHours?.top_hours?.length ? Math.round(totalOrders / topHours.top_hours.length) : 0;

  // Valor máximo para las barras discretas
  const maxOrders = topHours?.top_hours?.reduce(
    (max: number, hour: topDayHour) => Math.max(max, hour.total_orders),
    0,
  ) || 0;

  return (
    <section className={`${reportCardClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
            <Clock className="h-5 w-5 text-indigo-600" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-slate-900">Horas pico</h2>
            <p className="mt-0.5 text-sm text-slate-500">Pedidos por franja horaria</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
          <ReportDateField
            label="Desde"
            value={dateFrom}
            max={today}
            onChange={setDateFrom}
            className="w-full sm:flex-1 sm:min-w-[130px]"
          />
          <ReportDateField
            label="Hasta"
            value={dateTo}
            max={today}
            onChange={setDateTo}
            className="w-full sm:flex-1 sm:min-w-[130px]"
          />
          <button
            type="button"
            onClick={handleSearch}
            disabled={searching}
            className={`${reportButtonClass} w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto`}
          >
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {searching ? "Buscando..." : "Buscar"}
          </button>
        </div>
      </div>

      {topHours && topHours.top_hours.length > 0 ? (
        <>
          {/* Estadísticas resumen compactas */}
          <div className="grid grid-cols-1 divide-y divide-slate-100 border-b border-slate-100 bg-slate-50/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-white">
                <Award className="h-4 w-4 text-indigo-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Hora pico</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-800 tabular-nums">
                  {topHour?.label || "N/A"}
                  <span className="ml-1.5 text-xs font-normal text-slate-500">
                    · {topHour?.total_orders || 0} pedidos
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-white">
                <TrendingUp className="h-4 w-4 text-indigo-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Total pedidos</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-800 tabular-nums">
                  {totalOrders}
                  <span className="ml-1.5 text-xs font-normal text-slate-500">
                    · en {topHours.top_hours.length} horas
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-100 bg-white">
                <BarChart3 className="h-4 w-4 text-emerald-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Promedio por hora</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-800 tabular-nums">
                  {averageOrders}
                  <span className="ml-1.5 text-xs font-normal text-slate-500">pedidos</span>
                </p>
              </div>
            </div>
          </div>

          {/* Tabla */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/30 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3 text-left sm:px-6">#</th>
                  <th className="px-4 py-3 text-left">Hora</th>
                  <th className="px-4 py-3 text-left">Día</th>
                  <th className="px-5 py-3 text-right sm:px-6">Pedidos</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {topHours.top_hours.map((hour: topDayHour, index: number) => {
                  // 1. Separamos el label en palabras
                  const parts = hour.label.split(" ");
                  let day = parts[0] || "N/A";
                  day = day.charAt(0).toUpperCase() + day.slice(1); // "Miércoles"
                  const times = parts.filter((p: string) => p.includes(":"));
                  const time = times.length > 1 ? `${times[0]} - ${times[1]}` : times[0] || hour.label;

                  return (
                    <tr key={index} className="transition-colors hover:bg-slate-50">
                      <td className="px-5 py-3.5 sm:px-6">
                        <span
                          className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-xs font-semibold tabular-nums ${
                            index === 0
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          #{index + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-sm font-medium text-slate-800 tabular-nums">{time}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          {day}
                        </span>
                      </td>
                      <td className="relative px-5 py-3.5 text-right sm:px-6">
                        <div
                          className="pointer-events-none absolute inset-y-2 right-4 rounded-md bg-indigo-50/80 sm:right-5"
                          style={{
                            width: `${maxOrders > 0 ? Math.max(12, (hour.total_orders / maxOrders) * 70) : 0}%`,
                          }}
                        />
                        <span
                          className={`relative text-sm font-semibold tabular-nums ${
                            index === 0 ? "text-indigo-700" : "text-slate-700"
                          }`}
                        >
                          {hour.total_orders}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr className="border-t border-slate-200 bg-slate-50/70">
                  <td className="px-5 py-3.5 sm:px-6" colSpan={3}>
                    <span className="text-sm font-medium text-slate-600">Total</span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm font-bold text-indigo-700 tabular-nums sm:px-6">
                    {totalOrders}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </>
      ) : (
        <div className="p-5 sm:p-6">
          <EmptyReportState
            icon={Clock}
            title="No hay datos de horas para mostrar"
            description="Seleccioná un rango de fechas y buscá para ver los resultados."
          />
        </div>
      )}
    </section>
  );
}
