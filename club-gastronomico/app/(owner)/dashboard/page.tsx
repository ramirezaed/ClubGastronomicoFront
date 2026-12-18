"use client";

import { useEffect, useMemo, useState } from "react";
import { useReports } from "@/hook/useReports";
import { useCompany } from "@/hook/useCompany";
import { useOwnerCompany } from "@/hook/useOwnerCompany";
import { CompanyRequiredState } from "@/app/components/owner/CompanyRequiredState";
import { ErrorState } from "@/app/components/ui/errorState";
import { TrendingUp, Trophy, Clock, XCircle, BarChart3, ArrowUpDown } from "lucide-react";
import { ReportsTabs } from "@/app/components/reports/ReportsTabs";
import { SalesReport } from "@/app/components/reports/SalesReport";
import { TopItemsReport } from "@/app/components/reports/TopItemsReport";
import { TopAndLeastReport } from "@/app/components/reports/TopAndLeastReport";
import { TopHoursReport } from "@/app/components/reports/TopHoursReport";
import { CancellationsAnalysisReport } from "@/app/components/reports/CancelledAnalisys";
import { EvolutionsMonths } from "@/app/components/reports/EvolutionsMonths";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { PageHeader, cardClass } from "@/app/components/admin/ui";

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
  const [activeTab, setActiveTab] = useState<TabId>("ventas");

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

  const allTabs = [
    {
      id: "ventas" as const,
      label: "Ventas y Cancelaciones",
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      id: "top" as const,
      label: "Top 5 Productos",
      icon: <Trophy className="w-4 h-4" />,
    },
    {
      id: "topandleast" as const,
      label: "Más y Menos Vendidos",
      icon: <ArrowUpDown className="w-4 h-4" />,
    },
    {
      id: "horas" as const,
      label: "Horas pico",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      id: "cancelaciones" as const,
      label: "Análisis de Cancelaciones",
      icon: <XCircle className="w-4 h-4" />,
    },
    {
      id: "evolucion" as const,
      label: "Evolución de Ventas",
      icon: <BarChart3 className="w-4 h-4" />,
    },
  ];

  const tabs = useMemo(
    () => allTabs.filter((t) => allowedTabs.includes(t.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allowedTabs],
  );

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

  // 3) Si el tab activo no está permitido (ej. plan cambió), vuelve a "ventas"
  useEffect(() => {
    if (allowedTabs.length && !allowedTabs.includes(activeTab)) {
      setActiveTab("ventas");
    }
  }, [allowedTabs, activeTab]);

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
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader icon={BarChart3} title="Informes" subtitle="Analiza las ventas, productos y horarios de tu negocio" />

      <div className="flex flex-col gap-6">
        <ReportsTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(tabId) => setActiveTab(tabId as TabId)}
          className="w-full"
        >
          <div className={`${cardClass} w-full p- sm:p-6`}>
            {activeTab === "ventas" && (
              <SalesReport
                dailySales={dailySales}
                canceledSales={canceledSales}
                onSearch={handleSalesSearch}
                today={today}
              />
            )}

            {activeTab === "top" && (
              <TopItemsReport topItems={topItems} onSearch={handleTopItemsSearch} today={today} />
            )}

            {activeTab === "topandleast" && <TopAndLeastReport data={topAndLeast} loading={loading} />}

            {activeTab === "horas" && (
              <TopHoursReport topHours={topHours} onSearch={handleTopHoursSearch} today={today} />
            )}

            {activeTab === "cancelaciones" && (
              <CancellationsAnalysisReport
                analysis={analysisCancelled}
                onSearch={handleCancellationsAnalysisSearch}
                today={today}
              />
            )}

            {activeTab === "evolucion" && <EvolutionsMonths evolutions={evolutions} loading={loading} />}
          </div>
        </ReportsTabs>
      </div>
    </div>
  );
}
