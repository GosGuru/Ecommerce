"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

import { useShopStore } from "@/store/shop-store";

export function Header() {
  const cart = useShopStore((state) => state.cart);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const setSearchOpen = useShopStore((state) => state.setSearchOpen);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const reduceMotion = useReducedMotion();
  
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  // Dynamic header styles based on scroll
  const headerPadding = useTransform(scrollY, [0, 100], ["1.5rem", "0.75rem"]);
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.85)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 100],
    ["rgba(231, 229, 228, 0)", "rgba(231, 229, 228, 1)"]
  );
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        borderBottomColor: headerBorder,
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
      }}
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md transition-shadow duration-300"
      animate={{
        boxShadow: isScrolled ? "0 4px 6px -1px rgba(0, 0, 0, 0.05)" : "none",
      }}
    >
      <motion.div
        style={{ paddingTop: headerPadding, paddingBottom: headerPadding }}
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <motion.div style={{ scale: logoScale, originX: 0 }}>
          <Link href="/" className="flex items-center gap-2 font-playfair text-2xl font-semibold tracking-tight text-stone-900">
            <Icon icon="ph:flower-lotus-duotone" className="text-rose-400" width="28" height="28" />
            Lulu Clothes
          </Link>
        </motion.div>

        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-stone-700 transition-colors hover:text-stone-900">
            Inicio
          </Link>
          <Link href="/shop" className="text-sm font-medium text-stone-700 transition-colors hover:text-stone-900">
            Catálogo
          </Link>
          <Link href="/admin" className="text-sm font-medium text-stone-700 transition-colors hover:text-stone-900">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <motion.div whileTap={reduceMotion ? undefined : { scale: 0.95 }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200"
              aria-label="Buscar productos"
            >
              <Icon icon="mdi:magnify" width="18" height="18" />
              <span className="hidden sm:inline">Buscar</span>
            </button>
          </motion.div>

          <motion.div whileTap={reduceMotion ? undefined : { scale: 0.95 }}>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
              aria-label="Abrir carrito"
            >
              <Icon icon="bi:bag-heart" width="16" height="16" />
              <span className="hidden sm:inline">Carrito</span>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.header>
  );
}
