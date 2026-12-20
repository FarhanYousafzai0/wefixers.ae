import type { ModelContent, ModelVariant } from "@/components/models/types";
import type { ModelId } from "@/lib/routes";

export interface ScreenVariant extends ModelVariant {
  tabSizeLabel: string;
  tabModelLabel: string;
  screenType: string;
  size: string;
  resolution: string;
  brightness: string;
  protection: string;
}

export interface ScreenModelContent extends ModelContent {
  variants: ScreenVariant[];
  variantSelectorSub: string;
}

const iphone14: ScreenModelContent = {
  id: "iphone14",
  seriesName: "iPhone 14",
  heroBadge: "iPhone 14 Series Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Same-day iPhone 14 screen replacement & LCD repair across Dubai — 14 Plus, 14 Pro & 14 Pro Max. We fix cracked screens at your doorstep in 25 minutes with high quality screens, keep TrueTone & Dynamic Island, and restore IP68 sealing.",
  qualityCheckpoints: [
    "Genuine OEM & Refurbished original glass",
    "JC-ID TrueTone cryptographic pairing",
    "Dynamic Island sensor-safe transfer (Pro)",
    "Dust-free clean-bench installation",
    "Free 34-point calibration diagnostics",
  ],
  variants: [
    {
      key: "standard",
      tabSizeLabel: '6.1" Display',
      tabModelLabel: "iPhone 14",
      name: "iPhone 14 Screen Replacement",
      screenType: "Super Retina XDR OLED",
      size: "6.1-inch (diagonal) all-screen OLED display",
      resolution: "2532-by-1170 pixel resolution at 460 ppi",
      brightness: "800 nits max (typical); 1,200 nits peak brightness (HDR)",
      protection: "Ceramic Shield front cover (tougher than any smartphone glass)",
      commonIssue: "Shattered top-glass layer, dead touch zones, or backlight bleeding after a drop.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "plus",
      tabSizeLabel: '6.7" Display',
      tabModelLabel: "14 Plus",
      name: "iPhone 14 Plus Screen Replacement",
      screenType: "Super Retina XDR OLED",
      size: "6.7-inch (diagonal) large-format OLED display",
      resolution: "2778-by-1284 pixel resolution at 458 ppi",
      brightness: "800 nits max (typical); 1,200 nits peak brightness (HDR)",
      protection: "Ceramic Shield front cover with reinforced corner lamination",
      commonIssue: "Large-panel hairline fractures spreading from corners, or pressure-mark blotches.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "pro",
      tabSizeLabel: '6.1" 120Hz',
      tabModelLabel: "14 Pro",
      name: "iPhone 14 Pro Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On",
      size: "6.1-inch LTPO OLED with Dynamic Island and 1Hz–120Hz adaptive refresh",
      resolution: "2556-by-1179 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield glass with secondary oleophobic coating",
      commonIssue: "Dynamic Island sensor faults, Always-On flicker, or 120Hz ghost-touch after impact.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "promax",
      tabSizeLabel: '6.7" 120Hz',
      tabModelLabel: "14 Pro Max",
      name: "iPhone 14 Pro Max Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On",
      size: "6.7-inch LTPO OLED with Dynamic Island and adaptive rates up to 120Hz",
      resolution: "2796-by-1290 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield front, custom liquid perimeter compression gaskets",
      commonIssue: "Sudden display blackouts, vertical lines of death, or deep corner structural cracks.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "pro",
  variantSelectorSub:
    "Choose your specific iPhone 14 model to see its individual hardware display specifications, factory glass properties, and honest, transparent Dubai pricing with WeFixers.",
  seoSectionHeading: "iPhone 14 Screen Replacement Near Me — Dubai LCD & OLED Standards",
  seoIntroParagraphs: [
    "Replacing an iPhone 14 series panel is no longer a simple modular swap. Since iOS 16, Apple uses cryptographic handshakes between the display IC and the logic board. Without an advanced EPROM recoding interface, TrueTone is disabled and you receive an 'Unknown Part' warning — which is exactly why an amateur iphone 14 screen repair in Dubai so often looks washed-out.",
    "The iPhone 14 Pro and 14 Pro Max also introduced the LTPO Dynamic Island backplane with Always-On display and ProMotion adaptive refresh between 1Hz and 120Hz. Low-grade replica panels cannot synchronise with the A16 graphics pipeline, causing frame skips, ghost scrolling and excessive battery drain. WeFixers only fits genuine-grade panels with full pairing.",
  ],
  seoCards: [
    {
      title: "1. iPhone 14 Screen & LCD Replacement Near Me in Dubai",
      body: "Whether you searched **iphone 14 screen replacement near me** or need a fast **iphone 14 lcd replacement**, our doorstep team performs precise cryptographic recalibration. A **cracked iphone 14 screen** is stripped of broken glass while preserving your original high-brightness OLED for perfect colour rendering.",
    },
    {
      title: "2. iPhone 14 Pro Max Screen Replacement Service in Dubai",
      body: "Looking for the premier **iphone 14 pro max screen replacement service in dubai**? The 6.7-inch Super Retina XDR with Dynamic Island needs specialist machinery. Our mobile workshops swap, program and laminate the display on-demand while protecting the 120Hz ProMotion fluid scroll and Always-On display.",
    },
    {
      title: "3. iPhone 14 Pro Screen Repair Dubai (Dynamic Island Safe)",
      body: "For expert **iphone 14 pro screen repair dubai**, our trained technicians safely transfer the Dynamic Island TrueDepth array under stereomicroscopes, keeping Face ID and the proximity sensors flawless after a **iphone 14 pro screen replacement near me** search turns into a same-day doorstep fix.",
    },
    {
      title: "4. iPhone 14 Plus Screen Replacement Cost",
      body: "Keep your **iphone 14 plus screen replacement cost** optimised with WeFixers. We use premium glass-only refusion on the 6.7-inch panel to save money while keeping your original Apple display and TrueTone handshake fully intact.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 14 Screen Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fully restore your original Super Retina XDR colour space, TrueTone calibration, Dynamic Island sensors and factory IP68 water-resistant seals.",
    badge: "iPhone 14 Specialty Laboratory",
  },
  faqs: [
    {
      q: "Will Dynamic Island and Always-On display still work after an iPhone 14 Pro screen replacement in Dubai?",
      a: "Yes. The Dynamic Island relies on the TrueDepth sensor cluster and the LTPO panel's controller. At WeFixers we transplant the original sensor array and write the factory display key with our JC-ID programmer, so Dynamic Island, Always-On display and Face ID all keep functioning exactly as before.",
    },
    {
      q: "Will my iPhone 14 still show the 'Important Display Message' / 'Unknown Part' warning?",
      a: "No. Unlike standard kiosks, WeFixers uses professional EPROM developers to extract the unique factory security key from your original iPhone 14 display chip and write it to the replacement screen. This removes the 'unverified screen' warning and fully preserves TrueTone.",
    },
    {
      q: "Where in Dubai do you provide on-site iPhone 14 screen repairs?",
      a: "We run a fleet of HEPA-filtered mobile laboratory vans. We repair your iPhone 14 right at your residence or office in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches. No call-out fees, same-day service.",
    },
    {
      q: "What screen quality do you use for an iPhone 14 screen replacement with WeFixers?",
      a: "All iPhone 14 series repairs use high quality screens — genuine OEM replacements with accurate colour and full touch responsiveness. Any touch latency or backlight anomaly and our technician revisits you to address it.",
    },
    {
      q: "Can I replace just the glass if my iPhone 14 screen still displays correctly?",
      a: "Yes. If your OLED shows perfect colours with no lines but the outer glass is cracked, we perform a Refurbished Original Glass fusing using LOCA adhesive in a vacuum chamber — keeping your original Apple OLED panel and saving up to 30% of the cost.",
    },
  ],
  ctaHeading: "Get Your iPhone 14 Screen Restored Today",
  ctaSubtext:
    "Book your trained technician instantly. On-site iPhone 14 screen replacement at your convenience with Dubai's specialty repair team: WeFixers.",
};

const iphone15: ScreenModelContent = {
  id: "iphone15",
  seriesName: "iPhone 15",
  heroBadge: "iPhone 15 Series Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Fast iPhone 15 screen replacement & OLED repair anywhere in Dubai — 15 Plus, 15 Pro & 15 Pro Max. Book a doorstep cracked-screen fix in 25 minutes with high quality screens, keeping TrueTone, Dynamic Island & ProMotion 120Hz.",
  qualityCheckpoints: [
    "Genuine OEM & Refurbished original glass",
    "JC-ID TrueTone cryptographic pairing",
    "Dynamic Island TrueDepth safe transfer",
    "Titanium-frame Pro panel alignment jigs",
    "Free 34-point calibration diagnostics",
  ],
  variants: [
    {
      key: "standard",
      tabSizeLabel: '6.1" Dyn-Island',
      tabModelLabel: "iPhone 15",
      name: "iPhone 15 Screen Replacement",
      screenType: "Super Retina XDR OLED with Dynamic Island",
      size: "6.1-inch (diagonal) OLED display with Dynamic Island",
      resolution: "2556-by-1179 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield front cover (latest-generation toughened glass)",
      commonIssue: "Cracked top glass, Dynamic Island touch dead-zones, or colour banding after impact.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "plus",
      tabSizeLabel: '6.7" Dyn-Island',
      tabModelLabel: "15 Plus",
      name: "iPhone 15 Plus Screen Replacement",
      screenType: "Super Retina XDR OLED with Dynamic Island",
      size: "6.7-inch (diagonal) large-format OLED with Dynamic Island",
      resolution: "2796-by-1290 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield front cover with reinforced corner lamination",
      commonIssue: "Wide-panel corner fractures, ghost touch, or uneven brightness patches.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "pro",
      tabSizeLabel: '6.1" 120Hz Ti',
      tabModelLabel: "15 Pro",
      name: "iPhone 15 Pro Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Titanium)",
      size: "6.1-inch LTPO OLED, Dynamic Island, 1Hz–120Hz adaptive refresh",
      resolution: "2556-by-1179 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield glass within a grade-5 titanium band",
      commonIssue: "Always-On flicker, 120Hz ghost-touch, or hairline cracks along the titanium edge.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "promax",
      tabSizeLabel: '6.7" 120Hz Ti',
      tabModelLabel: "15 Pro Max",
      name: "iPhone 15 Pro Max Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Titanium)",
      size: "6.7-inch LTPO OLED, Dynamic Island, adaptive rates up to 120Hz",
      resolution: "2796-by-1290 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak outdoor",
      protection: "Ceramic Shield front, titanium chassis, custom IP68 gaskets",
      commonIssue: "Display blackouts, vertical lines of death, or deep corner structural cracks.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "pro",
  variantSelectorSub:
    "Choose your specific iPhone 15 model to see its individual hardware display specifications, Dynamic Island details, and honest, transparent Dubai pricing with WeFixers.",
  seoSectionHeading: "iPhone 15 Screen Replacement Near Me — Dubai LCD & OLED Standards",
  seoIntroParagraphs: [
    "The iPhone 15 series brought Dynamic Island to every model and a USB-C controller tightly bonded to the display assembly. Apple's cryptographic display pairing is stricter than ever, so an unauthorised iphone 15 screen replacement in Dubai instantly disables TrueTone and flags an 'Unknown Part'. WeFixers' EPROM developers restore the original serial key on every repair.",
    "The iPhone 15 Pro and 15 Pro Max wrap an LTPO ProMotion panel inside a grade-5 titanium frame. The thinner bezels and bonded mid-frame demand precise alignment jigs — replica panels misalign the Dynamic Island and break Always-On display. Our mobile labs use factory-grade fixtures so the panel sits perfectly flush.",
  ],
  seoCards: [
    {
      title: "1. iPhone 15 Screen & LCD Replacement Near Me in Dubai",
      body: "Searched **iphone 15 screen replacement near me** or need a quick **iphone 15 lcd replacement**? Our doorstep engineers perform full cryptographic recalibration. A **cracked iphone 15 screen** is carefully delaminated while your original 2,000-nit OLED is preserved for perfect colour and brightness.",
    },
    {
      title: "2. iPhone 15 Pro Max Screen Replacement Service in Dubai",
      body: "Searching for the best **iphone 15 pro max screen replacement service in dubai**? The titanium-framed 6.7-inch ProMotion panel needs specialist tooling. Our mobile workshops program and laminate the display on-site while protecting the 120Hz scroll, Always-On display and Dynamic Island.",
    },
    {
      title: "3. iPhone 15 Pro Screen Repair Dubai (Titanium Edge Safe)",
      body: "For expert **iphone 15 pro screen repair dubai**, our trained technicians de-bond the panel from the titanium band without warping it, transfer the TrueDepth array, and re-seal to IP68 — turning your **iphone 15 pro screen replacement near me** search into a same-day doorstep service.",
    },
    {
      title: "4. iPhone 15 Plus Screen Replacement Cost",
      body: "Keep your **iphone 15 plus screen replacement cost** transparent with WeFixers. Our glass-only refusion on the 6.7-inch Dynamic Island panel saves money while keeping your genuine Apple OLED and TrueTone pairing fully intact.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 15 Screen Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fully restore your Super Retina XDR colour space, Dynamic Island sensors, TrueTone calibration and factory IP68 water-resistant seals on every iPhone 15.",
    badge: "iPhone 15 Specialty Laboratory",
  },
  faqs: [
    {
      q: "Does Dynamic Island still work after an iPhone 15 screen replacement in Dubai?",
      a: "Yes. Dynamic Island uses the TrueDepth sensor array bonded to the panel. We carefully transplant that array and pair the new display with our JC-ID programmer, so Dynamic Island, Face ID and the proximity sensors all keep working perfectly after the repair.",
    },
    {
      q: "Will my iPhone 15 still show the 'Unknown Part' / genuine-part warning?",
      a: "No. WeFixers extracts the factory display serial from your original iPhone 15 screen chip and writes it to the replacement using professional EPROM developers, completely removing the genuine-part warning and preserving TrueTone.",
    },
    {
      q: "Do you handle the titanium-framed iPhone 15 Pro and Pro Max?",
      a: "Absolutely. The Pro models bond the OLED to a grade-5 titanium mid-frame. We use factory-grade alignment jigs and controlled thermal debonding so the panel is removed and refitted perfectly flush, with full ProMotion 120Hz and Always-On restored.",
    },
    {
      q: "Where in Dubai do you provide on-site iPhone 15 screen repairs?",
      a: "Our HEPA-filtered mobile vans repair your iPhone 15 at your home or office in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fees.",
    },
    {
      q: "What screen quality do you use for an iPhone 15 screen replacement?",
      a: "Genuine OEM iPhone 15 screen replacements are high quality screens with accurate colour and full touch responsiveness. If you notice any touch lag, dead pixels or backlight issues, our technician revisits to address it.",
    },
  ],
  ctaHeading: "Get Your iPhone 15 Screen Restored Today",
  ctaSubtext:
    "Book your trained technician instantly. On-site iPhone 15 screen replacement at your convenience with Dubai's specialty repair team: WeFixers.",
};

const iphone16: ScreenModelContent = {
  id: "iphone16",
  seriesName: "iPhone 16",
  heroBadge: "iPhone 16 Series Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "On-demand iPhone 16 screen replacement & LCD repair across Dubai — 16 Plus, 16 Pro & 16 Pro Max. Get your cracked screen fixed at your doorstep in 25 minutes with high quality screens, preserved TrueTone & Camera Control.",
  qualityCheckpoints: [
    "Genuine OEM & Refurbished original glass",
    "JC-ID TrueTone cryptographic pairing",
    "Camera Control & Dynamic Island safe transfer",
    "Latest-gen Ceramic Shield handling protocol",
    "Free 34-point calibration diagnostics",
  ],
  variants: [
    {
      key: "standard",
      tabSizeLabel: '6.1" Display',
      tabModelLabel: "iPhone 16",
      name: "iPhone 16 Screen Replacement",
      screenType: "Super Retina XDR OLED with Dynamic Island",
      size: "6.1-inch (diagonal) OLED display with Dynamic Island",
      resolution: "2556-by-1179 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak; 1 nit minimum",
      protection: "Latest-generation Ceramic Shield (2x tougher than iPhone 15)",
      commonIssue: "Cracked glass near Camera Control, dead touch strips, or HDR colour banding.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "plus",
      tabSizeLabel: '6.7" Display',
      tabModelLabel: "16 Plus",
      name: "iPhone 16 Plus Screen Replacement",
      screenType: "Super Retina XDR OLED with Dynamic Island",
      size: "6.7-inch (diagonal) large-format OLED with Dynamic Island",
      resolution: "2796-by-1290 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak; 1 nit minimum",
      protection: "Latest-generation Ceramic Shield with reinforced corners",
      commonIssue: "Large-panel corner cracks, pressure blotches, or unresponsive Camera Control edge.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "pro",
      tabSizeLabel: '6.3" 120Hz',
      tabModelLabel: "16 Pro",
      name: "iPhone 16 Pro Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Titanium)",
      size: "6.3-inch LTPO OLED, thinner borders, 1Hz–120Hz adaptive refresh",
      resolution: "2622-by-1206 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak; 1 nit minimum",
      protection: "Ceramic Shield within a grade-5 titanium band, ultra-thin bezel",
      commonIssue: "Always-On flicker, 120Hz ghost-touch, or edge cracks along the slimmer 6.3″ border.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "promax",
      tabSizeLabel: '6.9" 120Hz',
      tabModelLabel: "16 Pro Max",
      name: "iPhone 16 Pro Max Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Titanium)",
      size: "6.9-inch LTPO OLED — the largest iPhone display ever, up to 120Hz",
      resolution: "2868-by-1320 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,600 nits HDR; 2,000 nits peak; 1 nit minimum",
      protection: "Ceramic Shield front, titanium chassis, custom IP68 gaskets",
      commonIssue: "Blackouts on the huge 6.9″ panel, vertical lines of death, or deep corner cracks.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "pro",
  variantSelectorSub:
    "Choose your specific iPhone 16 model to see its individual hardware display specifications, the new larger Pro panels, and honest, transparent Dubai pricing with WeFixers.",
  seoSectionHeading: "iPhone 16 Screen Replacement Near Me — Dubai LCD & OLED Standards",
  seoIntroParagraphs: [
    "The iPhone 16 series adds the new Camera Control sensor strip and the latest-generation Ceramic Shield, while the Pro models grow to 6.3″ and a record 6.9″. Apple's display pairing on the A18 chip is even tighter, so any unauthorised iphone 16 screen replacement in Dubai disables TrueTone and triggers a genuine-part warning unless the original serial key is restored — which WeFixers does on every job.",
    "iPhone 16 Pro and 16 Pro Max use LTPO ProMotion panels with 1Hz Always-On and razor-thin borders. The reduced bezel leaves almost no margin for error, so replica panels misalign Dynamic Island, break Always-On and crack easily. Our mobile labs use factory-grade jigs and dry-nitrogen cleaning for a flawless, dust-free refit.",
  ],
  seoCards: [
    {
      title: "1. iPhone 16 Screen & LCD Replacement Near Me in Dubai",
      body: "Whether you searched **iphone 16 screen replacement near me** or a same-day **iphone 16 lcd replacement**, our doorstep engineers perform full cryptographic recalibration. A **cracked iphone 16 screen** is delaminated carefully while your original 2,000-nit OLED is preserved for true colour and deep HDR.",
    },
    {
      title: "2. iPhone 16 Pro Max Screen Replacement Service in Dubai",
      body: "Want the best **iphone 16 pro max screen replacement service in dubai**? The record 6.9″ titanium ProMotion panel needs specialist tooling. Our mobile workshops program and laminate the display on-site while protecting 120Hz scroll, Always-On display, Dynamic Island and Camera Control.",
    },
    {
      title: "3. iPhone 16 Pro Screen Repair Dubai (6.3″ Slim-Bezel Safe)",
      body: "For expert **iphone 16 pro screen repair dubai**, our trained technicians handle the slim 6.3″ titanium-framed panel with factory jigs, transfer the TrueDepth array, and re-seal to IP68 — turning your **iphone 16 pro screen replacement near me** search into a same-day doorstep fix.",
    },
    {
      title: "4. iPhone 16 Plus Screen Replacement Cost",
      body: "Keep your **iphone 16 plus screen replacement cost** transparent with WeFixers. Glass-only refusion on the 6.7″ panel saves money while preserving your genuine Apple OLED, Dynamic Island and TrueTone pairing.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 16 Screen Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fully restore your Super Retina XDR colour space, Dynamic Island, Camera Control, TrueTone calibration and factory IP68 seals on every iPhone 16.",
    badge: "iPhone 16 Specialty Laboratory",
  },
  faqs: [
    {
      q: "Do Camera Control and Dynamic Island still work after an iPhone 16 screen replacement in Dubai?",
      a: "Yes. We carefully transfer the TrueDepth sensor array and keep the Camera Control flex intact, then pair the new display with our JC-ID programmer. Dynamic Island, Camera Control, Face ID and proximity sensors all keep working perfectly.",
    },
    {
      q: "Will my iPhone 16 show a genuine-part / 'Unknown Part' warning after repair?",
      a: "No. WeFixers reads the factory display serial from your original iPhone 16 screen chip and writes it to the replacement with professional EPROM developers, removing the warning and fully preserving TrueTone and HDR calibration.",
    },
    {
      q: "Can you repair the larger 6.3″ and 6.9″ iPhone 16 Pro panels?",
      a: "Yes. The 16 Pro (6.3″) and 16 Pro Max (6.9″) have ultra-thin titanium-bonded bezels. We use factory-grade alignment jigs and controlled thermal debonding for a perfectly flush refit with full ProMotion 120Hz and Always-On.",
    },
    {
      q: "Where in Dubai do you offer on-site iPhone 16 screen repairs?",
      a: "Our HEPA-filtered mobile vans repair your iPhone 16 at your home or office in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, no call-out fees.",
    },
    {
      q: "What screen quality do you use for an iPhone 16 screen replacement?",
      a: "Genuine OEM iPhone 16 screen replacements are high quality screens with accurate colour and full touch responsiveness. Any touch lag, dead pixel or backlight issue and our technician revisits to address it.",
    },
  ],
  ctaHeading: "Get Your iPhone 16 Screen Restored Today",
  ctaSubtext:
    "Book your trained technician instantly. On-site iPhone 16 screen replacement at your convenience with Dubai's specialty repair team: WeFixers.",
};

const iphone17: ScreenModelContent = {
  id: "iphone17",
  seriesName: "iPhone 17",
  heroBadge: "iPhone 17 Series Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Newest iPhone 17 screen replacement & OLED repair in Dubai — 17 Air, 17 Pro & 17 Pro Max. Doorstep cracked-screen fix in 25 minutes with high quality screens, ProMotion 120Hz & TrueTone preserved on Ceramic Shield 2 glass.",
  qualityCheckpoints: [
    "Genuine OEM & Refurbished original glass",
    "JC-ID TrueTone cryptographic pairing",
    "Ceramic Shield 2 anti-reflective handling",
    "Ultra-thin iPhone 17 Air alignment jigs",
    "Free 34-point calibration diagnostics",
  ],
  variants: [
    {
      key: "standard",
      tabSizeLabel: '6.3" 120Hz',
      tabModelLabel: "iPhone 17",
      name: "iPhone 17 Screen Replacement",
      screenType: "Super Retina XDR with ProMotion 120Hz & Always-On",
      size: "6.3-inch LTPO OLED — ProMotion now on the base model, 1Hz–120Hz",
      resolution: "2622-by-1206 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,800 nits HDR; up to 3,000 nits peak outdoor",
      protection: "Ceramic Shield 2 with anti-reflective coating (latest generation)",
      commonIssue: "Cracked Ceramic Shield 2 glass, 120Hz ghost-touch, or HDR colour banding.",
      estimatedTime: "25 - 30 Minutes",
    },
    {
      key: "air",
      tabSizeLabel: '6.5" Ultra-Thin',
      tabModelLabel: "17 Air",
      name: "iPhone 17 Air Screen Replacement",
      screenType: "Super Retina XDR with ProMotion 120Hz & Always-On",
      size: "6.5-inch LTPO OLED in the ultra-thin 5.6mm titanium chassis",
      resolution: "2736-by-1260 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,800 nits HDR; up to 3,000 nits peak outdoor",
      protection: "Ceramic Shield 2 front and back on an ultra-thin frame",
      commonIssue: "Flex/bend stress fractures on the ultra-thin body, edge cracks, or panel lift.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabSizeLabel: '6.3" 120Hz Pro',
      tabModelLabel: "17 Pro",
      name: "iPhone 17 Pro Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Pro)",
      size: "6.3-inch LTPO OLED with the brightest, most colour-accurate Pro panel",
      resolution: "2622-by-1206 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,800 nits HDR; up to 3,000 nits peak outdoor",
      protection: "Ceramic Shield 2 with anti-reflective, scratch-resistant coating",
      commonIssue: "Always-On flicker, 120Hz ghost-touch, or hairline cracks along the slim border.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "promax",
      tabSizeLabel: '6.9" 120Hz Pro',
      tabModelLabel: "17 Pro Max",
      name: "iPhone 17 Pro Max Screen Replacement",
      screenType: "Super Retina XDR with ProMotion & Always-On (Pro)",
      size: "6.9-inch LTPO OLED — the largest, brightest iPhone display, up to 120Hz",
      resolution: "2868-by-1320 pixel resolution at 460 ppi",
      brightness: "1,000 nits typical; 1,800 nits HDR; up to 3,000 nits peak outdoor",
      protection: "Ceramic Shield 2 front, reinforced chassis, custom IP68 gaskets",
      commonIssue: "Blackouts on the large 6.9″ panel, vertical lines of death, or deep corner cracks.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "pro",
  variantSelectorSub:
    "Choose your specific iPhone 17 model — including the new ultra-thin iPhone 17 Air — to see its hardware display specifications and honest, transparent Dubai pricing with WeFixers.",
  seoSectionHeading: "iPhone 17 Screen Replacement Near Me — Dubai LCD & OLED Standards",
  seoIntroParagraphs: [
    "The iPhone 17 series is Apple's newest lineup, bringing ProMotion 120Hz to every model, a brighter 3,000-nit panel and the new anti-reflective Ceramic Shield 2 glass. The A19 display pairing is the strictest yet, so any unauthorised iphone 17 screen replacement in Dubai instantly disables TrueTone and flags a genuine-part warning unless the factory serial key is restored — which WeFixers guarantees on every repair.",
    "The standout iPhone 17 Air packs a 6.5″ ProMotion panel into a 5.6mm ultra-thin titanium body, which makes its display the most delicate to service. We use bespoke alignment jigs, low-temperature debonding and pressure-controlled lamination so the slim chassis is never warped — keeping Always-On display, Face ID and IP68 sealing factory-perfect.",
  ],
  seoCards: [
    {
      title: "1. iPhone 17 Screen & LCD Replacement Near Me in Dubai",
      body: "Searched **iphone 17 screen replacement near me** or need an **iphone 17 lcd replacement**? Our doorstep engineers perform full cryptographic recalibration. A **cracked iphone 17 screen** is delaminated carefully while your original 3,000-nit OLED is preserved for stunning colour and outdoor brightness.",
    },
    {
      title: "2. iPhone 17 Pro Max Screen Replacement Service in Dubai",
      body: "Looking for the premier **iphone 17 pro max screen replacement service in dubai**? The 6.9″ ProMotion panel with Ceramic Shield 2 needs specialist tooling. Our mobile workshops program and laminate the display on-site while protecting 120Hz scroll, Always-On display and Dynamic Island.",
    },
    {
      title: "3. iPhone 17 Air Screen Repair Dubai (Ultra-Thin Safe)",
      body: "For expert **iphone 17 air screen repair dubai**, our trained technicians service the ultra-thin 5.6mm body with custom jigs and low-temperature debonding to avoid any flex — turning your **iphone 17 air screen replacement near me** search into a same-day doorstep fix.",
    },
    {
      title: "4. iPhone 17 Pro Screen Replacement Cost",
      body: "Keep your **iphone 17 pro screen replacement cost** transparent with WeFixers. We use premium genuine-grade panels and glass-only refusion where possible, preserving your original Apple OLED, ProMotion and TrueTone pairing while saving you money.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 17 Screen Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fully restore your Super Retina XDR colour space, ProMotion 120Hz, Ceramic Shield 2 brightness, TrueTone calibration and factory IP68 seals on every iPhone 17 — including the ultra-thin Air.",
    badge: "iPhone 17 Specialty Laboratory",
  },
  faqs: [
    {
      q: "Can you repair the ultra-thin iPhone 17 Air screen in Dubai?",
      a: "Yes. The iPhone 17 Air’s 5.6mm body makes its panel the most delicate to service. We use bespoke alignment jigs, low-temperature debonding and pressure-controlled lamination so the chassis never bends, restoring Always-On, Face ID and IP68 sealing perfectly.",
    },
    {
      q: "Will my iPhone 17 show a genuine-part warning or lose TrueTone after repair?",
      a: "No. WeFixers extracts the factory display serial from your original iPhone 17 screen chip and writes it to the replacement with professional EPROM developers, removing any genuine-part warning and fully preserving TrueTone and the 3,000-nit HDR calibration.",
    },
    {
      q: "Does ProMotion 120Hz survive an iPhone 17 screen replacement?",
      a: "Yes. Every iPhone 17 model uses an LTPO ProMotion panel. We fit only genuine-grade displays that synchronise with the A19 graphics pipeline, so 120Hz fluid scrolling, Always-On display and adaptive refresh all work exactly as from the factory.",
    },
    {
      q: "Where in Dubai do you provide on-site iPhone 17 screen repairs?",
      a: "Our HEPA-filtered mobile vans repair your iPhone 17 at your home or office in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fees.",
    },
    {
      q: "What screen quality do you use for an iPhone 17 screen replacement?",
      a: "Genuine OEM iPhone 17 screen replacements are high quality screens with accurate colour and full touch responsiveness. If you notice any touch lag, dead pixel or backlight anomaly, our technician revisits to address it.",
    },
  ],
  ctaHeading: "Get Your iPhone 17 Screen Restored Today",
  ctaSubtext:
    "Book your trained technician instantly. On-site iPhone 17 screen replacement at your convenience with Dubai's specialty repair team: WeFixers.",
};

/** The iPhone 13 screen page has its own template and content. */
export const screenModels: Partial<Record<ModelId, ScreenModelContent>> = { iphone14, iphone15, iphone16, iphone17 };
