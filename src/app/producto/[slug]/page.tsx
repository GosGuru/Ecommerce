"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { use, useRef, useState, useEffect } from "react";
import { sileo } from "sileo";

import { ProductGallery } from "@/components/shop/product-gallery";
import { formatUyu } from "@/lib/currency";
import { useShopStore } from "@/store/shop-store";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const reduceMotion = useReducedMotion();
  const { slug } = use(params);
  const products = useShopStore((state) => state.products);
  const categories = useShopStore((state) => state.categories);
  const addToCart = useShopStore((state) => state.addToCart);

  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const categoryName = categories.find((item) => item.id === product.categoryId)?.name;

  // Floating button logic for mobile
  const mainButtonRef = useRef<HTMLButtonElement>(null);
  const [showFloatingButton, setShowFloatingButton] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show floating button when main button is out of view (scrolled past)
        setShowFloatingButton(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    if (mainButtonRef.current) {
      observer.observe(mainButtonRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = () => {
    addToCart(product.id);
    sileo.success({
      title: "Agregado al carrito",
      description: `${product.name} fue agregado correctamente.`,
      icon: (
        <img
          src={product.image}
          alt={product.name}
          className="h-10 w-10 rounded-full object-cover border border-stone-200"
        />
      ),
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pt-32 pb-6 sm:px-6 lg:px-8 lg:pb-10">
      <div className="mb-6 hidden lg:block">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900">
          <Icon icon="mdi:arrow-left" width="16" height="16" />
          Volver al catálogo
        </Link>
      </div>

      <motion.section
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
        className="grid gap-8 lg:grid-cols-2 lg:gap-16"
      >
        {/* Gallery Section */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <ProductGallery product={product} />
        </div>

        {/* Product Info Section */}
        <article className="flex flex-col justify-center space-y-8 lg:py-10">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500 font-medium">{categoryName ?? "Colección"}</p>
            <h1 className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">{product.name}</h1>
            <p className="text-3xl font-medium text-stone-900">{formatUyu(product.price)}</p>
          </div>

          <div className="prose prose-stone prose-sm sm:prose-base">
            <p className="leading-relaxed text-stone-600">{product.description}</p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-700">
            <Icon icon="mdi:package-variant-closed" width="20" height="20" className="text-stone-400" />
            <span>
              Stock disponible: <strong className="font-semibold text-stone-900">{product.stock}</strong> unidades
            </span>
          </div>

          <div className="space-y-4 pt-4">
            <motion.button
              ref={mainButtonRef}
              type="button"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-8 py-4 text-base font-medium text-white shadow-lg shadow-stone-900/20 transition-colors hover:bg-stone-800"
            >
              <Icon icon="mdi:cart-plus" width="20" height="20" />
              Añadir al carrito
            </motion.button>

            <Link 
              href="/cart" 
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-stone-200 bg-white px-8 py-4 text-base font-medium text-stone-900 transition-colors hover:border-stone-300 hover:bg-stone-50"
            >
              Ir al carrito
            </Link>
          </div>
        </article>
      </motion.section>

      {/* Mobile Floating Action Button */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ 
          y: showFloatingButton ? 0 : 100, 
          opacity: showFloatingButton ? 1 : 0 
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 left-4 right-4 z-50 lg:hidden"
      >
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900/95 px-6 py-4 text-base font-medium text-white shadow-2xl backdrop-blur-md active:scale-95"
        >
          <Icon icon="mdi:cart-plus" width="20" height="20" />
          Añadir al carrito - {formatUyu(product.price)}
        </button>
      </motion.div>
    </main>
  );
}
