import { whatsappHref } from "@/config/site";

export const commonSearches = [
  "Iphone screen repair near me",
  "Iphone screen replacement",
  "Iphone battery replacement",
  "Iphone back glass replacement",
  "Iphone water damage",
  "Iphone not working",
];

export const enquiryHref = (query: string) =>
  whatsappHref(`Hello WeFixers! I'm looking for: "${query}". Can you help with my iPhone repair in Dubai?`);
