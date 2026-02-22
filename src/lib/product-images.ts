import type { Product } from "@/types/shop";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80";

export const getProductImages = (product: Product) => {
  const fromGallery = (product.images ?? []).filter(Boolean);
  if (fromGallery.length > 0) return fromGallery;
  if (product.image) return [product.image];
  return [FALLBACK_IMAGE];
};

export const getPrimaryProductImage = (product: Product) => {
  const images = getProductImages(product);
  return images[0] ?? "";
};
