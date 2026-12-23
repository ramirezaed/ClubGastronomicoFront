"use client";

import { TrendingUp, Calendar, Package } from "lucide-react";
import { salesEvolutions, evolutionMonths } from "@/types/reports.types";
import { EmptyReportState, reportCardClass } from "@/app/components/reports/reportUi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";

// Formatear mes para mostrar (ej: "2026-05" -> "May 2026")
function formatMonth(monthStr: string) {
  const [year, month] = monthStr.split("-");
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
}

// Formatear moneda
function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

interface EvolutionTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      fullMonth: string;
      orders: number;
      amount: number;
    };
  }>;
}

function EvolutionTooltip({ active, payload }: EvolutionTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.25)]">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
          {formatMonth(data.fullMonth)}
        </p>
        <div className="space-y-1.5">
          <p className="text-xs text-slate-500">
            Pedidos: <span className="font-semibold text-indigo-600 tabular-nums">{data.orders}</span>
          </p>
          <p className="text-xs text-slate-500">
            Ventas: <span className="font-semibold text-emerald-600 tabular-nums">{formatCurrency(data.amount)}</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
}

interface EvolutionsMonthsProps {
  evolutions: salesEvolutions | null;
  loading?: boolean;
}

export function EvolutionsMonths({ evolutions, loading }: EvolutionsMonthsProps) {
  // Formatear datos para el gráfico
  const chartData =
    evolutions?.months?.map((item: evolutionMonths) => ({
      month: formatMonth(item.month),
      fullMonth: item.month,
      orders: item.total_orders,
      amount: item.total_amount,
    })) || [];

  // Calcular el rango del eje Y ajustado a los datos
  const minAmount = Math.min(...chartData.map((item) => item.amount), 0);
  const maxAmount = Math.max(...chartData.map((item) => item.amount), 0);

  // Rango ajustado: 10% del rango total
  const range = maxAmount - minAmount;
  const padding = range * 0.15 || 100000;

  // Forzar valores específicos para que se vea la diferencia
  const yAxisMin = Math.max(0, minAmount - padding);
  const yAxisMax = maxAmount + padding;

  // ✅ CORRECCIÓN: Eliminar ticks duplicados
  const customTicks = [yAxisMin, minAmount, (minAmount + maxAmount) / 2, maxAmount, yAxisMax];
  const uniqueTicks = customTicks.filter((value, index, self) => self.indexOf(value) === index).sort((a, b) => a - b);

  // Calcular totales
  const totalOrders = chartData.reduce((sum, item) => sum + item.orders, 0);
  const totalAmount = chartData.reduce((sum, item) => sum + item.amount, 0);
  const averageOrders = chartData.length > 0 ? Math.round(totalOrders / chartData.length) : 0;

  // Encontrar el mes con más ventas
  const bestMonth = chartData.reduce(
    (max, item) => (item.orders > max.orders ? item : max),
    chartData[0] || { month: "", orders: 0, amount: 0, fullMonth: "" },
  );

  // Tendencia de ventas: último mes vs. mes anterior (solo visual)
  const lastMonth = chartData[chartData.length - 1];
  const previousMonth = chartData.length > 1 ? chartData[chartData.length - 2] : null;
  const salesTrend =
    lastMonth && previousMonth && previousMonth.amount > 0
      ? {
          direction: lastMonth.amount >= previousMonth.amount ? ("up" as const) : ("down" as const),
          label: `${Math.abs(Math.round(((lastMonth.amount - previousMonth.amount) / previousMonth.amount) * 100))}%`,
        }
      : undefined;

  if (loading) {
    return (
      <section className={`${reportCardClass} p-5 sm:p-6`}>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="h-80 rounded-lg bg-slate-100" />
          <div className="h-40 rounded-lg bg-slate-100" />
        </div>
      </section>
    );
  }

  return (
    <section className={`${reportCardClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Evolución de ventas</h2>
              <p className="mt-0.5 text-sm text-slate-500">Ventas mensuales en pesos argentinos</p>
            </div>
          </div>

          {chartData.length > 0 && (
            <span className="w-fit shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              Últimos {chartData.length} meses
            </span>
          )}
        </div>

        {chartData.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              <Package className="h-3.5 w-3.5 text-slate-500" />
              Promedio mensual: <span className="font-semibold text-slate-800 tabular-nums">{averageOrders} pedidos</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              Mejor mes: <span className="font-semibold text-slate-800">{bestMonth?.month || "N/A"}</span>
              <span className="text-slate-400">({bestMonth?.orders || 0} pedidos)</span>
            </span>
            {salesTrend && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${
                  salesTrend.direction === "up"
                    ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                    : "border-rose-100 bg-rose-50 text-rose-700"
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
                {salesTrend.label} vs. mes anterior
              </span>
            )}
          </div>
        )}
      </div>

      {chartData.length > 0 ? (
        <div className="flex flex-1 flex-col gap-6 p-5 sm:p-6">
          {/* Gráfico de líneas */}
          <div>
            <div className="h-72 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />

                  {/* Eje X - Meses abajo */}
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={{ stroke: "#e2e8f0" }}
                    padding={{ left: 10, right: 10 }}
                    dy={6}
                  />

                  {/* ✅ CORRECCIÓN: Usar uniqueTicks en lugar del array con duplicados */}
                  <YAxis
                    domain={[yAxisMin, yAxisMax]}
                    ticks={uniqueTicks}
                    width={84}
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => formatCurrency(value)}
                  />

                  <Tooltip content={<EvolutionTooltip />} cursor={{ stroke: "#cbd5e1", strokeDasharray: "4 4" }} />

                  <Legend
                    verticalAlign="top"
                    align="right"
                    height={32}
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontSize: 12, color: "#64748b", paddingBottom: 8 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="amount"
                    name="Ventas"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    dot={{
                      stroke: "#4f46e5",
                      strokeWidth: 2,
                      r: 4,
                      fill: "white",
                    }}
                    activeDot={{
                      stroke: "#4f46e5",
                      strokeWidth: 2,
                      r: 6,
                      fill: "#4f46e5",
                    }}
                  />

                  {/* Línea de referencia para el promedio */}
                  <ReferenceLine
                    y={totalAmount / chartData.length}
                    stroke="#94a3b8"
                    strokeDasharray="4 4"
                    label={{
                      value: "Promedio",
                      position: "insideBottomRight",
                      fill: "#94a3b8",
                      fontSize: 10,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tabla de evolución */}
          <div className="overflow-hidden rounded-lg border border-slate-200/80">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/50 px-4 py-3">
              <h3 className="text-sm font-semibold text-slate-800">Detalle mensual</h3>
              <span className="text-xs font-medium text-slate-500">{chartData.length} meses</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/30 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-2.5 text-left">Mes</th>
                    <th className="px-4 py-2.5 text-right">Pedidos</th>
                    <th className="px-4 py-2.5 text-right">Ventas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {chartData.map((item, index) => (
                    <tr key={index} className="transition-colors hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-800">{item.month}</td>
                      <td className="px-4 py-3 text-right text-sm font-medium text-slate-600 tabular-nums">
                        {item.orders}
                      </td>
                      <td className="relative px-4 py-3 text-right">
                        <div
                          className="pointer-events-none absolute inset-y-1.5 right-2 rounded-md bg-emerald-50/80"
                          style={{
                            width: `${
                              maxAmount > 0 ? Math.max(10, (item.amount / maxAmount) * 70) : 0
                            }%`,
                          }}
                        />
                        <span className="relative text-sm font-semibold text-emerald-700 tabular-nums">
                          {formatCurrency(item.amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200 bg-slate-50/70">
                    <td className="px-4 py-3 text-sm font-medium text-slate-600">Total</td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-indigo-700 tabular-nums">
                      {totalOrders}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-emerald-700 tabular-nums">
                      {formatCurrency(totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <EmptyReportState
            icon={TrendingUp}
            title="No hay datos de evolución para mostrar"
            description="No se encontraron ventas en los últimos meses."
          />
        </div>
      )}
    </section>
  );
}
