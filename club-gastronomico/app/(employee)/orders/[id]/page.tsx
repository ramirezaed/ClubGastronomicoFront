"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useOrder } from "@/hook/useOrder";
import { OrderItem, OrderStatus } from "@/types/ordertypes";
import {
  ArrowLeft,
  Package,
  XCircle,
  User,
  MapPin,
  Phone,
  Send,
  DollarSign,
  ShoppingBag,
} from "lucide-react";
import { LoadingState } from "@/app/components/ui/loandigstate";
import { PageHeader, btnPrimary, btnSubtle, cardClass } from "@/app/components/admin/ui";

// Colores por estado (mismos que el board, con más variedad de clases)
const STATUS_STYLES: Record<
  OrderStatus,
  {
    badge: string;
    dot: string;
    label: string;
    cardBorder: string;
    accent: string;
    sectionBg: string;
    sectionBorder: string;
  }
> = {
  Pendiente: {
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-400",
    label: "Pendiente",
    cardBorder: "border-amber-200",
    accent: "border-t-amber-400",
    sectionBg: "bg-amber-50/60",
    sectionBorder: "border-amber-200",
  },
  "En Progreso": {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
    label: "En Progreso",
    cardBorder: "border-blue-200",
    accent: "border-t-blue-500",
    sectionBg: "bg-blue-50/60",
    sectionBorder: "border-blue-200",
  },
  Completo: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    label: "Completo",
    cardBorder: "border-emerald-200",
    accent: "border-t-emerald-500",
    sectionBg: "bg-emerald-50/60",
    sectionBorder: "border-emerald-200",
  },
};

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { order, loading, error, fetchById } = useOrder();

  useEffect(() => {
    if (id) fetchById(id);
  }, [id, fetchById]);

  const formatPrice = (value: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(value);

  const formatDateTime = (value: Date | string) =>
    new Date(value).toLocaleString("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (loading) {
    return (
      <LoadingState
        theme="admin"
        title="Cargando orden"
        description="Espere un momento por favor"
      />
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <XCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
          <h3 className="mb-2 text-lg font-semibold text-slate-900">Error al cargar la orden</h3>
          <p className="mb-6 text-sm text-slate-500">{error}</p>
          <button onClick={() => fetchById(id)} className={btnPrimary}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4">
        <div className={`${cardClass} w-full max-w-md p-8 text-center`}>
          <Package className="mx-auto mb-3 h-12 w-12 text-slate-300" />
          <p className="text-sm text-slate-500">Orden no encontrada</p>
          <Link
            href="/orders"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a órdenes
          </Link>
        </div>
      </div>
    );
  }

  const statusStyle = STATUS_STYLES[order.status as OrderStatus] ?? STATUS_STYLES.Pendiente;

  const subtotal = order.items.reduce((acc, item) => acc + item.quantity * item.unit_price, 0);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={ShoppingBag}
        title="Detalle de la orden"
        subtitle={`Orden N° ${order.order_number} · ${formatDateTime(order.created_at)}`}
        actions={
          <span
            className={`inline-flex items-center gap-2 self-start rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyle.badge}`}
          >
            <span className={`h-2 w-2 rounded-full ${statusStyle.dot}`} />
            {statusStyle.label}
          </span>
        }
      />

      {/* Card principal con borde superior de color según estado */}
      <div className={`${cardClass} overflow-hidden ${statusStyle.accent} border-t-4`}>
        <div className="p-5">
          {/* Cliente */}
          <div className={`mb-4 rounded-lg border ${statusStyle.cardBorder} bg-white p-4 shadow-sm`}>
            <div
              className={`-mx-1 -mt-1 mb-3 flex items-center gap-2 rounded-md border-b ${statusStyle.sectionBorder} ${statusStyle.sectionBg} px-3 py-1.5`}
            >
              <User className="h-4 w-4 text-slate-500" />
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-600">Cliente</p>
            </div>

            <p className="mb-3 text-base font-semibold text-slate-800">{order.customer?.name ?? "Sin nombre"}</p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <InfoBlock
                icon={<MapPin className="h-4 w-4" />}
                label="Dirección"
                value={order.customer?.address || "—"}
              />
              <InfoBlock icon={<Phone className="h-4 w-4" />} label="Teléfono" value={order.customer?.phone || "—"} />
              <InfoBlock
                icon={<Send className="h-4 w-4" />}
                label="Telegram"
                value={order.customer?.telegram_username ? `@${order.customer.telegram_username}` : "—"}
              />
            </div>
          </div>

          {/* Productos */}
          <div className={`mb-4 overflow-hidden rounded-lg border ${statusStyle.cardBorder} bg-white shadow-sm`}>
            <div
              className={`flex items-center gap-2 border-b ${statusStyle.sectionBorder} ${statusStyle.sectionBg} px-4 py-2`}
            >
              <ShoppingBag className="h-4 w-4 text-slate-500" />
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-600">Productos</p>
            </div>

            {/* Encabezado de columnas */}
            <div className="grid grid-cols-12 gap-3 border-b border-slate-100 bg-slate-50/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <span className="col-span-6">Producto</span>
              <span className="col-span-2 text-center">Cantidad</span>
              <span className="col-span-2 text-right">Precio</span>
              <span className="col-span-2 text-right">Subtotal</span>
            </div>

            <ul className="divide-y divide-slate-100">
              {order.items.map((item: OrderItem, i) => (
                <li
                  key={i}
                  className="grid grid-cols-12 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-slate-50/70"
                >
                  {/* Producto */}
                  <div className="col-span-6 min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">{item.items_name}</p>
                    <p className="text-xs text-slate-500">{item.category_name}</p>
                  </div>

                  {/* Cantidad */}
                  <div className="col-span-2 text-center">
                    <span className="text-sm font-semibold text-slate-700">{item.quantity}</span>
                  </div>

                  {/* Precio unitario */}
                  <div className="col-span-2 text-right">
                    <span className="text-sm text-slate-600">{formatPrice(item.unit_price)}</span>
                  </div>

                  {/* Subtotal */}
                  <div className="col-span-2 text-right">
                    <span className="text-sm font-semibold text-slate-800">
                      {formatPrice(item.quantity * item.unit_price)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Totales */}
          <div className={`rounded-lg border ${statusStyle.cardBorder} bg-white p-4 shadow-sm`}>
            <div className="flex justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3">
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-medium text-slate-700">Total</span>
              </div>
              <span className="text-xl font-bold text-emerald-600">{formatPrice(order.total_amount)}</span>
            </div>
          </div>

          {/* Acciones */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
            <Link href="/orders" className={btnSubtle}>
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0 text-slate-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{label}</p>
        <p className="truncate text-sm text-slate-700">{value}</p>
      </div>
    </div>
  );
}
