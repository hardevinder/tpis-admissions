import { admissionSession, school } from "@/config/school";

export const telHref = `tel:${school.contact.phone}`;
export const landlineHref = `tel:${school.contact.landline}`;
export const mailHref = `mailto:${school.contact.email}`;

/** WhatsApp chat with a neutral pre-filled message (no personal data). */
export const whatsappHref = `https://wa.me/${school.contact.whatsapp}?text=${encodeURIComponent(
  `Hello, I would like information about admissions for the session ${admissionSession.label} at ${school.name}.`,
)}`;

export const mapsSearchHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.map.query)}`;
export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(school.map.query)}&output=embed`;

export const ENQUIRY_PATH = "/enquiry";
