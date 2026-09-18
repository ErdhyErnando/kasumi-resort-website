import { WHATSAPP_NUMBER } from "./constants";

/**
 * Generate a WhatsApp click-to-chat URL with an optional pre-filled message.
 */
export function getWhatsAppUrl(message?: string): string {
	const base = `https://wa.me/${WHATSAPP_NUMBER}`;
	if (!message) return base;
	return `${base}?text=${encodeURIComponent(message)}`;
}


