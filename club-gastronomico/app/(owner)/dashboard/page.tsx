"use client";

import { useEffect, useMemo } from "react";
import { useReports } from "@/hook/useReports";
import { useCompany } from "@/hook/useCompany";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { ErrorState } from "@/app/components/ui/errorState";
import { BarChart3 } from "lucide-react";
import { ExecutiveKpis } from "@/app/components/reports/ExecutiveKpis";
import { SalesReport } from "@/app/components/reports/SalesReport";
import { TopItemsReport } from "@/app/components/reports/TopItemsReport";
import { TopAndLeastReport } from "@/app/components/reports/TopAndLeastReport";
import { TopHoursReport } from "@/app/components/reports/TopHoursReport";
import { CancellationsAnalysisReport } from "@/app/components/reports/CancelledAnalisys";
import { EvolutionsMonths } from "@/app/components/reports/EvolutionsMonths";
import { LoadingState } from "@/app/components/ui/loandigstate";

type TabId = "ventas" | "top" | "topandleast" | "horas" | "cancelaciones" | "evolucion";

const FREE_TABS: TabId[] = ["ventas", "top"];
const PREMIUM_TABS: TabId[] = ["ventas", "top", "topandleast", "horas", "cancelaciones", "evolucion"];

export default function Reports() {
  const {
    dailySales,
    canceledSales,
    topItems,
    topAndLeast,
    topHours,
    analysisCancelled,
    evolutions,
    loading,
    error,
    fetchCanceledSales,
    fetchDailySales,
    fetchTopItems,
    fetchTopAndLeast,
    fetchTopHours,
    fetchCancellationsAnalysis,
    fetchEvolutions,
  } = useReports();

  const { company, loading: loadingPlan, error: errorPlan, fetchMeCompany } = useCompany();
  const { loading: companyLoading, hasCompany } = useOwnerCompany();

  const today = new Date().toISOString().split("T")[0];

  // 1) Traer la company del usuario autenticado (para leer el plan)
  useEffect(() => {
    if (companyLoading || !hasCompany) return;

    fetchMeCompany();
  }, [fetchMeCompany, companyLoading, hasCompany]);

  const planName = company?.subscription_plan?.name ?? null;

  const allowedTabs = useMemo<TabId[]>(() => {
    if (!planName) return [];
    const p = planName.toLowerCase();
    if (p === "premium") return PREMIUM_TABS;
    if (p === "free") return FREE_TABS;
    return FREE_TABS; // fallback seguro
  }, [planName]);

  const isPremium = allowedTabs.includes("evolucion");

  // 2) Fetches según el plan
  useEffect(() => {
    if (loadingPlan || !planName) return;

    // Siempre (Free y Premium)
    fetchDailySales(today);
    fetchCanceledSales(today);
    fetchTopItems();

    // Solo Premium
    if (allowedTabs.includes("topandleast")) fetchTopAndLeast();
    if (allowedTabs.includes("horas")) fetchTopHours(today, today);
    if (allowedTabs.includes("cancelaciones")) fetchCancellationsAnalysis(today, today);
    if (allowedTabs.includes("evolucion")) fetchEvolutions();
  }, [
    planName,
    loadingPlan,
    allowedTabs,
    today,
    fetchDailySales,
    fetchCanceledSales,
    fetchTopItems,
    fetchTopAndLeast,
    fetchTopHours,
    fetchCancellationsAnalysis,
    fetchEvolutions,
  ]);

  const handleSalesSearch = async (date: string) => {
    await fetchDailySales(date);
    await fetchCanceledSales(date);
  };

  const handleTopItemsSearch = async (fromDate: string, toDate: string) => {
    await fetchTopItems(fromDate, toDate);
  };

  const handleTopHoursSearch = async (dateFrom: string, dateTo: string) => {
    await fetchTopHours(dateFrom, dateTo);
  };

  const handleCancellationsAnalysisSearch = async (dateFrom: string, dateTo: string) => {
    await fetchCancellationsAnalysis(dateFrom, dateTo);
  };

  if (companyLoading) {
    return (
      <LoadingState
        theme="admin"
        title="Verificando empresa"
        description="Espere un momento por favor"
      />
    );
  }

  if (!hasCompany) {
    return (
      <CompanyRequiredState
        subtitle="Necesitás una empresa registrada para ver los informes"
        description="Para ver los informes de ventas primero tenés que registrar los datos de tu empresa."
      />
    );
  }

  if (loadingPlan) {
    return <LoadingState theme="admin" />;
  }

  if (errorPlan) {
    return (
      <ErrorState
        theme="admin"
        title={errorPlan}
        subtitle="No se pudo obtener el plan de la empresa"
        onRetry={() => fetchMeCompany()}
      />
    );
  }

  if (error) {
    return (
      <ErrorState
        theme="admin"
        title={error}
        subtitle="Por favor intentelo más tarde"
        onRetry={() => {
          fetchDailySales(today);
          fetchCanceledSales(today);
          fetchTopItems();

          if (allowedTabs.includes("topandleast")) fetchTopAndLeast();
          if (allowedTabs.includes("horas")) fetchTopHours(today, today);
          if (allowedTabs.includes("cancelaciones")) fetchCancellationsAnalysis(today, today);
          if (allowedTabs.includes("evolucion")) fetchEvolutions();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC]">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
              <BarChart3 className="h-5 w-5 text-indigo-600" />
            </span>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                Tablero ejecutivo
              </h1>
              <p className="mt-0.5 text-sm text-slate-500">
                Ventas, productos y operación de tu negocio en una sola vista.
              </p>
            </div>
          </div>

          {planName && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Plan {planName}
            </span>
          )}
        </header>

        <ExecutiveKpis
          isPremium={isPremium}
          dailySales={dailySales}
          canceledSales={canceledSales}
          topItems={topItems}
          evolutions={evolutions}
          analysisCancelled={analysisCancelled}
          topHours={topHours}
        />

        <div className="grid grid-cols-12 gap-5">
          {allowedTabs.includes("evolucion") && (
            <div className="col-span-12 xl:col-span-8">
              <EvolutionsMonths evolutions={evolutions} loading={loading} />
            </div>
          )}

          {allowedTabs.includes("top") && (
            <div className={`col-span-12 ${isPremium ? "xl:col-span-4" : ""}`}>
              <TopItemsReport
                topItems={topItems}
                onSearch={handleTopItemsSearch}
                today={today}
                compact={isPremium}
              />
            </div>
          )}

          {allowedTabs.includes("cancelaciones") && (
            <div className="col-span-12">
              <CancellationsAnalysisReport
                analysis={analysisCancelled}
                onSearch={handleCancellationsAnalysisSearch}
                today={today}
              />
            </div>
          )}

          {allowedTabs.includes("ventas") && (
            <div className={`col-span-12 ${isPremium ? "xl:col-span-4" : ""}`}>
              <SalesReport
                dailySales={dailySales}
                canceledSales={canceledSales}
                onSearch={handleSalesSearch}
                today={today}
              />
            </div>
          )}

          {allowedTabs.includes("horas") && (
            <div className={`col-span-12 ${isPremium ? "xl:col-span-8" : ""}`}>
              <TopHoursReport topHours={topHours} onSearch={handleTopHoursSearch} today={today} />
            </div>
          )}

          {allowedTabs.includes("topandleast") && (
            <div className="col-span-12">
              <TopAndLeastReport data={topAndLeast} loading={loading} today={today} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
