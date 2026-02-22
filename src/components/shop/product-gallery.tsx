"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import type { Product } from "@/types/shop";
import { getProductImages } from "@/lib/product-images";

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const images = useMemo(() => getProductImages(product), [product]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const currentImage = images[activeIndex] ?? images[0] ?? "";

  return (
    <section aria-label="Galería de producto" className="flex flex-col gap-4 lg:gap-6">
      {/* Mobile: Snap Scroll Gallery */}
      <div className="relative -mx-4 flex snap-x snap-mandatory overflow-x-auto pb-4 sm:hidden">
        {images.map((image, index) => (
          <div
            key={`${product.id}-mobile-${index}`}
            className="relative h-[70vh] w-full shrink-0 snap-center snap-always"
          >
            <Image
              src={image}
              alt={`${product.name} imagen ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            {/* Gradient overlay for better text readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        ))}
        
        {/* Pagination Dots */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
          {images.map((_, index) => (
            <div
              key={`dot-${index}`}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: Main Image & Thumbnails */}
      <div className="hidden sm:block space-y-4">
        <div className="relative h-[600px] overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {images.map((image, index) => {
            const isActive = index === activeIndex;

            return (
              <motion.button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                className={`relative h-24 overflow-hidden rounded-2xl border-2 transition-colors ${
                  isActive ? "border-stone-900" : "border-transparent hover:border-stone-300"
                }`}
                aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                aria-pressed={isActive}
              >
                <Image
                  src={image}
                  alt={`${product.name} miniatura ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
