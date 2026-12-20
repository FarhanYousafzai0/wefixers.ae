import type { Faq } from "@/components/ui/FaqList";
import { batteryModels } from "@/content/battery-models";
import { batteryFaqs } from "@/content/battery-service";
import { cameraModels } from "@/content/camera-models";
import { cameraFaqs } from "@/content/camera-service";
import { devices } from "@/content/devices";
import { faqCategories } from "@/content/faqs";
import { homeFaqs } from "@/content/home-faqs";
import { iphone13Faqs } from "@/content/iphone13-screen";
import { locations } from "@/content/locations";
import { screenModels } from "@/content/screen-models";
import { screenFaqs } from "@/content/screen-service";
import { specialists } from "@/content/specialists";
import { findLandingPage, type PageDef } from "@/lib/routes";

function landingFaqs(page: PageDef): Faq[] {
  switch (page.type) {
    case "service":
      return { screen: screenFaqs, battery: batteryFaqs, camera: cameraFaqs }[page.kind];
    case "model":
      if (page.kind === "battery") return batteryModels[page.model].faqs;
      if (page.kind === "camera") return cameraModels[page.model].faqs;
      return page.model === "iphone13" ? iphone13Faqs : (screenModels[page.model]?.faqs ?? []);
    case "specialist":
      return specialists[page.id].faqs;
    case "device":
      return devices[page.id].faqs;
    case "location":
      return locations[page.id].faqs;
  }
}

/** The questions a page shows, so its FAQ schema always matches the visible text. */
export function faqsFor(key: string): Faq[] {
  if (key === "home") return homeFaqs;
  if (key === "faqs") return faqCategories.flatMap((category) => category.faqs);
  const page = findLandingPage(key);
  return page ? landingFaqs(page) : [];
}
