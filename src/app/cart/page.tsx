"use client";

import Link from "next/link";
import { sileo } from "sileo";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import { formatUyu } from "@/lib/currency";
import { useShopStore } from "@/store/shop-store";

export default function CartPage() {
  const cart = useShopStore((state) => state.cart);
  const products = useShopStore((state) => state.products);
  const updateCartQuantity = useShopStore((state) => state.updateCartQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const clearCart = useShopStore((state) => state.clearCart);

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

  return (
    <main className="mx-auto max-w-5xl px-4 pt-32 pb-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">Tu carrito</h1>
        <p className="mt-2 text-base text-stone-600">
          Revisá tus productos antes de completar los datos de envío.
        </p>
      </header>

      {detailedCart.length === 0 ? (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-200 bg-stone-50 py-20 text-center"
        >
          <div className="mb-4 rounded-full bg-stone-200 p-4 text-stone-400">
            <Icon icon="bi:bag-x" width="32" height="32" />
          </div>
          <h2 className="text-xl font-medium text-stone-900">Tu carrito está vacío</h2>
          <p className="mt-2 text-stone-500">Aún no has agregado ningún producto.</p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-105 hover:bg-stone-800"
          >
            Explorar catálogo
          </Link>
        </motion.section>
      ) : (
        <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <article className="space-y-4">
            {detailedCart.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={item.productId}
                className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                    {item.product?.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-stone-300">
                        <Icon icon="bi:image" width="24" height="24" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-stone-900">{item.product?.name}</h2>
                    <p className="text-base font-semibold text-stone-700">{formatUyu(item.product?.price ?? 0)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end sm:gap-6">
                  <div className="flex items-center rounded-full border border-stone-200 bg-stone-50 p-1">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-stone-200 hover:text-stone-900"
                      aria-label="Disminuir cantidad"
                    >
                      <Icon icon="mdi:minus" width="16" height="16" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-stone-900">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-stone-600 transition-colors hover:bg-stone-200 hover:text-stone-900"
                      aria-label="Aumentar cantidad"
                    >
                      <Icon icon="mdi:plus" width="16" height="16" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-rose-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Eliminar producto"
                  >
                    <Icon icon="mdi:trash-can-outline" width="20" height="20" />
                  </button>
                </div>
              </motion.div>
            ))}
          </article>

          <motion.aside 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-24 h-fit rounded-3xl border border-stone-200 bg-stone-50 p-6"
          >
            <h2 className="text-xl font-semibold text-stone-900">Resumen de compra</h2>
            
            <div className="mt-6 space-y-4 border-b border-stone-200 pb-6">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                <span>{formatUyu(total)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Envío</span>
                <span className="text-sm text-stone-500">A calcular</span>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-end">
              <span className="text-base font-medium text-stone-900">Total</span>
              <span className="text-3xl font-semibold tracking-tight text-stone-900">{formatUyu(total)}</span>
            </div>

            <Link
              href="/checkout"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-4 text-base font-medium text-white shadow-lg shadow-stone-900/20 transition-transform hover:scale-[1.02] hover:bg-stone-800"
            >
              Continuar compra
              <Icon icon="mdi:arrow-right" width="20" height="20" />
            </Link>

            <button
              type="button"
              onClick={() => {
                if (window.confirm("¿Estás seguro de vaciar el carrito?")) {
                  clearCart();
                  sileo.success({ title: "Carrito vaciado" });
                }
              }}
              className="mt-4 w-full text-center text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
            >
              Vaciar carrito
            </button>
          </motion.aside>
        </section>
      )}
    </main>
  );
}
