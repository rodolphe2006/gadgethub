export function sendWhatsAppOrder(
  products: Array<{
    name: string;
    price: number;
    currency: string;
  }>,
) {
  const phoneNumber = "256746685078";
  const productLines = products
    .map((product) => `- ${product.name}: ${product.price} ${product.currency}`)
    .join("\n");

  const message = `
  Bonjour Gadget Hub 👋
  
  Je souhaite commander les articles suivants :
  
  ${productLines}
  
  Merci de confirmer ma commande.
  `;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  window.open(whatsappUrl, "_blank");
}
