"use client";

import { FormEvent, useState } from "react";
import { sileo } from "sileo";

import { formatUyu } from "@/lib/currency";
import { useShopStore } from "@/store/shop-store";

export default function AdminPage() {
  const categories = useShopStore((state) => state.categories);
  const products = useShopStore((state) => state.products);
  const addCategory = useShopStore((state) => state.addCategory);
  const deleteCategory = useShopStore((state) => state.deleteCategory);
  const addProduct = useShopStore((state) => state.addProduct);
  const updateProduct = useShopStore((state) => state.updateProduct);
  const deleteProduct = useShopStore((state) => state.deleteProduct);

  const [categoryName, setCategoryName] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    images: "",
    categoryId: "",
    stock: "",
  });

  const parseImages = (value: string) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const handleAddCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!categoryName.trim()) return;
    addCategory(categoryName.trim());
    setCategoryName("");
    sileo.success({ title: "Categoría creada" });
  };

  const handleAddProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.description || !form.categoryId) return;

    addProduct({
      name: form.name,
      description: form.description,
      categoryId: form.categoryId,
      image: parseImages(form.images)[0] ||
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
      images:
        parseImages(form.images).length > 0
          ? parseImages(form.images)
          : [
              "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
            ],
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
      featured: false,
    });

    setForm({ name: "", description: "", price: "", images: "", categoryId: "", stock: "" });
    sileo.success({ title: "Producto agregado" });
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pt-32 pb-10 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-3xl font-semibold text-stone-900">Panel de administración</h1>
        <p className="mt-2 text-sm text-stone-600">
          Gestioná categorías y productos en crudo para este MVP.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold text-stone-900">Categorías</h2>
          <form onSubmit={handleAddCategory} className="mb-4 flex gap-2">
            <input
              value={categoryName}
              onChange={(event) => setCategoryName(event.target.value)}
              placeholder="Nueva categoría"
              className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white"
            >
              Agregar
            </button>
          </form>

          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
                <span className="text-sm text-stone-700">{category.name}</span>
                <button
                  type="button"
                  onClick={() => deleteCategory(category.id)}
                  className="text-xs text-rose-600"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold text-stone-900">Agregar producto</h2>
          <form onSubmit={handleAddProduct} className="grid gap-3">
            <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} placeholder="Nombre" className="rounded-xl border border-stone-300 px-3 py-2 text-sm" />
            <textarea value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} placeholder="Descripción" className="rounded-xl border border-stone-300 px-3 py-2 text-sm" />
            <input value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} placeholder="Precio UYU" className="rounded-xl border border-stone-300 px-3 py-2 text-sm" />
            <input value={form.stock} onChange={(event) => setForm((prev) => ({ ...prev, stock: event.target.value }))} placeholder="Stock" className="rounded-xl border border-stone-300 px-3 py-2 text-sm" />
            <textarea value={form.images} onChange={(event) => setForm((prev) => ({ ...prev, images: event.target.value }))} placeholder="URLs de imágenes (una por línea)" className="min-h-24 rounded-xl border border-stone-300 px-3 py-2 text-sm" />
            <select value={form.categoryId} onChange={(event) => setForm((prev) => ({ ...prev, categoryId: event.target.value }))} className="rounded-xl border border-stone-300 px-3 py-2 text-sm">
              <option value="">Seleccionar categoría</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
            <button type="submit" className="rounded-xl bg-stone-900 px-4 py-2 text-sm font-medium text-white">Guardar producto</button>
          </form>
        </article>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold text-stone-900">Productos cargados</h2>
        <div className="space-y-3">
          {products.map((product) => (
            <article key={product.id} className="grid gap-2 rounded-xl border border-stone-200 p-4 md:grid-cols-[1fr_120px_100px_80px] md:items-center">
              <div>
                <p className="font-medium text-stone-900">{product.name}</p>
                <p className="text-xs text-stone-500">{product.description}</p>
              </div>

              <input
                value={product.price}
                type="number"
                onChange={(event) =>
                  updateProduct(product.id, { price: Number(event.target.value) })
                }
                className="rounded-lg border border-stone-300 px-2 py-1 text-sm"
                aria-label={`Precio de ${product.name}`}
              />

              <input
                value={product.stock}
                type="number"
                onChange={(event) =>
                  updateProduct(product.id, { stock: Number(event.target.value) })
                }
                className="rounded-lg border border-stone-300 px-2 py-1 text-sm"
                aria-label={`Stock de ${product.name}`}
              />

              <button
                type="button"
                onClick={() => {
                  deleteProduct(product.id);
                  sileo.warning({ title: "Producto eliminado" });
                }}
                className="rounded-lg border border-rose-200 px-3 py-1 text-xs text-rose-600"
              >
                Eliminar
              </button>

              <textarea
                value={(product.images ?? [product.image]).join("\n")}
                onChange={(event) =>
                  updateProduct(product.id, {
                    images: parseImages(event.target.value),
                    image: parseImages(event.target.value)[0] ?? product.image,
                  })
                }
                className="min-h-20 rounded-lg border border-stone-300 px-2 py-1 text-xs text-stone-700 md:col-span-4"
                aria-label={`Imágenes de ${product.name}`}
              />

              <p className="text-xs text-stone-500 md:col-span-4">
                Precio actual: {formatUyu(product.price)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
