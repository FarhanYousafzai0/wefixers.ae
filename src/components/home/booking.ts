import { whatsappHref } from "@/config/site";

export const OTHER_DEVICE = "Other Apple device";
export const DEFAULT_MODEL = "iPhone 15 Pro Max";

export const models = [
  "iPhone 17 Pro Max",
  "iPhone 17 Pro",
  "iPhone Air",
  "iPhone 17",
  "iPhone 16 Pro Max",
  "iPhone 16 Pro",
  "iPhone 16 Plus",
  "iPhone 16",
  "iPhone 15 Pro Max",
  "iPhone 15 Pro",
  "iPhone 15 Plus",
  "iPhone 15",
  "iPhone 14 Pro Max",
  "iPhone 14 Pro",
  "iPhone 14 Plus",
  "iPhone 14",
  "iPhone 13 Pro Max",
  "iPhone 13 Pro",
  "iPhone 13",
  "iPhone 12 Pro Max / 12 Pro",
  "iPhone 11 Pro Max / 11",
  OTHER_DEVICE,
];

export const services = [
  "Premium Screen Replacement",
  "Premium Camera Replacement",
  "Premium Battery Replacement",
  "Laser Back Glass Replacement",
  "Advanced Water Damage Restoration",
  "Comprehensive Diagnoses",
];

export const timeSlots = ["09:00 AM - 12:00 PM", "12:00 PM - 04:00 PM", "04:00 PM - 08:00 PM"];

export type BookingValues = {
  name: string;
  phone: string;
  email: string;
  model: string;
  service: string;
  date: string;
  timeSlot: string;
  notes: string;
};

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const initialBooking: BookingValues = {
  name: "",
  phone: "",
  email: "",
  model: DEFAULT_MODEL,
  service: services[0],
  date: "",
  timeSlot: timeSlots[0],
  notes: "",
};

/** Model named in a preselected service, so "iPhone 14 Pro Screen Replacement" does not book a different phone. */
export function modelForService(service: string): string | undefined {
  if (/macbook|ipad/i.test(service)) return OTHER_DEVICE;
  return models.filter((model) => service.includes(model)).sort((a, b) => b.length - a.length)[0];
}

const DUBAI_UTC_OFFSET_MS = 4 * 60 * 60 * 1000;

/** Today as YYYY-MM-DD. Dubai has no daylight saving, so a fixed offset avoids loading Intl time-zone data (slow on phones). */
export const todayInDubai = () => new Date(Date.now() + DUBAI_UTC_OFFSET_MS).toISOString().slice(0, 10);

export function validateBooking(values: BookingValues): BookingErrors {
  const errors: BookingErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a complete phone number.";
  if (!values.date) errors.date = "Please choose a preferred date.";
  else if (values.date < todayInDubai()) errors.date = "Please choose today or a later date.";
  return errors;
}

export const createTicketId = () => `TX-${Math.floor(1000 + Math.random() * 9000)}`;

export function bookingWhatsappHref(ticketId: string, values: BookingValues): string {
  const details = [
    `• *Ticket ID:* ${ticketId}`,
    `• *Name:* ${values.name.trim()}`,
    `• *Mobile:* ${values.phone.trim()}`,
    `• *Email:* ${values.email.trim() || "Not Provided"}`,
    `• *iPhone Model:* ${values.model}`,
    `• *Service:* ${values.service}`,
    `• *Preferred Date:* ${values.date}`,
    `• *Arrival Window:* ${values.timeSlot}`,
    "• *Logistics Mode:* Doorstep Repair",
  ];
  if (values.notes.trim()) details.push(`• *Notes:* ${values.notes.trim()}`);

  return whatsappHref(
    [
      "Hello WeFixers! I would like to book an iPhone repair/diagnostic service.",
      `📋 *Booking Details:*\n${details.join("\n")}`,
      "Please confirm my booking. Thank you!",
    ].join("\n\n"),
  );
}
