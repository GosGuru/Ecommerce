"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "motion/react";
import { sileo } from "sileo";

import { formatUyu } from "@/lib/currency";
import { getPrimaryProductImage } from "@/lib/product-images";
import { useShopStore } from "@/store/shop-store";
import type { Product } from "@/types/shop";

type ProductCardProps = {
  product: Product;
  categoryName?: string;
};

export function ProductCard({ product, categoryName }: ProductCardProps) {
  const addToCart = useShopStore((state) => state.addToCart);
  const reduceMotion = useReducedMotion();
  const primaryImage = getPrimaryProductImage(product);

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
    >
      <Link href={`/producto/${product.slug}`} className="block focus-visible:outline-none">
        <div className="relative h-72 w-full">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-200 ease-out hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <p className="text-xs text-stone-500">{categoryName ?? "Colección"}</p>
          <h3 className="text-lg font-semibold text-stone-900">
            <Link href={`/producto/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="line-clamp-2 text-sm text-stone-600">{product.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-base font-semibold text-stone-900">{formatUyu(product.price)}</p>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            onClick={() => {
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
            }}
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-3 py-2 text-xs font-medium text-white hover:bg-stone-800"
          >
            <Icon icon="mdi:cart-plus" width="16" height="16" />
            Añadir
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
