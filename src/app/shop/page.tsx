"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "@iconify/react";

import { ProductCard } from "@/components/shop/product-card";
import { useShopStore } from "@/store/shop-store";

function ShopContent() {
  const products = useShopStore((state) => state.products);
  const categories = useShopStore((state) => state.categories);
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(
    searchParams.get("categoria") ?? "all"
  );

  useEffect(() => {
    const cat = searchParams.get("categoria");
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categoryId === activeCategory;
      const term = search.toLowerCase().trim();
      const matchesSearch =
        term.length === 0 ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, products, search]);

  return (
    <main className="mx-auto max-w-6xl px-4 pt-32 pb-10 sm:px-6 lg:px-8">
      <header className="mb-8 space-y-4">
        <h1 className="text-3xl font-semibold text-stone-900">Catálogo de moda</h1>
        <p className="max-w-2xl text-sm text-stone-600">
          Encontrá prendas por categoría y buscá rápido con nuestro buscador inteligente.
        </p>

        <div className="relative">
          <Icon
            icon="mdi:magnify"
            width="20"
            height="20"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-stone-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nombre o descripción..."
            className="w-full rounded-2xl border border-stone-300 bg-white py-3 pr-4 pl-10 text-sm outline-none ring-stone-400 focus:ring"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-medium ${
              activeCategory === "all"
                ? "bg-stone-900 text-white"
                : "border border-stone-300 text-stone-700"
            }`}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium ${
                activeCategory === category.id
                  ? "bg-stone-900 text-white"
                  : "border border-stone-300 text-stone-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </header>

      {filteredProducts.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 p-8 text-sm text-stone-600">
          No encontramos productos con esos filtros.
        </p>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={categories.find((item) => item.id === product.categoryId)?.name}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
