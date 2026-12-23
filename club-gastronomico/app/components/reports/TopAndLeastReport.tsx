"use client";

import { useState } from "react";
import { Loader2, TrendingUp, TrendingDown, Trophy, Crown, Medal, XCircle, Package, ArrowUpDown } from "lucide-react";
import { getTopAndLeastResponse } from "@/types/reports.types";
import {
  EmptyReportState,
  ReportDateField,
  reportButtonClass,
  reportCardClass,
  reportFieldLabelClass,
} from "@/app/components/reports/reportUi";

interface TopAndLeastProps {
  data: getTopAndLeastResponse | null;
  loading?: boolean;
  onSearch?: (fromDate: string, toDate: string) => void | Promise<void>;
  today?: string;
}

export function TopAndLeastReport({ data, loading, onSearch, today }: TopAndLeastProps) {
  const [dateFrom, setDateFrom] = useState(today || "");
  const [dateTo, setDateTo] = useState(today || "");
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSearch || !dateFrom || !dateTo || searching) return;
    setSearching(true);
    try {
      await onSearch(dateFrom, dateTo);
    } finally {
      setSearching(false);
    }
  };

  // Íconos para los primeros puestos
  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown className="h-4 w-4 text-amber-500" />;
      case 1:
        return <Medal className="h-4 w-4 text-slate-400" />;
      case 2:
        return <Medal className="h-4 w-4 text-amber-600" />;
      default:
        return (
          <span className="flex h-4 w-4 items-center justify-center text-xs font-bold text-slate-400">
            {index + 1}
          </span>
        );
    }
  };

  // Formatear número con separadores de miles
  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("es-AR").format(value);
  };

  if (loading) {
    return (
      <section className={`${reportCardClass} p-5 sm:p-6`}>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 rounded-lg bg-slate-100" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="h-64 rounded-lg bg-slate-100" />
            <div className="h-64 rounded-lg bg-slate-100" />
          </div>
        </div>
      </section>
    );
  }

  const topSellers = data?.top_sellers || [];
  const leastSellers = data?.least_sellers || [];
  const maxTopQuantity = topSellers.reduce((max, item) => Math.max(max, item.total_quantity), 0);
  const maxLeastQuantity = leastSellers.reduce((max, item) => Math.max(max, item.total_quantity), 0);

  return (
    <section className={`${reportCardClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
              <ArrowUpDown className="h-5 w-5 text-indigo-600" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900">Más y menos vendidos</h2>
              <p className="mt-0.5 text-sm text-slate-500">Ranking de productos por unidades vendidas</p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {topSellers.length + leastSellers.length} productos
          </span>
        </div>

        {onSearch && (
          <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <ReportDateField
              label="Desde"
              value={dateFrom}
              max={today}
              onChange={setDateFrom}
              className="w-full sm:flex-1"
            />
            <ReportDateField
              label="Hasta"
              value={dateTo}
              max={today}
              onChange={setDateTo}
              className="w-full sm:flex-1"
            />
            <button
              type="submit"
              disabled={searching}
              className={`${reportButtonClass} w-full whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto`}
            >
              {searching && <Loader2 className="h-4 w-4 animate-spin" />}
              {searching ? "Buscando..." : "Buscar"}
            </button>
          </form>
        )}
      </div>

      {topSellers.length > 0 || leastSellers.length > 0 ? (
        <>
          {/* Resumen compacto */}
          <div className="grid grid-cols-1 divide-y divide-slate-100 border-b border-slate-100 bg-slate-50/40 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-100 bg-white">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Top producto</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                  {topSellers[0]?.item_name || "N/A"}
                </p>
                <p className="text-xs text-slate-500">{topSellers[0]?.total_quantity || 0} unidades vendidas</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                <TrendingDown className="h-4 w-4 text-slate-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Último producto</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                  {leastSellers[0]?.item_name || "N/A"}
                </p>
                <p className="text-xs text-slate-500">{leastSellers[0]?.total_quantity || 0} unidades vendidas</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-white">
                <Package className="h-4 w-4 text-indigo-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Total productos</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-800 tabular-nums">
                  {topSellers.length + leastSellers.length}
                </p>
                <p className="text-xs text-slate-500">Entre más y menos vendidos</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-4 sm:px-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-100 bg-white">
                <Trophy className="h-4 w-4 text-emerald-600" />
              </span>
              <div className="min-w-0">
                <p className={reportFieldLabelClass}>Categoría top</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                  {topSellers[0]?.category_name || "N/A"}
                </p>
                <p className="text-xs text-slate-500">Más vendida</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-100 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Top sellers */}
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4 sm:px-6">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                <h3 className="text-sm font-semibold text-slate-800">Productos más vendidos</h3>
                <span className="ml-auto rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  {topSellers.length} productos
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {topSellers.length > 0 ? (
                  topSellers.map((item, index) => (
                    <div
                      key={item.menuItems_id}
                      className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50 sm:px-6"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50">
                        {getRankIcon(index)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-800">{item.item_name}</p>
                        <span className="mt-1 inline-flex rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {item.category_name}
                        </span>
                      </div>
                      <div className="relative w-24 shrink-0 rounded-md px-2 py-1 text-right">
                        <div
                          className="pointer-events-none absolute inset-y-0 right-0 rounded-md bg-emerald-50"
                          style={{
                            width: `${
                              maxTopQuantity > 0
                                ? Math.max(12, (item.total_quantity / maxTopQuantity) * 100)
                                : 0
                            }%`,
                          }}
                        />
                        <p className="relative text-sm font-semibold text-emerald-700 tabular-nums">
                          {formatNumber(item.total_quantity)}
                        </p>
                        <p className="relative text-[11px] text-slate-400">unidades</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-8 text-center text-sm text-slate-400">
                    No hay productos más vendidos
                  </div>
                )}
              </div>
            </div>

            {/* Least sellers */}
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4 sm:px-6">
                <TrendingDown className="h-4 w-4 text-slate-500" />
                <h3 className="text-sm font-semibold text-slate-800">Productos menos vendidos</h3>
                <span className="ml-auto rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {leastSellers.length} productos
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {leastSellers.length > 0 ? (
                  leastSellers.map((item) => (
                    <div
                      key={item.menuItems_id}
                      className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50 sm:px-6"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50">
                        <XCircle className="h-4 w-4 text-slate-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-800">{item.item_name}</p>
                        <span className="mt-1 inline-flex rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {item.category_name}
                        </span>
                      </div>
                      <div className="relative w-24 shrink-0 rounded-md px-2 py-1 text-right">
                        <div
                          className="pointer-events-none absolute inset-y-0 right-0 rounded-md bg-slate-100"
                          style={{
                            width: `${
                              maxLeastQuantity > 0
                                ? Math.max(12, (item.total_quantity / maxLeastQuantity) * 100)
                                : 0
                            }%`,
                          }}
                        />
                        <p className="relative text-sm font-semibold text-slate-700 tabular-nums">
                          {formatNumber(item.total_quantity)}
                        </p>
                        <p className="relative text-[11px] text-slate-400">unidades</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-5 py-8 text-center text-sm text-slate-400">
                    No hay productos menos vendidos
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="p-5 sm:p-6">
          <EmptyReportState
            icon={Package}
            title="No hay datos de productos para mostrar"
            description="Seleccioná un rango de fechas para ver los productos más y menos vendidos."
          />
        </div>
      )}
    </section>
  );
}
