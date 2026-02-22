"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { initialCategories, initialProducts } from "@/data/seed";
import type { CartItem, Category, Product } from "@/types/shop";

type ShopState = {
  categories: Category[];
  products: Product[];
  cart: CartItem[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  setSearchOpen: (isOpen: boolean) => void;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addCategory: (name: string) => void;
  deleteCategory: (categoryId: string) => void;
  addProduct: (product: Omit<Product, "id" | "slug">) => void;
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

const normalizeImages = (images?: string[], fallbackImage?: string) => {
  const cleaned = (images ?? []).map((item) => item.trim()).filter(Boolean);
  if (cleaned.length > 0) return cleaned;
  if (fallbackImage?.trim()) return [fallbackImage.trim()];
  return [];
};

const uniqueSlug = (desiredName: string, existingProducts: Product[], currentId?: string) => {
  const base = slugify(desiredName);
  const taken = new Set(
    existingProducts
      .filter((product) => product.id !== currentId)
      .map((product) => product.slug)
  );

  if (!taken.has(base)) return base;

  let index = 2;
  while (taken.has(`${base}-${index}`)) {
    index += 1;
  }

  return `${base}-${index}`;
};

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      categories: initialCategories,
      products: initialProducts,
      cart: [],
      isCartOpen: false,
      isSearchOpen: false,
      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
      setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
      addToCart: (productId) => {
        const existing = get().cart.find((item) => item.productId === productId);

        if (existing) {
          set((state) => ({
            cart: state.cart.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
            isCartOpen: true, // Open cart when adding
          }));
          return;
        }

        set((state) => ({
          cart: [...state.cart, { productId, quantity: 1 }],
          isCartOpen: true, // Open cart when adding
        }));
      },
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== productId),
        })),
      updateCartQuantity: (productId, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => item.productId !== productId)
              : state.cart.map((item) =>
                  item.productId === productId ? { ...item, quantity } : item
                ),
        })),
      clearCart: () => set({ cart: [] }),
      addCategory: (name) => {
        const id = `c-${Date.now()}`;
        set((state) => ({
          categories: [...state.categories, { id, name, slug: slugify(name) }],
        }));
      },
      deleteCategory: (categoryId) =>
        set((state) => ({
          categories: state.categories.filter((item) => item.id !== categoryId),
          products: state.products.filter((prod) => prod.categoryId !== categoryId),
        })),
      addProduct: (product) => {
        const id = `p-${Date.now()}`;

        set((state) => ({
          products: [
            {
              ...product,
              id,
              slug: uniqueSlug(product.name, state.products),
              images: normalizeImages(product.images, product.image),
              image: normalizeImages(product.images, product.image)[0] ?? "",
            },
            ...state.products,
          ],
        }));
      },
      updateProduct: (productId, updates) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === productId
              ? (() => {
                  const merged = { ...product, ...updates };
                  const images = normalizeImages(merged.images, merged.image);

                  return {
                    ...merged,
                    images,
                    image: images[0] ?? "",
                    slug: updates.name
                      ? uniqueSlug(updates.name, state.products, product.id)
                      : product.slug,
                  };
                })()
              : product
          ),
        })),
      deleteProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((item) => item.id !== productId),
          cart: state.cart.filter((item) => item.productId !== productId),
        })),
    }),
    {
      name: "luluclothes-store",
    }
  )
);
