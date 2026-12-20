import { locationIds, locations } from "@/content/locations";
import { pathFor, type LocationId } from "@/lib/routes";

export type NavItem = { name: string; href: string; sub: string };

const item = (id: string, name: string, sub: string): NavItem => ({ href: pathFor(id), name, sub });

const specialist = [
  item("back-glass", "Back Glass Replacement", "Laser separation, colour-matched panels"),
  item("water-damage", "Water Damage Repair", "Ultrasonic board rescue, same day"),
  item("diagnostics", "Free 34-Point Diagnostic", "Won't turn on, boot loop, not charging"),
];

export const areas: NavItem[] = (locationIds as LocationId[]).map((id) =>
  item(`location-${id}`, locations[id].areaName, `Arrives in ${locations[id].responseTime}`),
);

export type NavEntry =
  | { name: string; href: string; menu?: undefined }
  | { name: string; href: string; menu: "models"; lead: NavItem; leadMobile: string; items: NavItem[] }
  | { name: string; href: string; menu: "more"; specialist: NavItem[]; areas: NavItem[] };

export const navigation: NavEntry[] = [
  { name: "Home", href: "/" },
  {
    name: "Screen",
    href: pathFor("screen-replacement"),
    menu: "models",
    lead: item("screen-replacement", "iPhone Screen Replacement", "TrueTone, Face ID, IP68 Gasket"),
    leadMobile: "iPhone Screen Replacement",
    items: [
      item("iphone17-screen", "iPhone 17 Screens", "Air, Pro Max & ProMotion 120Hz"),
      item("iphone16-screen", "iPhone 16 Screens", "6.9″ Pro Max & Camera Control"),
      item("iphone15-screen", "iPhone 15 Screens", "Titanium, Dynamic Island & USB-C"),
      item("iphone14-screen", "iPhone 14 Screens", "Dynamic Island & Always-On"),
      item("iphone13-screen", "iPhone 13 Screens", "OLED, ProMax & Green Screen fix"),
    ],
  },
  {
    name: "Battery",
    href: pathFor("battery-replacement"),
    menu: "models",
    lead: item("battery-replacement", "iPhone Battery Replacement", "Battery Health 100%, Genuine 0-cycle cells"),
    leadMobile: "All iPhone Battery Replacement",
    items: [
      item("iphone17-battery", "iPhone 17 Battery", "Air, Pro Max ≈5,000 mAh"),
      item("iphone16-battery", "iPhone 16 Battery", "Pro Max 4,685 mAh cells"),
      item("iphone15-battery", "iPhone 15 Battery", "Titanium, USB-C models"),
      item("iphone14-battery", "iPhone 14 Battery", "Plus, Pro & Pro Max"),
      item("iphone13-battery", "iPhone 13 Battery", "Pro, Pro Max & Mini"),
    ],
  },
  {
    name: "Camera",
    href: pathFor("camera-replacement"),
    menu: "models",
    lead: item("camera-replacement", "iPhone Camera Replacement", "Rear, Front & Lens Glass, OIS restored"),
    leadMobile: "All iPhone Camera Replacement",
    items: [
      item("iphone17-camera", "iPhone 17 Camera", "Air, Pro Max up to 8x zoom"),
      item("iphone16-camera", "iPhone 16 Camera", "48MP Fusion & 5x telephoto"),
      item("iphone15-camera", "iPhone 15 Camera", "48MP, 5x tetraprism zoom"),
      item("iphone14-camera", "iPhone 14 Camera", "48MP Pro & 12MP dual"),
      item("iphone13-camera", "iPhone 13 Camera", "Triple, Dual & Mini"),
    ],
  },
  { name: "MacBook", href: pathFor("macbook") },
  { name: "iPad", href: pathFor("ipad") },
  { name: "More", href: pathFor("diagnostics"), menu: "more", specialist, areas },
];
