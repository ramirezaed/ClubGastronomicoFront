"use client";

import { useState } from "react";
import { Loader2, Package, PieChart as PieChartIcon, Search } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { topItemsResponse, topItem } from "@/types/reports.types";
import {
  EmptyReportState,
  ReportDateField,
  reportButtonClass,
  reportCardClass,
} from "@/app/components/reports/reportUi";

interface TopItemsReportProps {
  topItems: topItemsResponse | null;
  onSearch: (fromDate: string, toDate: string) => Promise<void>;
  today: string;
  compact?: boolean;
}

const COLORS = [
  "#4f46e5",
  "#6366f1",
  "#818cf8",
  "#a5b4fc",
  "#059669",
  "#34d399",
  "#64748b",
  "#94a3b8",
  "#cbd5e1",
  "#e2e8f0",
];

interface ChartDataItem {
  name: string;
  value: number;
  quantity: number;
  category: string;
  color: string;
}

export function TopItemsReport({ topItems, onSearch, today, compact = false }: TopItemsReportProps) {
  const [topFromDate, setTopFromDate] = useState(today);
  const [topToDate, setTopToDate] = useState(today);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (searching) return;
    setSearching(true);
    try {
      await onSearch(topFromDate, topToDate);
    } finally {
      setSearching(false);
    }
  };

  // Transformar datos para el gráfico con tipado correcto
  const chartData: ChartDataItem[] =
    topItems?.topItems?.map((item: topItem, index: number) => ({
      name: item.item_name,
      value: item.total_amount,
      quantity: item.total_quantity,
      category: item.category_name,
      color: COLORS[index % COLORS.length],
    })) || [];

  const totalAmount = chartData.reduce((sum: number, item: ChartDataItem) => sum + item.value, 0);
  const maxAmount = chartData.reduce((max: number, item: ChartDataItem) => Math.max(max, item.value), 0);

  return (
    <section className={`${reportCardClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
            <PieChartIcon className="h-5 w-5 text-indigo-600" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900">Top 5 productos</h2>
            <p className="mt-0.5 text-sm text-slate-500">Productos con mayor venta en el período</p>
          </div>
        </div>

        <div
          className={
            compact
              ? "grid grid-cols-2 gap-3"
              : "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
          }
        >
          <ReportDateField
            label="Desde"
            value={topFromDate}
            max={today}
            onChange={setTopFromDate}
            className={compact ? "w-full" : "w-full sm:flex-1 sm:min-w-[130px]"}
          />
          <ReportDateField
            label="Hasta"
            value={topToDate}
            max={today}
            onChange={setTopToDate}
            className={compact ? "w-full" : "w-full sm:flex-1 sm:min-w-[130px]"}
          />
          <button
            type="button"
            onClick={handleSearch}
            disabled={searching}
            className={`${reportButtonClass} ${
              compact ? "col-span-2 w-full" : "w-full sm:w-auto"
            } disabled:cursor-not-allowed disabled:opacity-70`}
          >
            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {searching ? "Buscando..." : "Buscar"}
          </button>
        </div>
      </div>

      {topItems && chartData.length > 0 ? (
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div
            className={
              compact
                ? "flex flex-col gap-5"
                : "grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
            }
          >
            {/* Gráfico de dona + leyenda */}
            <div className="flex min-w-0 flex-col">
              <div className="relative mx-auto h-56 w-full max-w-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      innerRadius={50}
                      outerRadius={78}
                      paddingAngle={2}
                      fill="#4f46e5"
                      dataKey="value"
                    >
                      {chartData.map((entry: ChartDataItem, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `$${Number(value ?? 0).toLocaleString("es-AR")}`}
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "10px",
                        padding: "8px 12px",
                        boxShadow: "0 8px 24px -12px rgba(15, 23, 42, 0.2)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                    Total
                  </span>
                  <span className="text-sm font-semibold tracking-tight text-slate-900 tabular-nums">
                    ${totalAmount.toLocaleString("es-AR")}
                  </span>
                </div>
              </div>

              <div className={`mt-4 grid gap-2 border-t border-slate-100 pt-4 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
                {chartData.map((item: ChartDataItem, index: number) => {
                  const share = totalAmount > 0 ? Math.round((item.value / totalAmount) * 100) : 0;
                  return (
                    <div key={index} className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span
                        className="min-w-0 flex-1 truncate text-xs text-slate-600"
                        title={`${item.name} · ${item.category}`}
                      >
                        {item.name}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-slate-700 tabular-nums">
                        {share}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tabla */}
            <div className={compact ? "min-w-0 border-t border-slate-100 pt-5" : "min-w-0"}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-800">Detalle por producto</h3>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {topItems.topItems.length} productos
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      <th className="py-2.5 pr-3 text-left">Producto</th>
                      <th className="px-3 py-2.5 text-center">Cant.</th>
                      <th className="py-2.5 pl-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {topItems.topItems.map((item: topItem, index: number) => (
                      <tr key={index} className="transition-colors hover:bg-slate-50">
                        <td className="py-3 pr-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <div className="min-w-0">
                              <p className="truncate font-medium text-slate-800">{item.item_name}</p>
                              <p className="mt-0.5 truncate text-xs text-slate-500">
                                {item.category_name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-center font-medium text-slate-600 tabular-nums">
                          {item.total_quantity}
                        </td>
                        <td className="relative py-3 pl-3 text-right">
                          <div
                            className="pointer-events-none absolute inset-y-1.5 right-0 rounded-md bg-indigo-50/80"
                            style={{
                              width: `${
                                maxAmount > 0 ? Math.max(10, (item.total_amount / maxAmount) * 70) : 0
                              }%`,
                            }}
                          />
                          <span className="relative font-semibold text-slate-900 tabular-nums">
                            ${item.total_amount.toLocaleString("es-AR")}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-slate-200">
                      <td colSpan={2} className="pt-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        Total
                      </td>
                      <td className="pt-3 text-right text-sm font-bold text-indigo-700 tabular-nums">
                        ${totalAmount.toLocaleString("es-AR")}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <EmptyReportState
            icon={Package}
            title="No hay datos para mostrar en el período seleccionado"
            description="Probá con otro rango de fechas o actualizá la búsqueda."
          />
        </div>
      )}
    </section>
  );
}
