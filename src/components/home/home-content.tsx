"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { ProductCard } from "@/components/shop/product-card";
import { useShopStore } from "@/store/shop-store";

// Temporary stock images for categories to give a feminine fashion vibe
const CATEGORY_IMAGES = [
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d", // Vestidos/Elegante
  "https://images.unsplash.com/photo-1483985988355-763728e1935b", // Conjuntos/Casual
  "https://images.unsplash.com/photo-1551163943-3f6a855d1153", // Abrigos/Invierno
  "https://images.unsplash.com/photo-1509631179647-0177331693ae", // Accesorios/Detalles
];

export function HomeContent() {
  const products = useShopStore((state) => state.products);
  const categories = useShopStore((state) => state.categories);

  const featured = products.filter((item) => item.featured).slice(0, 3);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrollY } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(heroScrollY, [0, 1], [1, 0.85]);
  const heroOpacity = useTransform(heroScrollY, [0, 1], [1, 0]);
  const heroY = useTransform(heroScrollY, [0, 1], ["0%", "20%"]);

  const horizontalScrollRef = useRef<HTMLElement>(null);
  const { scrollYProgress: horizontalScrollY } = useScroll({
    target: horizontalScrollRef,
    offset: ["start start", "end end"],
  });

  const xTransform = useTransform(horizontalScrollY, [0, 1], ["0%", "-66%"]);

  return (
    <main className="bg-stone-50">
      {/* Hero Section - Sticky & Scaling */}
      <section ref={heroRef} className="relative h-[150vh] lg:h-[120vh]">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="sticky top-0 flex h-screen flex-col items-center justify-start pt-28 pb-6 lg:justify-center lg:pt-0 lg:pb-0 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#fdfbf9_100%)] px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-6xl gap-6 lg:gap-10 lg:grid-cols-2 lg:items-center h-full lg:h-auto overflow-y-auto lg:overflow-visible no-scrollbar">
            <div className="space-y-4 lg:space-y-6 shrink-0">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-sm uppercase tracking-[0.2em] text-rose-400 font-medium"
              >
                Lulu Clothes · Durazno
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                className="font-playfair text-4xl leading-[1.1] font-medium tracking-tight text-stone-900 sm:text-5xl lg:text-7xl"
              >
                Moda femenina con estilo auténtico.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="max-w-xl text-lg text-stone-500 sm:text-xl"
              >
                Descubrí prendas seleccionadas para combinar tendencia, comodidad y personalidad.
                Comprá en pocos pasos y enviá tu pedido directo a WhatsApp.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Link
                  href="/shop"
                  className="rounded-full bg-stone-900 px-8 py-4 text-base font-medium text-white transition-transform hover:scale-105 hover:bg-stone-800 shadow-xl shadow-stone-900/10"
                >
                  Ver catálogo
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 pb-10 lg:pb-0">
              {categories.slice(0, 4).map((category, index) => (
                <Link key={category.id} href={`/shop?categoria=${category.id}`}>
                  <motion.article
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                    className="group relative aspect-square lg:aspect-[4/5] overflow-hidden rounded-2xl lg:rounded-3xl bg-stone-200 cursor-pointer transition-all hover:shadow-2xl hover:shadow-rose-900/10"
                  >
                    <Image
                      src={CATEGORY_IMAGES[index % CATEGORY_IMAGES.length]}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <h2 className="font-playfair text-2xl font-medium text-white sm:text-3xl">{category.name}</h2>
                      <p className="mt-2 text-sm text-stone-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden sm:block">
                        Explorar colección →
                      </p>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Horizontal Scroll Section for Featured Products */}
      <section ref={horizontalScrollRef} className="relative bg-stone-900 lg:h-[300vh]">
        <div className="flex flex-col justify-center overflow-hidden px-4 py-20 sm:px-6 lg:sticky lg:top-0 lg:h-screen lg:px-8 lg:py-0">
          <div className="mx-auto mb-8 w-full max-w-6xl lg:mb-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-playfair text-4xl font-medium tracking-tight text-white sm:text-5xl">Nuevos ingresos</h2>
                <p className="mt-4 text-lg text-stone-400">Las últimas tendencias seleccionadas para vos.</p>
              </div>
              <Link href="/shop" className="hidden text-base font-medium text-stone-300 transition-colors hover:text-white sm:block">
                Ver todo el catálogo →
              </Link>
            </div>
          </div>

          {/* Desktop: Framer Motion Scrolljacking | Mobile: Native CSS Scroll */}
          <div className="hidden lg:block">
            <motion.div style={{ x: xTransform }} className="flex gap-8 pl-[max(2rem,calc((100vw-72rem)/2))]">
              {featured.map((product) => (
                <div key={product.id} className="w-[400px] shrink-0">
                  <div className="overflow-hidden rounded-3xl bg-white p-2">
                    <ProductCard
                      product={product}
                      categoryName={categories.find((item) => item.id === product.categoryId)?.name}
                    />
                  </div>
                </div>
              ))}
              <div className="flex w-[400px] shrink-0 items-center justify-center">
                <Link href="/shop" className="group flex h-full w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-700 bg-stone-800/50 p-12 text-center transition-colors hover:border-stone-500 hover:bg-stone-800">
                  <div className="mb-4 rounded-full bg-stone-700 p-4 text-white transition-transform group-hover:scale-110">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Ver todo</h3>
                  <p className="mt-2 text-stone-400">Explorá la colección completa</p>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Mobile Native Scroll */}
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-8 lg:hidden">
            {featured.map((product) => (
              <div key={`mobile-${product.id}`} className="w-[85vw] shrink-0 snap-center snap-always">
                <div className="overflow-hidden rounded-3xl bg-white p-2">
                  <ProductCard
                    product={product}
                    categoryName={categories.find((item) => item.id === product.categoryId)?.name}
                  />
                </div>
              </div>
            ))}
            <div className="flex w-[85vw] shrink-0 snap-center snap-always items-center justify-center">
              <Link href="/shop" className="group flex h-full min-h-[400px] w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-700 bg-stone-800/50 p-12 text-center transition-colors hover:border-stone-500 hover:bg-stone-800">
                <div className="mb-4 rounded-full bg-stone-700 p-4 text-white transition-transform group-hover:scale-110">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white">Ver todo</h3>
                <p className="mt-2 text-stone-400">Explorá la colección completa</p>
              </Link>
            </div>
          </div>
          
          <div className="mx-auto mt-8 w-full max-w-6xl sm:hidden">
             <Link href="/shop" className="block text-center text-base font-medium text-stone-300 transition-colors hover:text-white">
                Ver todo el catálogo →
              </Link>
          </div>
        </div>
      </section>

      {/* Features / Value Proposition Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="font-playfair text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
              ¿Por qué elegir Lulu Clothes?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-500">
              Nos enfocamos en brindarte la mejor experiencia de compra, desde la selección de prendas hasta que llegan a tus manos.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-stone-900">Calidad Premium</h3>
              <p className="text-stone-500 leading-relaxed">
                Seleccionamos cuidadosamente cada prenda asegurando los mejores materiales y terminaciones para que te duren mucho tiempo.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-stone-900">Atención Personalizada</h3>
              <p className="text-stone-500 leading-relaxed">
                Finalizá tu compra directamente por WhatsApp, donde te asesoramos con talles, envíos y cualquier duda que tengas.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-stone-900">Envíos a todo el país</h3>
              <p className="text-stone-500 leading-relaxed">
                Despachamos tus pedidos rápidamente para que puedas estrenar tu nueva ropa sin importar en qué parte de Uruguay estés.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="relative overflow-hidden bg-stone-100 py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-no-repeat opacity-5" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white/80 p-8 backdrop-blur-xl sm:p-16 shadow-2xl shadow-stone-200/50"
          >
            <h2 className="font-playfair text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
              Renová tu armario hoy
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
              Explorá nuestra colección completa y encontrá esas prendas únicas que resaltan tu estilo personal.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/shop"
                className="w-full rounded-full bg-stone-900 px-8 py-4 text-base font-medium text-white transition-transform hover:scale-105 hover:bg-stone-800 sm:w-auto shadow-xl shadow-stone-900/10"
              >
                Ver colección completa
              </Link>
              <a
                href="https://wa.me/59899123456"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-white px-8 py-4 text-base font-medium text-stone-900 border border-stone-200 transition-colors hover:bg-stone-50 sm:w-auto"
              >
                Contactanos
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
