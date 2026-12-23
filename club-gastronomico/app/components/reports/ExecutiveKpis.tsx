"use client";

import type { LucideIcon } from "lucide-react";
import { BarChart3, Clock, DollarSign, Package, TrendingUp, XCircle } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import type {
  canceledSalesResponse,
  cancellationsAnalysisResponse,
  DailySalesResponse,
  salesEvolutions,
  topDayHour,
  topItemsResponse,
  TopHoursResponse,
} from "@/types/reports.types";

type KpiTone = "indigo" | "emerald" | "slate";

const toneStyles: Record<KpiTone, { iconBox: string; icon: string; spark: string }> = {
  indigo: { iconBox: "border-indigo-100 bg-indigo-50", icon: "text-indigo-600", spark: "#4f46e5" },
  emerald: { iconBox: "border-emerald-100 bg-emerald-50", icon: "text-emerald-600", spark: "#059669" },
  slate: { iconBox: "border-slate-200 bg-slate-50", icon: "text-slate-600", spark: "#64748b" },
};

function formatMoney(value: number) {
  return `$${value.toLocaleString("es-AR")}`;
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function Sparkline({ data, id, color }: { data?: number[]; id: string; color: string }) {
  if (!data || data.length < 2) return null;
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <div className="mt-4 h-11 w-full" aria-hidden="true">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${id})`}
            dot={false}
            activeDot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

interface KpiSparkCardProps {
  label: string;
  value: string;
  helper?: string;
  icon: LucideIcon;
  tone: KpiTone;
  sparklineId: string;
  sparklineData?: number[];
}

function KpiSparkCard({
  label,
  value,
  helper,
  icon: Icon,
  tone,
  sparklineId,
  sparklineData,
}: KpiSparkCardProps) {
  const styles = toneStyles[tone];

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${styles.iconBox}`}
        >
          <Icon className={`h-4 w-4 ${styles.icon}`} />
        </span>
      </div>

      <div className="mt-2 flex-1">
        <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-[28px]">{value}</p>
        {helper && <p className="mt-1 truncate text-xs text-slate-500">{helper}</p>}
        <Sparkline data={sparklineData} id={sparklineId} color={styles.spark} />
      </div>
    </div>
  );
}

interface ExecutiveKpisProps {
  isPremium: boolean;
  dailySales: DailySalesResponse | null;
  canceledSales: canceledSalesResponse | null;
  topItems: topItemsResponse | null;
  evolutions: salesEvolutions | null;
  analysisCancelled: cancellationsAnalysisResponse | null;
  topHours: TopHoursResponse | null;
}

export function ExecutiveKpis({
  isPremium,
  dailySales,
  canceledSales,
  topItems,
  evolutions,
  analysisCancelled,
  topHours,
}: ExecutiveKpisProps) {
  if (isPremium) {
    const months = evolutions?.months ?? [];
    const monthsCount = months.length;
    const totalAmount = months.reduce((sum, month) => sum + month.total_amount, 0);
    const totalOrders = months.reduce((sum, month) => sum + month.total_orders, 0);
    const reasons = analysisCancelled?.reasons ?? [];

    const topHour = topHours?.top_hours?.reduce((max: topDayHour | null, hour: topDayHour) => {
      if (!max || hour.total_orders > max.total_orders) return hour;
      return max;
    }, null);
    const hoursList = topHours?.top_hours ?? [];
    const hoursTotal = hoursList.reduce((sum, hour) => sum + hour.total_orders, 0);

    return (
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiSparkCard
          label="Ventas totales"
          value={monthsCount > 0 ? formatMoney(totalAmount) : "—"}
          helper={monthsCount > 0 ? `En ${monthsCount} meses` : undefined}
          icon={DollarSign}
          tone="indigo"
          sparklineId="kpi-spark-ventas"
          sparklineData={months.map((month) => month.total_amount)}
        />

        <KpiSparkCard
          label="Pedidos totales"
          value={monthsCount > 0 ? totalOrders.toLocaleString("es-AR") : "—"}
          helper={monthsCount > 0 ? `En ${monthsCount} meses` : undefined}
          icon={Package}
          tone="emerald"
          sparklineId="kpi-spark-pedidos"
          sparklineData={months.map((month) => month.total_orders)}
        />

        <KpiSparkCard
          label="Tasa de cancelación"
          value={analysisCancelled ? `${analysisCancelled.cancellation_percentage}%` : "—"}
          helper={
            analysisCancelled
              ? `${analysisCancelled.total_cancellations} cancelaciones de ${analysisCancelled.total_orders} pedidos`
              : undefined
          }
          icon={XCircle}
          tone="slate"
          sparklineId="kpi-spark-cancelaciones"
          sparklineData={reasons.map((reason) => reason.total)}
        />

        <KpiSparkCard
          label="Pedidos por hora"
          value={hoursList.length > 0 ? hoursTotal.toLocaleString("es-AR") : "—"}
          helper={topHour ? `Hora pico: ${topHour.label}` : undefined}
          icon={Clock}
          tone="indigo"
          sparklineId="kpi-spark-horas"
          sparklineData={hoursList.map((hour) => hour.total_orders)}
        />
      </section>
    );
  }

  const topList = topItems?.topItems ?? [];
  const topAmount = topList.reduce((sum, item) => sum + item.total_amount, 0);

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <KpiSparkCard
        label="Ventas del día"
        value={dailySales ? formatMoney(dailySales.total_amount) : "—"}
        helper={dailySales ? `${dailySales.total_orders} pedidos · ${formatDate(dailySales.date)}` : undefined}
        icon={TrendingUp}
        tone="indigo"
        sparklineId="kpi-spark-ventas-dia"
      />

      <KpiSparkCard
        label="Pedidos del día"
        value={dailySales ? dailySales.total_orders.toLocaleString("es-AR") : "—"}
        helper={dailySales ? formatDate(dailySales.date) : undefined}
        icon={Package}
        tone="emerald"
        sparklineId="kpi-spark-pedidos-dia"
      />

      <KpiSparkCard
        label="Cancelaciones del día"
        value={canceledSales ? canceledSales.total_orders.toLocaleString("es-AR") : "—"}
        helper={canceledSales ? formatDate(canceledSales.date) : undefined}
        icon={XCircle}
        tone="slate"
        sparklineId="kpi-spark-cancel-dia"
      />

      <KpiSparkCard
        label="Ventas Top productos"
        value={topList.length > 0 ? formatMoney(topAmount) : "—"}
        helper={topList.length > 0 ? `${topList.length} productos` : undefined}
        icon={BarChart3}
        tone="indigo"
        sparklineId="kpi-spark-top-productos"
        sparklineData={topList.map((item) => item.total_amount)}
      />
    </section>
  );
}
