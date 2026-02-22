"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { sileo } from "sileo";

import { formatUyu } from "@/lib/currency";
import { buildWhatsAppCheckoutLink } from "@/lib/whatsapp";
import { useShopStore } from "@/store/shop-store";

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useShopStore((state) => state.cart);
  const products = useShopStore((state) => state.products);
  const clearCart = useShopStore((state) => state.clearCart);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "Durazno",
    paymentMethod: "Efectivo",
  });

  const detailedCart = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product);

  const total = detailedCart.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 pt-32 pb-20 text-center sm:px-6 lg:px-8">
        <div className="mb-6 rounded-full bg-stone-100 p-6 text-stone-400">
          <Icon icon="bi:bag-x" width="48" height="48" />
        </div>
        <h1 className="text-3xl font-semibold text-stone-900">Tu carrito está vacío</h1>
        <p className="mt-4 text-stone-600">No puedes proceder al pago sin productos.</p>
        <Link
          href="/shop"
          className="mt-8 rounded-full bg-stone-900 px-8 py-4 text-sm font-medium text-white transition-transform hover:scale-105"
        >
          Volver al catálogo
        </Link>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.address) {
      sileo.error({ title: "Faltan datos", description: "Por favor completa tu nombre y dirección." });
      return;
    }

    const checkoutUrl = buildWhatsAppCheckoutLink(cart, products, formData);
    
    // Open WhatsApp
    window.open(checkoutUrl, "_blank");
    
    // Clear cart and redirect home after a short delay
    setTimeout(() => {
      clearCart();
      sileo.success({ 
        title: "¡Pedido generado!", 
        description: "Te redirigimos a WhatsApp para confirmar la compra." 
      });
      router.push("/");
    }, 1000);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pt-32 pb-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900">
          <Icon icon="mdi:arrow-left" width="16" height="16" />
          Volver al carrito
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        {/* Form Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">Finalizar compra</h1>
            <p className="mt-2 text-base text-stone-600">
              Completá tus datos para generar el pedido por WhatsApp.
            </p>
          </div>

          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-stone-900">Datos de envío</h2>
              
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 outline-none transition-colors focus:border-stone-900 focus:bg-white focus:ring-1 focus:ring-stone-900"
                  placeholder="Ej: María Pérez"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-stone-700">
                    Dirección de entrega
                  </label>
                  <input
                    type="text"
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 outline-none transition-colors focus:border-stone-900 focus:bg-white focus:ring-1 focus:ring-stone-900"
                    placeholder="Calle y número"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-stone-700">
                    Ciudad / Departamento
                  </label>
                  <select
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full appearance-none rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 outline-none transition-colors focus:border-stone-900 focus:bg-white focus:ring-1 focus:ring-stone-900"
                  >
                    <option value="Durazno">Durazno</option>
                    <option value="Montevideo">Montevideo</option>
                    <option value="Interior (Agencia)">Interior (Envío por Agencia)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-stone-100">
              <h2 className="text-xl font-medium text-stone-900">Método de pago</h2>
              
              <div className="grid gap-3 sm:grid-cols-2">
                {["Efectivo", "Transferencia", "MercadoPago"].map((method) => (
                  <label
                    key={method}
                    className={`relative flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                      formData.paymentMethod === method
                        ? "border-stone-900 bg-stone-50"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={formData.paymentMethod === method}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="h-4 w-4 border-stone-300 text-stone-900 focus:ring-stone-900"
                    />
                    <span className="text-sm font-medium text-stone-900">{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        </motion.section>

        {/* Order Summary Sidebar */}
        <motion.aside 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:sticky lg:top-24 lg:h-fit"
        >
          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-stone-900">Resumen del pedido</h2>
            
            <div className="mt-6 space-y-4 border-b border-stone-200 pb-6">
              {detailedCart.map((item) => (
                <div key={item.productId} className="flex justify-between gap-4 text-sm">
                  <div className="flex gap-2 text-stone-600">
                    <span className="font-medium text-stone-900">{item.quantity}x</span>
                    <span className="line-clamp-1">{item.product?.name}</span>
                  </div>
                  <span className="shrink-0 font-medium text-stone-900">
                    {formatUyu((item.product?.price ?? 0) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-b border-stone-200 pb-6 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{formatUyu(total)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Envío</span>
                <span className="text-stone-500">A coordinar</span>
              </div>
            </div>

            <div className="mt-6 flex items-end justify-between">
              <span className="text-base font-medium text-stone-900">Total</span>
              <span className="text-3xl font-semibold tracking-tight text-stone-900">{formatUyu(total)}</span>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-base font-medium text-white shadow-lg shadow-emerald-600/20 transition-transform hover:scale-[1.02] hover:bg-emerald-500"
            >
              <Icon icon="mdi:whatsapp" width="24" height="24" />
              Enviar pedido por WhatsApp
            </button>
            
            <p className="mt-4 text-center text-xs text-stone-500">
              Serás redirigido a WhatsApp para confirmar tu compra directamente con nosotros.
            </p>
          </div>
        </motion.aside>
      </div>
    </main>
  );
}
