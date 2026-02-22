import type { Category, Product } from "@/types/shop";

export const initialCategories: Category[] = [
  { id: "c1", name: "Vestidos", slug: "vestidos" },
  { id: "c2", name: "Conjuntos", slug: "conjuntos" },
  { id: "c3", name: "Blazers", slug: "blazers" },
  { id: "c4", name: "Accesorios", slug: "accesorios" },
];

export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Vestido Aurora",
    slug: "vestido-aurora",
    description: "Vestido satinado con caída suave para eventos y salidas.",
    price: 2890,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c1",
    stock: 8,
    featured: true,
  },
  {
    id: "p2",
    name: "Conjunto Siena",
    slug: "conjunto-siena",
    description: "Set cómodo y elegante para el día a día con estilo.",
    price: 2490,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c2",
    stock: 12,
    featured: true,
  },
  {
    id: "p3",
    name: "Blazer Mónaco",
    slug: "blazer-monaco",
    description: "Blazer estructurado para elevar cualquier look urbano.",
    price: 3190,
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c3",
    stock: 5,
    featured: true,
  },
  {
    id: "p4",
    name: "Collar Duna",
    slug: "collar-duna",
    description: "Accesorio minimalista en tono dorado para combinar.",
    price: 990,
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c4",
    stock: 20,
  },
  {
    id: "p5",
    name: "Vestido Brisa",
    slug: "vestido-brisa",
    description: "Vestido liviano para primavera-verano con textura suave.",
    price: 2690,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c1",
    stock: 10,
  },
  {
    id: "p6",
    name: "Conjunto Nube",
    slug: "conjunto-nube",
    description: "Look monocromático moderno con calce relajado.",
    price: 2390,
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1200&q=80",
    ],
    categoryId: "c2",
    stock: 7,
  },
];
