export function sendWhatsAppOrder(
  products: Array<{
    name: string;
    price: number;
    currency: string;
  }>,
  customer: {
    name: string | null;
    phone: string | null;
  },
  popupWindow?: Window | null,
) {
  const rawPhoneNumber = import.meta.env.VITE_PHONE_NUM ?? "";
  const cleanedPhoneNumber = rawPhoneNumber
    .replace(/['"]/g, "")
    .replace(/\s+/g, "")
    .replace(/[^\d+]/g, "");

  if (!cleanedPhoneNumber) {
    return null;
  }

  const phoneNumber = cleanedPhoneNumber.startsWith("00")
    ? `+${cleanedPhoneNumber.slice(2)}`
    : cleanedPhoneNumber.startsWith("+")
      ? cleanedPhoneNumber
      : `+${cleanedPhoneNumber}`;

  const productLines = products
    .map((product) => `- ${product.name}: ${product.price} ${product.currency}`)
    .join("\n");

  const message = `
  Bonjour Gadget Hub 👋

  Client : ${customer.name ?? "Nom non renseigné"}
  Téléphone : ${customer.phone ?? "Numéro non renseigné"}
  
  Je souhaite commander les articles suivants :
  
  ${productLines}
  
  Merci de confirmer ma commande.
  `;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  const targetWindow =
    popupWindow ??
    window.open("about:blank", "_blank", "noopener,noreferrer");

  if (targetWindow) {
    targetWindow.location.href = whatsappUrl;
    return whatsappUrl;
  }

  window.location.href = whatsappUrl;
  return whatsappUrl;
}
