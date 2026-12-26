import { admissionSession, school, type BranchKey } from "@/config/school";

export const telHref = `tel:${school.contact.phone}`;
export const mailHref = `mailto:${school.contact.email}`;

/** WhatsApp chat with a neutral pre-filled message (no personal data). */
export const whatsappHref = `https://wa.me/${school.contact.whatsapp}?text=${encodeURIComponent(
  `Hello, I would like information about admissions for the session ${admissionSession.label} at ${school.name}.`,
)}`;

/** Google Maps links built from the written address, never from coordinates. */
export const directionsHref = (address: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
export const mapsEmbedSrc = (address: string) => `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

export const ENQUIRY_PATH = "/enquiry";
/** Enquiry form with a branch already chosen. */
export const enquiryHref = (branch: BranchKey) => `${ENQUIRY_PATH}?branch=${branch}`;
