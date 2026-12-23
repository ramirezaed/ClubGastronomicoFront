"use client";

import { useState } from "react";
import { Loader2, Search, XCircle, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { cancellationsAnalysisResponse, reasonCancellations } from "@/types/reports.types";
import {
  EmptyReportState,
  ReportDateField,
  reportButtonClass,
  reportCardClass,
} from "@/app/components/reports/reportUi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
} from "recharts";

interface CancellationsAnalysisReportProps {
  analysis: cancellationsAnalysisResponse | null;
  onSearch: (dateFrom: string, dateTo: string) => Promise<void>;
  today: string;
}

const COLORS = ["#312e81", "#4338ca", "#4f46e5", "#6366f1", "#818cf8", "#64748b", "#94a3b8", "#cbd5e1"];

const tooltipStyle = {
  backgroundColor: "white",
  border: "1px solid #e2e8f0",
  borderRadius: "10px",
  padding: "8px 12px",
  boxShadow: "0 8px 24px -12px rgba(15, 23, 42, 0.2)",
};

export function CancellationsAnalysisReport({ analysis, onSearch, today }: CancellationsAnalysisReportProps) {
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

  // Preparar datos para los gráficos
  const chartData =
    analysis?.reasons?.map((item: reasonCancellations, index: number) => ({
      name: item.reason.length > 20 ? item.reason.substring(0, 20) + "..." : item.reason,
      fullName: item.reason,
      total: item.total,
      percentage: item.percentage_of_cancellations,
      color: COLORS[index % COLORS.length],
    })) || [];

  const pieData = chartData.map((item) => ({
    name: item.name,
    value: item.total,
    percentage: item.percentage,
  }));

  const maxReasonTotal = chartData.reduce((max, item) => Math.max(max, item.total), 0);

  return (
    <section className="flex flex-col gap-4">
      {/* Encabezado y filtros */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
            <BarChart3 className="h-5 w-5 text-indigo-600" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900">Análisis de cancelaciones</h2>
            <p className="mt-0.5 text-sm text-slate-500">Motivos y distribución de pedidos cancelados</p>

            {analysis && analysis.reasons && analysis.reasons.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">
                  Total pedidos:{" "}
                  <span className="font-semibold text-slate-800 tabular-nums">{analysis.total_orders}</span>
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">
                  Cancelaciones:{" "}
                  <span className="font-semibold text-slate-800 tabular-nums">
                    {analysis.total_cancellations}
                  </span>
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600">
                  Tasa:{" "}
                  <span className="font-semibold text-slate-800 tabular-nums">
                    {analysis.cancellation_percentage}%
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
          <ReportDateField
            label="Desde"
            value={dateFrom}
            max={today}
            onChange={setDateFrom}
            className="w-full sm:w-[150px]"
          />
          <ReportDateField
            label="Hasta"
            value={dateTo}
            max={today}
            onChange={setDateTo}
            className="w-full sm:w-[150px]"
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

      {/* Mostrar datos */}
      {analysis && analysis.reasons && analysis.reasons.length > 0 ? (
        <div className="grid grid-cols-12 gap-5">
          {/* Gráfico de barras principal */}
          <div className={`${reportCardClass} col-span-12 p-6 xl:col-span-8`}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50">
                <BarChart3 className="h-4 w-4 text-indigo-600" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Cancelaciones por razón</h3>
                <p className="mt-0.5 text-xs text-slate-500">Cantidad de cancelaciones por motivo</p>
              </div>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 24, left: 6, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={96}
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [`${value} cancelaciones`, ""]}
                    labelFormatter={(label) => {
                      const item = chartData.find((d) => d.name === label);
                      return item?.fullName || label;
                    }}
                    contentStyle={tooltipStyle}
                  />
                  <Bar dataKey="total" fill="#4f46e5" radius={[0, 6, 6, 0]} barSize={18}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Dona */}
          <div className={`${reportCardClass} col-span-12 p-6 xl:col-span-4`}>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50">
                <PieChartIcon className="h-4 w-4 text-indigo-600" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Distribución</h3>
                <p className="mt-0.5 text-xs text-slate-500">Participación por motivo</p>
              </div>
            </div>

            <div className="relative mx-auto h-56 w-full max-w-xs">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    innerRadius={50}
                    outerRadius={76}
                    paddingAngle={2}
                    fill="#4f46e5"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#ffffff" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => {
                      const item = pieData.find((d) => d.name === name);
                      return [`${value} cancelaciones (${item?.percentage || 0}%)`, ""];
                    }}
                    contentStyle={tooltipStyle}
                  />
                </RePieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                  Cancelaciones
                </span>
                <span className="text-lg font-semibold tracking-tight text-slate-900 tabular-nums">
                  {analysis.total_cancellations}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4">
              {chartData.map((item, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="min-w-0 flex-1 truncate text-xs text-slate-600" title={item.fullName}>
                    {item.fullName}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-slate-700 tabular-nums">
                    {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tabla de razones */}
          <div className={`${reportCardClass} col-span-12 overflow-hidden`}>
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Detalle por razón</h3>
                <p className="mt-0.5 text-xs text-slate-500">Participación de cada motivo</p>
              </div>
              <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                {analysis.reasons.length} motivos
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3 text-left sm:px-6">Razón</th>
                    <th className="px-4 py-3 text-right">Cancelaciones</th>
                    <th className="px-5 py-3 text-right sm:px-6">Porcentaje</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {analysis.reasons.map((item: reasonCancellations, index: number) => (
                    <tr key={index} className="transition-colors hover:bg-slate-50">
                      <td className="px-5 py-3.5 text-sm font-medium text-slate-800 sm:px-6">{item.reason}</td>
                      <td className="relative px-4 py-3.5 text-right">
                        <div
                          className="pointer-events-none absolute inset-y-2 right-2 rounded-md bg-indigo-50/80"
                          style={{
                            width: `${
                              maxReasonTotal > 0 ? Math.max(10, (item.total / maxReasonTotal) * 70) : 0
                            }%`,
                          }}
                        />
                        <span className="relative text-sm font-medium text-slate-700 tabular-nums">
                          {item.total}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right sm:px-6">
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                          {item.percentage_of_cancellations}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200 bg-slate-50/70">
                    <td className="px-5 py-3.5 text-sm font-medium text-slate-600 sm:px-6">Total</td>
                    <td className="px-4 py-3.5 text-right text-sm font-bold text-indigo-700 tabular-nums">
                      {analysis.total_cancellations}
                    </td>
                    <td className="px-5 py-3.5 text-right text-sm font-bold text-indigo-700 tabular-nums sm:px-6">
                      {analysis.cancellation_percentage}%
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className={`${reportCardClass} p-5 sm:p-6`}>
          <EmptyReportState
            icon={XCircle}
            title="No hay datos de cancelaciones para mostrar"
            description="Seleccioná un rango de fechas y buscá para ver los resultados."
          />
        </div>
      )}
    </section>
  );
}
