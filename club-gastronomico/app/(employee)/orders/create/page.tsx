"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShoppingCart, CheckCircle, Trash2, Plus, Minus, Search, RefreshCw } from "lucide-react";

import { useOrder } from "@/hook/useOrder";
import { getMenu } from "@/services/menu.service";
import { MenuItem } from "@/types/menu.types";
import { RegisterOrderItems } from "@/types/ordertypes";
import { PageHeader, btnPrimary, btnSubtle, cardClass, inputClass, labelClass } from "@/app/components/admin/ui";

type CartLine = { item: MenuItem; quantity: number };

export default function CreateOrderPage() {
  const router = useRouter();
  const { RegisterNewOrder, loading: orderLoading } = useOrder();

  const [productos, setProductos] = useState<MenuItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [search, setSearch] = useState("");

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createdOrderNumber, setCreatedOrderNumber] = useState<number | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);

  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const [error, setError] = useState<string | null>(null);

  // Traer los productos
  const loadProducts = async () => {
    setCargando(true);
    try {
      const res = await getMenu({ page: 1, limit: 100 });
      const itemsData = res?.items?.data || (res as any)?.data || [];
      setProductos(itemsData);
    } catch (err: any) {
      console.error("Error al cargar menú:", err);
      setError(err.message || "Error al traer productos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Filtro de búsqueda
  const filtered = useMemo(() => {
    return productos.filter((i) => {
      return (
        !search ||
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description?.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [productos, search]);

  const handleCustomerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  // Carrito con control de stock
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      if (found) {
        if (found.quantity >= item.stock) return prev; // No permitir más que el stock
        return prev.map((l) => (l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((l) => {
        if (l.item.id === id) {
          // Limitar entre 1 y el stock disponible
          const newQty = Math.max(1, Math.min(l.item.stock, l.quantity + delta));
          return { ...l, quantity: newQty };
        }
        return l;
      }),
    );
  };

  const removeLine = (id: string) => setCart((prev) => prev.filter((l) => l.item.id !== id));

  const total = useMemo(() => cart.reduce((acc, l) => acc + l.item.price * l.quantity, 0), [cart]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customer.name.trim()) return setError("El nombre es obligatorio");
    if (!customer.address.trim()) return setError("La dirección es obligatoria");
    if (!customer.phone.trim()) return setError("El teléfono es obligatorio");
    if (cart.length === 0) return setError("Agrega al menos un producto");

    setError(null);

    const itemsPayload: RegisterOrderItems[] = cart.map((l) => ({
      menuItems_id: l.item.id,
      quantity: l.quantity,
    }));

    const response = await RegisterNewOrder({
      customer: {
        name: customer.name.trim(),
        address: customer.address.trim(),
        phone: customer.phone.trim(),
      },
      items: itemsPayload,
    });

    if (!response) return;

    setCreatedOrderNumber(response.order_number);
    setShowSuccessModal(true);
  };

  const handleCreateAnother = () => {
    setShowSuccessModal(false);
    setCreatedOrderNumber(null);
    setCart([]);
  };

  return (
    <div className="mx-auto flex min-h-screen w-full hover:cursor-pointer max-w-6xl flex-col gap-6 p-5 lg:p-8">
      <PageHeader
        icon={ShoppingCart}
        title="Registrar pedido"
        subtitle="Selecciona productos y completa los datos del cliente"
        actions={
          <button type="button" onClick={() => router.back()} className={btnSubtle}>
            <ArrowLeft className="h-4 w-4 " />
            Volver
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Datos del cliente */}
          <div className={`${cardClass} p-6`}>
            <h2 className="mb-4 text-sm font-semibold text-slate-800">Datos del cliente</h2>
            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleCustomerChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Teléfono <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={customer.phone}
                  onChange={handleCustomerChange}
                  className={inputClass}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Dirección <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={customer.address}
                  onChange={handleCustomerChange}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Productos */}
          <div className={`${cardClass} space-y-4 p-6`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <h2 className="shrink-0 text-sm font-semibold text-slate-800">Menú</h2>
                <button
                  onClick={loadProducts}
                  title="Recargar"
                  className="text-slate-400 transition-colors hover:text-blue-600"
                >
                  <RefreshCw className={`h-4 w-4 ${cargando ? "animate-spin" : ""}`} />
                </button>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar producto..."
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {cargando && <div className="py-6 text-center text-sm text-slate-500">Cargando menú...</div>}

            {!cargando && filtered.length === 0 && (
              <div className="py-6 text-center text-sm text-slate-400">No hay productos disponibles.</div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {!cargando &&
                filtered.map((item) => {
                  const inCart = cart.find((l) => l.item.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:border-slate-300"
                    >
                      {item.image_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800">{item.name}</p>

                        <p className="truncate text-xs text-slate-500">
                          {item.category?.name} · ${item.price} · stock {item.stock}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg hover:cursor-pointer bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        disabled={!!inCart && inCart.quantity >= item.stock}
                      >
                        <Plus className="h-3 w-3" /> {inCart ? `${inCart.quantity}` : "Agregar"}
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Carrito */}
        <aside className={`${cardClass} h-fit p-6 lg:sticky lg:top-6`}>
          <div className="mb-4 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-blue-600" />
            <h2 className="text-sm font-semibold text-slate-800">Pedido</h2>
          </div>

          {cart.length === 0 ? (
            <p className="py-4 text-center text-sm text-slate-400">Sin productos aún</p>
          ) : (
            <ul className="mb-4 space-y-3">
              {cart.map((l) => (
                <li key={l.item.id} className="space-y-1.5 border-b border-slate-100 pb-3 last:border-0">
                  <div className="flex justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-800">{l.item.name}</span>
                    <button onClick={() => removeLine(l.item.id)} className="text-slate-400 hover:text-red-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1 rounded-lg border border-slate-300">
                      <button
                        onClick={() => changeQty(l.item.id, -1)}
                        disabled={l.quantity <= 1}
                        className="p-1.5 hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm">{l.quantity}</span>
                      {/* Botón de sumar bloqueado si llega al stock */}
                      <button
                        onClick={() => changeQty(l.item.id, +1)}
                        disabled={l.quantity >= l.item.stock}
                        className="p-1.5 hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold">
                      ${(l.item.price * l.quantity).toLocaleString("es-AR")}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mb-4 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-sm font-semibold text-slate-700">Total</span>
            <span className="text-lg font-bold text-slate-900">${total.toLocaleString("es-AR")}</span>
          </div>

          <button
            onClick={(e) => handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>)}
            disabled={orderLoading || cart.length === 0}
            className={`${btnPrimary} w-full`}
          >
            {orderLoading ? "Registrando..." : "Registrar pedido"}
          </button>
        </aside>
      </div>

      {/* Modal de éxito */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white p-6 text-center shadow-xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-900">¡Pedido registrado!</h3>
            <p className="mb-6 text-sm text-slate-500">
              {createdOrderNumber && (
                <>
                  Número de pedido: <span className="font-bold text-slate-700">#{createdOrderNumber}</span>
                </>
              )}
            </p>
            <div className="flex gap-3">
              <button onClick={() => router.push("/orders")} className={`${btnSubtle} flex-1`}>
                Ir a pedidos
              </button>
              <button onClick={handleCreateAnother} className={`${btnPrimary} flex-1`}>
                Crear otro
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
