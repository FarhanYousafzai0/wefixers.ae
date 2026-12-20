import type { Faq } from "@/components/ui/FaqList";

export interface ScreenTier {
  id: string;
  tabLabel: string;
  name: string;
  badge: string;
  description: string;
  recommendedFor: string;
  brightness: string;
  colorAccuracy: string;
  touchSampling: string;
  quality: string;
  cost: string;
}

export interface IphoneSeries {
  id: string;
  title: string;
  models: string[];
}

export interface RepairStep {
  step: string;
  title: string;
  description: string;
}

export const screenTiers: ScreenTier[] = [
  {
    id: "oem",
    tabLabel: "Original OEM",
    name: "Authentic OEM Super Retina XDR",
    badge: "Absolute Premium",
    description: "Direct-from-source authentic Apple display panel. Features original Samsung/LG OLED matrix, maximum peak HDR brightness, and infinite contrast ratio. Zero compromises on battery efficiency or color accuracy.",
    recommendedFor: "Power users, mobile creators, HDR video streaming, and pristine resale value.",
    brightness: "Up to 2,000 nits (Peak)",
    colorAccuracy: "100% P3 Wide Color",
    touchSampling: "120Hz ProMotion Ready",
    quality: "High Quality Screen",
    cost: "Full Price",
  },
  {
    id: "refurbished",
    tabLabel: "Refurbished Glass",
    name: "Class-A Refurbished Original",
    badge: "Best Value Original",
    description: "An authentic Apple OLED matrix that had a shattered top glass. We carefully delaminated the broken glass inside our vacuum autoclave chamber and fused a brand-new, scratch-resistant glass sheet on top. You get original colors at 30% lower cost.",
    recommendedFor: "Clients wanting genuine Apple display quality and touch feel without paying full factory pricing.",
    brightness: "Up to 1,600 nits (Peak)",
    colorAccuracy: "100% P3 Wide Color",
    touchSampling: "90Hz - 120Hz Compatible",
    quality: "High Quality Screen",
    cost: "Save ~30%",
  },
  {
    id: "aftermarket",
    tabLabel: "Soft OLED",
    name: "Ultra-Premium Soft OLED",
    badge: "Smart Budget Choice",
    description: "The absolute highest quality aftermarket OLED panel ever manufactured. Unlike cheap, rigid LCD screens used by other shops, this Soft OLED panel bends at the bottom chip interface, fitting perfectly into the chassis without a thick bezel.",
    recommendedFor: "Excellent for everyday tasks, social media scrolling, and a highly cost-effective screen restoration.",
    brightness: "Up to 1,200 nits (Peak)",
    colorAccuracy: "92% sRGB Color Gamut",
    touchSampling: "60Hz Standard",
    quality: "High Quality Screen",
    cost: "Save ~50%",
  },
];

export const REPAIR_TIME = "30 mins";

export const iphoneSeries: IphoneSeries[] = [
  {
    id: "iphone17",
    title: "iPhone 17 Series",
    models: ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17 Air", "iPhone 17"],
  },
  {
    id: "iphone16",
    title: "iPhone 16 Series",
    models: ["iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16"],
  },
  {
    id: "iphone15",
    title: "iPhone 15 Series",
    models: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15"],
  },
  {
    id: "iphone14",
    title: "iPhone 14 Series",
    models: ["iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14"],
  },
  {
    id: "iphone13",
    title: "iPhone 13 Series",
    models: ["iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 Mini"],
  },
  {
    id: "iphone12",
    title: "iPhone 12 Series",
    models: ["iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 Mini"],
  },
  {
    id: "iphone11",
    title: "iPhone 11 Series",
    models: ["iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11"],
  },
];

export const repairSteps: RepairStep[] = [
  {
    step: "01",
    title: "Ultrasonic Thermal Debonding",
    description: "Instead of aggressive prying, we place your iPhone on a specialized thermodynamic hotplate set to precisely 72°C. This cleanly softens the factory perimeter adhesive, preventing any warping or scratching of your metal chassis.",
  },
  {
    step: "02",
    title: "EPROM TrueTone Serialization",
    description: "Each iPhone screen is cryptographically paired to its logic board. We use the JC-ID V1SE computer programmer tool to extract the unique serial code from your broken screen's built-in chip and write it directly onto your new display's EEPROM, fully preserving TrueTone functions.",
  },
  {
    step: "03",
    title: "Micro-Surgical FaceID Transfer",
    description: "The ambient light sensor, flood illuminator, and microphone array are glued tightly to the back of the display. Under high-magnification trinocular stereomicroscopes, our technicians safely delaminate these delicate sensors to keep FaceID secure.",
  },
  {
    step: "04",
    title: "IP68 Gasket Re-Application",
    description: "Most third-party shops ignore the sealing gasket. We scrape off the old degraded adhesive residue and apply a brand new, custom-cut pressurized waterproof perimeter seal. This keeps your device fully shielded against Dubai's humidity and fine dust.",
  },
  {
    step: "05",
    title: "Laser-Guided Internal Cleaning",
    description: "Before snapping the display shut, we blow out all microscopic dust particles from your front camera lens and motherboard using pressurized dry nitrogen gas. No annoying dust specks will ever ruin your selfie camera.",
  },
  {
    step: "06",
    title: "Calibrated Pressure Chamber Seal",
    description: "Finally, the phone is locked into a localized pneumatic pressing clamp for 90 seconds. This applies uniform, calculated pressure across all four corners, ensuring the waterproof seal cures completely flat without any gaps.",
  },
];

export const screenFaqs: Faq[] = [
  {
    q: "Will my Face ID still work after a screen replacement?",
    a: "Yes, 100%! Face ID is tied to the original sensor array (ambient light sensor, proximity sensor, flood illuminator) attached to the top glass. Our trained technicians carefully desolder and transplant these components under high-magnification microscopes to guarantee Face ID continues to function flawlessly.",
  },
  {
    q: "What is TrueTone and will I lose it?",
    a: "TrueTone is Apple's display calibration feature that matches the screen's color warmth with the ambient room light. If you replace a screen without transferring its cryptographic chip key, TrueTone is lost forever. At WeFixers, we use state-of-the-art EPROM chip programmers to read your old display's serial numbers and write them to the new display, fully preserving TrueTone.",
  },
  {
    q: "Will I get an 'Important Display Message' warning in my Settings?",
    a: "On iPhone 11 and newer, Apple displays an 'Important Display Message' if a screen is changed without factory software authorization. For our OEM screen replacements, we perform advanced IC controller transplantation (transferring the original screen's microcontroller chip to the new panel) upon request, which completely bypasses and eliminates this warning message!",
  },
  {
    q: "Can you replace just the cracked glass if the screen still works?",
    a: "Absolutely! If your display has no lines, no dark spots, and touch operates perfectly, we can perform a glass-only repair (delamination and re-lamination). This uses your original underlying Apple OLED panel but replaces the top shattered glass. This process is called Refurbished Glass Restoration and saves you up to 40% of the cost.",
  },
  {
    q: "Can you do this screen replacement at my location in Dubai?",
    a: "Yes! Our specialized Mobile Laboratory Vans are fully air-conditioned, ESD-grounded, and equipped with cleanroom HEPA filters. We can park outside your residence, hotel, or office in Jumeirah, Dubai Marina, Downtown, Palm Jumeirah, or JLT, and perform the complete micro-soldering and screen replacement right at your doorstep inside our mobile lab. It takes less than 30 minutes!",
  },
];
