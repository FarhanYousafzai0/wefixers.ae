/** Single source of truth for brand and contact details. Change them here only. */
export const site = {
  name: "WeFixers",
  legalName: "WeFixers iPhone Specialty Labs",
  seoName: "WeFixers Dubai",
  tagline: "Expert care for your tech",
  url: "https://wefixers.ae",
  email: "wefixers.ae@gmail.com",
  phone: { e164: "+971589222308", display: "+971 58 922 2308", whatsapp: "971589222308" },
  address: {
    street: "Murjan 1, Jumeirah Beach Residence (JBR)",
    short: "Murjan 1, Jumeirah Beach Residence (JBR), Dubai",
    full: "Murjan 1, Jumeirah Beach Residence (JBR), Dubai, UAE",
    latitude: 25.0785,
    longitude: 55.133,
  },
  hours: { display: "09:00 AM - 10:00 PM", days: "Everyday (Mon - Sun)", opens: "09:00", closes: "22:00" },
} as const;

export const telHref = `tel:${site.phone.e164}`;
export const mailHref = `mailto:${site.email}`;

const mapQuery = encodeURIComponent(site.address.full);
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapsEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello WeFixers! I would like to book an iPhone repair/diagnostic service.";

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${site.phone.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
