"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";

import { formatUyu } from "@/lib/currency";
import { useShopStore } from "@/store/shop-store";

export function CartDrawer() {
  const isCartOpen = useShopStore((state) => state.isCartOpen);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const cart = useShopStore((state) => state.cart);
  const products = useShopStore((state) => state.products);
  const updateCartQuantity = useShopStore((state) => state.updateCartQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);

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

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h2 className="font-playfair text-2xl font-medium text-stone-900">Tu Carrito</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-900"
              >
                <Icon icon="mdi:close" width="24" height="24" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {detailedCart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-full bg-stone-50 p-6 text-stone-300">
                    <Icon icon="bi:bag-x" width="48" height="48" />
                  </div>
                  <p className="text-lg font-medium text-stone-900">Tu carrito está vacío</p>
                  <p className="mt-2 text-sm text-stone-500">Agrega productos para comenzar tu compra.</p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-8 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-105"
                  >
                    Explorar catálogo
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {detailedCart.map((item) => (
                    <div key={item.productId} className="flex gap-4">
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100">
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
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex justify-between gap-2">
                            <h3 className="font-medium text-stone-900 line-clamp-2">{item.product?.name}</h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId)}
                              className="text-stone-400 hover:text-rose-500"
                            >
                              <Icon icon="mdi:trash-can-outline" width="18" height="18" />
                            </button>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-stone-700">
                            {formatUyu(item.product?.price ?? 0)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center rounded-full border border-stone-200 bg-stone-50 p-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-stone-600 hover:bg-stone-200"
                            >
                              <Icon icon="mdi:minus" width="14" height="14" />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-stone-600 hover:bg-stone-200"
                            >
                              <Icon icon="mdi:plus" width="14" height="14" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {detailedCart.length > 0 && (
              <div className="border-t border-stone-100 bg-stone-50 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-base font-medium text-stone-900">Total</span>
                  <span className="text-2xl font-semibold tracking-tight text-stone-900">
                    {formatUyu(total)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-4 text-base font-medium text-white shadow-lg shadow-stone-900/20 transition-transform hover:scale-[1.02] hover:bg-stone-800"
                >
                  Ir al Checkout
                  <Icon icon="mdi:arrow-right" width="20" height="20" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="mt-3 block text-center text-sm font-medium text-stone-500 hover:text-stone-900"
                >
                  Ver carrito completo
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}