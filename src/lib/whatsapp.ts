import type { Product } from "@/types/shop";

type CheckoutItem = {
  productId: string;
  quantity: number;
};

type CustomerDetails = {
  name: string;
  address: string;
  city: string;
  paymentMethod: string;
};

export const buildWhatsAppCheckoutLink = (
  items: CheckoutItem[],
  products: Product[],
  customerDetails?: CustomerDetails,
  phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "59800000000"
) => {
  const lines = items
    .map((item) => {
      const product = products.find((prod) => prod.id === item.productId);
      if (!product) return null;
      return `• ${product.name} x${item.quantity} - $${product.price * item.quantity}`;
    })
    .filter(Boolean);

  const subtotal = items.reduce((total, item) => {
    const product = products.find((prod) => prod.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);

  const messageParts = [
    "Hola Lulu Clothes, quiero confirmar este pedido:",
    "",
    ...lines,
    "",
    `*Total: $${subtotal}*`,
    "",
  ];

  if (customerDetails) {
    messageParts.push(
      "📍 *Datos de envío:*",
      `Nombre: ${customerDetails.name}`,
      `Dirección: ${customerDetails.address}`,
      `Ciudad: ${customerDetails.city}`,
      "",
      `💳 *Método de pago:* ${customerDetails.paymentMethod}`
    );
  } else {
    messageParts.push(
      "Nombre:",
      "Dirección en Durazno / Uruguay:",
      "Método de pago:"
    );
  }

  const message = messageParts.join("\n");

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
