"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";

import { useShopStore } from "@/store/shop-store";
import { formatUyu } from "@/lib/currency";

export function SearchModal() {
  const isSearchOpen = useShopStore((state) => state.isSearchOpen);
  const setSearchOpen = useShopStore((state) => state.setSearchOpen);
  const products = useShopStore((state) => state.products);
  
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Prevent body scroll when modal is open and focus input
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "unset";
      setTimeout(() => setQuery(""), 300); // Clear query after animation
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen]);

  const filteredProducts = query.trim() === "" 
    ? [] 
    : products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase())).slice(0, 5);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-4 top-20 z-50 mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl sm:top-32"
          >
            <div className="relative flex items-center border-b border-stone-100 px-4 py-4 sm:px-6">
              <Icon icon="mdi:magnify" width="24" height="24" className="text-stone-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar vestidos, conjuntos, abrigos..."
                className="w-full bg-transparent px-4 py-2 text-lg text-stone-900 placeholder-stone-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-900"
                >
                  <Icon icon="mdi:close-circle" width="20" height="20" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="ml-2 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-200 sm:ml-4"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
              {query.trim() === "" ? (
                <div className="py-8 text-center text-stone-500">
                  <Icon icon="mdi:shopping-search" width="48" height="48" className="mx-auto mb-4 opacity-20" />
                  <p>Escribe algo para empezar a buscar</p>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="py-8 text-center text-stone-500">
                  <p>No encontramos resultados para &quot;{query}&quot;</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-stone-400">Resultados</h3>
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/producto/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-stone-50"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-300">
                        <Icon icon="bi:image" width="20" height="20" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-stone-900 group-hover:text-rose-600 transition-colors">{product.name}</h4>
                        <p className="text-sm text-stone-500 line-clamp-1">{product.description}</p>
                      </div>
                      <div className="font-semibold text-stone-900">
                        {formatUyu(product.price)}
                      </div>
                    </Link>
                  ))}
                  
                  <Link
                    href="/shop"
                    onClick={() => setSearchOpen(false)}
                    className="mt-4 block w-full rounded-xl bg-stone-50 py-3 text-center text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
                  >
                    Ver todos los productos →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}