"use client";

import { useState } from "react";
import { Calendar, Loader2, Search, TrendingUp, XCircle } from "lucide-react";
import { canceledSalesResponse, DailySalesResponse } from "@/types/reports.types";
import {
  EmptyReportState,
  ReportDateField,
  reportButtonClass,
  reportCardClass,
  reportFieldLabelClass,
} from "@/app/components/reports/reportUi";

interface SalesReportProps {
  dailySales: DailySalesResponse | null;
  canceledSales: canceledSalesResponse | null;
  onSearch: (date: string) => Promise<void>;
  today: string;
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function SalesReport({ dailySales, canceledSales, onSearch, today }: SalesReportProps) {
  const [selectedDate, setSelectedDate] = useState(today);
  const [searching, setSearching] = useState(false);

  const handleSearch = async () => {
    if (searching) return;
    setSearching(true);
    try {
      await onSearch(selectedDate);
    } finally {
      setSearching(false);
    }
  };

  return (
    <section className={`${reportCardClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
            <TrendingUp className="h-5 w-5 text-indigo-600" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900">Ventas y cancelaciones</h2>
            <p className="mt-0.5 text-sm text-slate-500">Resumen del día seleccionado</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <ReportDateField
            label="Fecha"
            value={selectedDate}
            max={today}
            onChange={setSelectedDate}
            className="w-full sm:flex-1"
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

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {/* Ventas diarias */}
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-100 bg-white">
                <TrendingUp className="h-3.5 w-3.5 text-indigo-600" />
              </span>
              <h3 className="text-sm font-semibold text-slate-800">Ventas diarias</h3>
            </div>
            {dailySales && (
              <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                {formatDate(dailySales.date)}
              </span>
            )}
          </div>

          {dailySales ? (
            <div className="mt-4">
              <p className={reportFieldLabelClass}>Total vendido</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                ${dailySales.total_amount.toLocaleString("es-AR")}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-sm">
                <span className="text-slate-500">Total pedidos</span>
                <span className="font-semibold text-slate-800 tabular-nums">{dailySales.total_orders}</span>
              </div>
            </div>
          ) : (
            <EmptyReportState icon={Calendar} title="No hay datos para esta fecha" compact />
          )}
        </div>

        {/* Cancelaciones */}
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white">
                <XCircle className="h-3.5 w-3.5 text-slate-600" />
              </span>
              <h3 className="text-sm font-semibold text-slate-800">Cancelaciones</h3>
            </div>
            {canceledSales && (
              <span className="shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                {formatDate(canceledSales.date)}
              </span>
            )}
          </div>

          {canceledSales ? (
            <div className="mt-4">
              <p className={reportFieldLabelClass}>Total canceladas</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {canceledSales.total_orders}
              </p>
              <p className="mt-1 text-xs text-slate-500">Pedidos cancelados en la fecha seleccionada</p>
            </div>
          ) : (
            <EmptyReportState icon={XCircle} title="No hay datos para esta fecha" compact />
          )}
        </div>
      </div>
    </section>
  );
}
