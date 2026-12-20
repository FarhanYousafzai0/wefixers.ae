import type { Faq } from "@/components/ui/FaqList";

export interface Iphone13Variant {
  id: string;
  tabCaption: string;
  tabLabel: string;
  name: string;
  screenType: string;
  size: string;
  resolution: string;
  brightness: string;
  protection: string;
  commonIssue: string;
  estimatedTime: string;
}

export interface CoverageArea {
  title: string;
  places: { name: string; detail: string }[];
  travelTime: string;
}

export const iphone13Variants: Iphone13Variant[] = [
  {
    id: "standard",
    tabCaption: "6.1\" Display",
    tabLabel: "iPhone 13",
    name: "iPhone 13 Screen Replacement",
    screenType: "Super Retina XDR OLED",
    size: "6.1-inch (diagonal) OLED display",
    resolution: "2532-by-1170 pixel resolution at 460 ppi",
    brightness: "800 nits max brightness (typical); 1,200 nits peak brightness (HDR)",
    protection: "Ceramic Shield front cover (2x tougher glass than standard tempered glass)",
    commonIssue: "Shattered top-glass layer or flickering green vertical lines.",
    estimatedTime: "25 - 30 Minutes",
  },
  {
    id: "mini",
    tabCaption: "5.4\" Compact",
    tabLabel: "13 Mini",
    name: "iPhone 13 Mini Screen Replacement",
    screenType: "Super Retina XDR OLED",
    size: "5.4-inch (diagonal) OLED display",
    resolution: "2340-by-1080 pixel resolution at 476 ppi",
    brightness: "800 nits max brightness (typical); 1,200 nits peak brightness (HDR)",
    protection: "Ceramic Shield front cover with high-density nano-crystalline structure",
    commonIssue: "Severe touch digitizer delay or ghost touch following hairline drop fractures.",
    estimatedTime: "25 - 30 Minutes",
  },
  {
    id: "pro",
    tabCaption: "6.1\" 120Hz",
    tabLabel: "13 Pro",
    name: "iPhone 13 Pro Screen Replacement",
    screenType: "Super Retina XDR with ProMotion",
    size: "6.1-inch (diagonal) OLED display with ProMotion technology",
    resolution: "2532-by-1170 pixel resolution at 460 ppi",
    brightness: "1,000 nits max brightness (typical); 1,200 nits peak brightness (HDR)",
    protection: "Ceramic Shield glass, secondary oleophobic coating applied",
    commonIssue: "The infamous 'White Screen of Death' or static 'Yellow Screen' caused by loose display controller flex circuits.",
    estimatedTime: "30 Minutes",
  },
  {
    id: "promax",
    tabCaption: "6.7\" Display",
    tabLabel: "13 Pro Max",
    name: "iPhone 13 Pro Max Screen Replacement",
    screenType: "Super Retina XDR with ProMotion",
    size: "6.7-inch (diagonal) OLED display with adaptive refresh rates up to 120Hz",
    resolution: "2778-by-1284 pixel resolution at 458 ppi",
    brightness: "1,000 nits max brightness (typical); 1,200 nits peak brightness (HDR)",
    protection: "Ceramic Shield front, custom liquid perimeter compression gaskets",
    commonIssue: "Sudden display blackouts, vertical white lines of death, or deep corner structural cracks.",
    estimatedTime: "30 Minutes",
  },
];

export const qualityCheckpoints: string[] = [
  "Original OEM & Refurbished original glass",
  "JC-ID TrueTone cryptographic pairing",
  "Dust-free clean-bench installation",
  "Dual-core IP68 waterproofing gaskets",
  "Free 34-point calibration diagnostics",
];

export const coverageAreas: CoverageArea[] = [
  {
    title: "Waterfront & Marina District",
    places: [
      {
        name: "Palm Jumeirah",
        detail: "(Signature Villas & Oceana)",
      },
      {
        name: "Dubai Marina",
        detail: "(Penthouses & Marina Promenade)",
      },
      {
        name: "Jumeirah Beach Residence (JBR)",
        detail: "(Sadaf & Murjan)",
      },
      {
        name: "Bluewaters Island",
        detail: "(Caesars Palace Area)",
      },
    ],
    travelTime: "20–25 Minutes",
  },
  {
    title: "Prestigious Golf Estates & Villas",
    places: [
      {
        name: "Emirates Hills",
        detail: "(Elite Mansion Rows)",
      },
      {
        name: "Arabian Ranches 1, 2 & 3",
        detail: "(Avenue & Polo Homes)",
      },
      {
        name: "Jumeirah Golf Estates",
        detail: "(Whispering Pines)",
      },
      {
        name: "Al Barari",
        detail: "(The Nest & Seventh Heaven)",
      },
    ],
    travelTime: "25–30 Minutes",
  },
  {
    title: "Downtown & Coastal Belts",
    places: [
      {
        name: "Downtown Dubai",
        detail: "(Burj Khalifa District & Boulevard)",
      },
      {
        name: "Jumeirah 1, 2 & 3",
        detail: "(La Mer & Canal Mansions)",
      },
      {
        name: "Business Bay",
        detail: "(Executive Towers)",
      },
      {
        name: "Dubai Hills Estate",
        detail: "(Club Villas & Parkway Vistas)",
      },
    ],
    travelTime: "20–25 Minutes",
  },
];

export const iphone13Faqs: Faq[] = [
  {
    q: "What causes the sudden Green or White Screen of Death on the iPhone 13 Pro and 13 Pro Max in Dubai?",
    a: "This is a widespread hardware design issue on the iPhone 13 Pro and 13 Pro Max. A high-voltage signal line in the screen's flex cable loses stable connection due to thermal expansion (often worsened by Dubai's summer temperatures). At WeFixers, we can frequently save your original screen with a high-precision micro-soldering bypass (jumper repair) under a microscope for much less than a full screen replacement. If the OLED panel itself is burnt, we provide instant 100% genuine screen replacements.",
  },
  {
    q: "Will my iPhone 13 still show 'Important Display Message' after your replacement?",
    a: "No! Unlike standard independent kiosks, WeFixers utilizes professional EPROM developers (like the JC-ID series) to extract the unique factory security key from your original iPhone 13 display's chip and write it directly to the replacement screen. This bypasses Apple's 'unverified screen' warning and completely preserves TrueTone functionality.",
  },
  {
    q: "Where in Dubai do you provide on-site iPhone 13 screen repairs?",
    a: "We operate a fleet of customized mobile laboratory vans equipped with clean-bench HEPA filters and professional tool arrays. We repair your iPhone 13 right inside our vehicle parked at your residence or office in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha, and Arabian Ranches. No-callout fees, same-day service.",
  },
  {
    q: "What screen quality do you use for an iPhone 13 screen replacement with WeFixers?",
    a: "We only fit high quality screens on all iPhone 13 series repairs — genuine OEM replacements with precise color accuracy and full touch responsiveness. If you notice any touch latency, backlight anomalies, or software lag, our technician will visit you and address it promptly.",
  },
  {
    q: "Can I replace just the glass if my iPhone 13 screen still displays correctly?",
    a: "Yes! If your OLED panel displays perfect colors and has no lines, but the outer glass is severely cracked, we can perform a Refurbished Original Glass glass-only fusing. This process utilizes our liquid optical clear adhesive (LOCA) under high temperature inside vacuum chambers to keep your original Apple OLED panel intact while saving you up to 30% of the cost.",
  },
];
