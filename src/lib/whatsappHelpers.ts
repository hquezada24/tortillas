import CONFIG from "./CONFIG";

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

const DEFAULT_WA_MESSAGE =
  "Hi! I'd like to order tortillas:\n- Quantity:\n- Date:\n- Pickup or delivery:";

const whatsappUrl = buildWhatsAppUrl(DEFAULT_WA_MESSAGE);

export default whatsappUrl;
