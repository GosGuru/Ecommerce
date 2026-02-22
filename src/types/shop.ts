export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  images?: string[];
  categoryId: string;
  stock: number;
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};
