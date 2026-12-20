import type { ModelContent, ModelVariant } from "@/components/models/types";
import type { ModelId } from "@/lib/routes";

export interface CameraVariant extends ModelVariant {
  tabLabel: string;
  systemLabel: string;
  rear: string;
  front: string;
}

export interface CameraModelContent extends ModelContent {
  variants: CameraVariant[];
  selectorSub: string;
  warningIntro: string;
}

const cameraIncludes = (series: string) => [
  `Genuine OEM ${series} camera modules`,
  "Autofocus, OIS & Night mode restored",
  "Face ID-safe front camera transfer",
  "Dust-free clean-bench sensor install",
];

const iphone13: CameraModelContent = {
  id: "iphone13",
  seriesName: "iPhone 13",
  heroBadge: "iPhone 13 Camera Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Doorstep iPhone 13 camera replacement & repair across Dubai — 13 Pro, 13 Pro Max & 13 Mini. We fit genuine modules in 30 minutes, restore sensor-shift OIS, autofocus & Night mode, replace cracked lens glass, and keep Face ID intact — backed by a 1-year guarantee.",
  qualityCheckpoints: cameraIncludes("iPhone 13"),
  variants: [
    {
      key: "promax",
      tabLabel: "13 Pro Max",
      systemLabel: "12MP Triple",
      name: "iPhone 13 Pro Max Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto (LiDAR)",
      front: "12MP TrueDepth",
      commonIssue: "Cracked rear lens glass, shaking telephoto, or no focus after a drop.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabLabel: "13 Pro",
      systemLabel: "12MP Triple",
      name: "iPhone 13 Pro Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto (LiDAR)",
      front: "12MP TrueDepth",
      commonIssue: "Foggy ultra-wide, rattling OIS, or macro that will not focus.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 13",
      systemLabel: "12MP Dual",
      name: "iPhone 13 Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide (sensor-shift OIS)",
      front: "12MP TrueDepth",
      commonIssue: "Black camera preview, blurry shots, or cracked lens glass.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "mini",
      tabLabel: "13 Mini",
      systemLabel: "12MP Dual",
      name: "iPhone 13 Mini Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Compact module dust ingress, focus hunting, or shaking video.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 13 model to see its original camera system, the most common failure, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers.",
  warningIntro:
    "If your iPhone 13 camera shows any of these symptoms, it is time for a repair. Book a free doorstep diagnostic anywhere in Dubai and we will confirm the exact fault on the spot.",
  seoSectionHeading: "iPhone 13 Camera Repair Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    "An iPhone 13 camera replacement is delicate, multi-sensor surgery. The 13 Pro and Pro Max pack a triple 12MP system with LiDAR and sensor-shift OIS, all of which can be jarred loose by a single drop — cracking the lens glass, jamming autofocus, or leaving the camera shaking. WeFixers fits genuine modules and re-pairs them so every feature works.",
    "Dust ruins a clean camera, so we never do open-air repairs. Every iPhone 13 camera change happens inside our HEPA-filtered mobile cleanroom and is finished with a new IP68 gasket — which is why so many residents searching for an iphone 13 camera repair near me choose our doorstep service across Dubai.",
  ],
  seoCards: [
    {
      title: "1. iPhone 13 Camera Replacement Near Me in Dubai",
      body: "Searched **iphone 13 camera replacement near me**? Our doorstep mobile lab brings a genuine **iphone 13 camera repair** to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 13 Back / Rear Camera Replacement",
      body: "The main camera takes the hardest hits. Our **iphone 13 back camera replacement** swaps the full rear module with a genuine part, restoring sensor-shift OIS, Night mode and sharp autofocus.",
    },
    {
      title: "3. Cracked iPhone 13 Camera Lens Glass Replacement",
      body: "If the camera still works, choose our affordable **iphone 13 camera lens replacement** — we change only the shattered sapphire lens cover to stop dust and flare.",
    },
    {
      title: "4. iPhone 13 Front Camera Repair & Camera Not Focusing",
      body: "From black selfies to a **iphone 13 camera not focusing**, our **iphone 13 front camera repair** replaces the TrueDepth module while preserving Face ID.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 13 Camera Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine iPhone 13 camera modules, restore sensor-shift OIS, autofocus and Night mode, keep Face ID intact and re-seal to factory IP68 on every camera repair.",
    badge: "iPhone 13 Camera Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 13 camera replacement cost in Dubai, and how long does it take?",
      a: "It depends on whether you need the rear module, the front camera, or just the cracked lens glass. Most iPhone 13 camera repairs take about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
    },
    {
      q: "My iPhone 13 rear lens glass is cracked but photos work — can you replace just the glass?",
      a: "Yes. If the camera still functions, we perform a lens-only repair: we remove the shattered sapphire cover and fit a new one without replacing the whole module, stopping dust and flare for far less than a full camera change.",
    },
    {
      q: "Will Face ID still work after an iPhone 13 front camera replacement?",
      a: "Yes. The front TrueDepth camera shares the Face ID array. Our trained technicians carefully transfer and re-seat the original biometric components under microscopes, so Face ID keeps working after the repair.",
    },
    {
      q: "Do you offer iPhone 13 camera repair near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile labs bring the full iPhone 13 camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 13 camera is shaking and rattling — what causes that?",
      a: "That is failed sensor-shift OIS, usually after a drop. The stabiliser that steadies the lens has come loose, blurring photos and video. We replace the module with a genuine-grade part and the rattle and blur disappear.",
    },
  ],
  ctaHeading: "Capture Crystal-Clear iPhone 13 Photos Again Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 13 camera replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone14: CameraModelContent = {
  id: "iphone14",
  seriesName: "iPhone 14",
  heroBadge: "iPhone 14 Camera Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Doorstep iPhone 14 camera replacement & repair across Dubai — 14 Plus, 14 Pro & 14 Pro Max. We fit genuine modules in 30 minutes, restore the 48MP Pro sensor, OIS, autofocus & Night mode, replace cracked lens glass, and keep Face ID intact — backed by a 1-year guarantee.",
  qualityCheckpoints: cameraIncludes("iPhone 14"),
  variants: [
    {
      key: "promax",
      tabLabel: "14 Pro Max",
      systemLabel: "48MP Triple",
      name: "iPhone 14 Pro Max Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto (LiDAR)",
      front: "12MP TrueDepth",
      commonIssue: "Vibrating/blurry 48MP camera (OIS failure), black screen, or hunting autofocus.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabLabel: "14 Pro",
      systemLabel: "48MP Triple",
      name: "iPhone 14 Pro Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto (LiDAR)",
      front: "12MP TrueDepth",
      commonIssue: "Shaking telephoto, foggy ultra-wide, or cracked rear lens glass.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "plus",
      tabLabel: "14 Plus",
      systemLabel: "12MP Dual",
      name: "iPhone 14 Plus Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Black camera preview, blurry photos, or dust on the sensor.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 14",
      systemLabel: "12MP Dual",
      name: "iPhone 14 Camera Replacement",
      rear: "12MP Main + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Cracked lens glass, focus hunting, or shaking video.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 14 model to see its original camera system, the most common failure, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers.",
  warningIntro:
    "If your iPhone 14 camera shows any of these symptoms, it is time for a repair. Book a free doorstep diagnostic anywhere in Dubai and we will confirm the exact fault on the spot.",
  seoSectionHeading: "iPhone 14 Camera Repair Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    "An iPhone 14 camera replacement is delicate, multi-sensor surgery. The 14 Pro and Pro Max introduced a 48MP main sensor with a heavy stabilised lens, which a single drop can jar loose — cracking the lens glass, jamming autofocus, or leaving the camera shaking. WeFixers fits genuine modules and re-pairs them so every feature works.",
    "Dust ruins a clean camera, so we never do open-air repairs. Every iPhone 14 camera change happens inside our HEPA-filtered mobile cleanroom and is finished with a new IP68 gasket — which is why so many residents searching for an iphone 14 camera repair near me choose our doorstep service across Dubai.",
  ],
  seoCards: [
    {
      title: "1. iPhone 14 Camera Replacement Near Me in Dubai",
      body: "Searched **iphone 14 camera replacement near me**? Our doorstep mobile lab brings a genuine **iphone 14 camera repair** to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 14 Pro 48MP Back Camera Replacement",
      body: "The 48MP Pro main camera takes the hardest hits. Our **iphone 14 back camera replacement** swaps the full rear module with a genuine part, restoring OIS, Night mode and sharp autofocus.",
    },
    {
      title: "3. Cracked iPhone 14 Camera Lens Glass Replacement",
      body: "If the camera still works, choose our affordable **iphone 14 camera lens replacement** — we change only the shattered sapphire lens cover to stop dust and flare.",
    },
    {
      title: "4. iPhone 14 Front Camera Repair & Camera Not Focusing",
      body: "From black selfies to a **iphone 14 camera not focusing**, our **iphone 14 front camera repair** replaces the TrueDepth module while preserving Face ID.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 14 Camera Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine iPhone 14 camera modules, restore the 48MP sensor, OIS, autofocus and Night mode, keep Face ID intact and re-seal to factory IP68 on every camera repair.",
    badge: "iPhone 14 Camera Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 14 camera replacement cost in Dubai, and how long does it take?",
      a: "It depends on whether you need the rear module, the front camera, or just the cracked lens glass. Most iPhone 14 camera repairs take about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
    },
    {
      q: "My iPhone 14 rear lens glass is cracked but photos work — can you replace just the glass?",
      a: "Yes. If the camera still functions, we perform a lens-only repair: we remove the shattered sapphire cover and fit a new one without replacing the whole module, stopping dust and flare for far less than a full camera change.",
    },
    {
      q: "Will Face ID still work after an iPhone 14 front camera replacement?",
      a: "Yes. The front TrueDepth camera shares the Face ID array. Our trained technicians carefully transfer and re-seat the original biometric components under microscopes, so Face ID keeps working after the repair.",
    },
    {
      q: "Do you offer iPhone 14 camera repair near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile labs bring the full iPhone 14 camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 14 Pro camera is shaking and rattling — what causes that?",
      a: "That is failed OIS on the heavy 48MP lens, usually after a drop. The stabiliser coils have come loose, blurring photos and video. We replace the module with a genuine-grade part and the rattle and blur disappear.",
    },
  ],
  ctaHeading: "Capture Crystal-Clear iPhone 14 Photos Again Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 14 camera replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone15: CameraModelContent = {
  id: "iphone15",
  seriesName: "iPhone 15",
  heroBadge: "iPhone 15 Camera Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Doorstep iPhone 15 camera replacement & repair across Dubai — 15 Plus, 15 Pro & 15 Pro Max. We fit genuine modules in 30 minutes, restore the 48MP sensor & 5x tetraprism zoom, OIS & Night mode, replace cracked lens glass, and keep Face ID intact — backed by a 1-year guarantee.",
  qualityCheckpoints: cameraIncludes("iPhone 15"),
  variants: [
    {
      key: "promax",
      tabLabel: "15 Pro Max",
      systemLabel: "48MP Triple",
      name: "iPhone 15 Pro Max Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide + 12MP 5x Tetraprism Telephoto",
      front: "12MP TrueDepth",
      commonIssue: 'Tetraprism 5x zoom failure, shaking OIS, or "Unknown Part" camera message.',
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabLabel: "15 Pro",
      systemLabel: "48MP Triple",
      name: "iPhone 15 Pro Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto",
      front: "12MP TrueDepth",
      commonIssue: "Blurry/shaking photos (OIS), black preview, or cracked rear lens glass.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "plus",
      tabLabel: "15 Plus",
      systemLabel: "48MP Dual",
      name: "iPhone 15 Plus Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Black camera preview, hazy photos, or dust on the 48MP sensor.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 15",
      systemLabel: "48MP Dual",
      name: "iPhone 15 Camera Replacement",
      rear: "48MP Main + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Cracked lens glass, autofocus hunting, or shaking video.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 15 model to see its original camera system, the most common failure, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers.",
  warningIntro:
    "If your iPhone 15 camera shows any of these symptoms, it is time for a repair. Book a free doorstep diagnostic anywhere in Dubai and we will confirm the exact fault on the spot.",
  seoSectionHeading: "iPhone 15 Camera Repair Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'An iPhone 15 camera replacement is delicate, multi-sensor surgery. The 15 Pro Max debuted a 5x tetraprism periscope zoom alongside the 48MP main sensor, and on iPhone 15 an unauthorised camera swap can even show an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them so every lens and feature works.',
    "Dust ruins a clean camera, so we never do open-air repairs. Every iPhone 15 camera change happens inside our HEPA-filtered mobile cleanroom and is finished with a new IP68 gasket — which is why so many residents searching for an iphone 15 camera repair near me choose our doorstep service across Dubai.",
  ],
  seoCards: [
    {
      title: "1. iPhone 15 Camera Replacement Near Me in Dubai",
      body: "Searched **iphone 15 camera replacement near me**? Our doorstep mobile lab brings a genuine **iphone 15 camera repair** to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 15 Pro Max Tetraprism Back Camera Replacement",
      body: "The 5x tetraprism zoom is intricate. Our **iphone 15 pro max camera replacement** swaps the full rear module with a genuine part, restoring 5x optical zoom, OIS and Night mode.",
    },
    {
      title: "3. Cracked iPhone 15 Camera Lens Glass Replacement",
      body: "If the camera still works, choose our affordable **iphone 15 camera lens replacement** — we change only the shattered sapphire lens cover to stop dust and flare.",
    },
    {
      title: "4. iPhone 15 Front Camera Repair & Camera Not Focusing",
      body: "From black selfies to a **iphone 15 camera not focusing**, our **iphone 15 front camera repair** replaces the TrueDepth module while preserving Face ID.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 15 Camera Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine iPhone 15 camera modules, restore the 48MP sensor and 5x tetraprism zoom, OIS and Night mode, keep Face ID intact and re-seal to factory IP68 on every camera repair.",
    badge: "iPhone 15 Camera Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 15 camera replacement cost in Dubai, and how long does it take?",
      a: "It depends on whether you need the rear module, the front camera, or just the cracked lens glass. Most iPhone 15 camera repairs take about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
    },
    {
      q: 'Will I get an "Unknown Part" camera message after an iPhone 15 camera replacement?',
      a: 'Not with us. The iPhone 15 pairs the camera to the logic board, so an unauthorised swap can trigger an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them with professional tools, so no warning appears and every feature works.',
    },
    {
      q: "Will Face ID still work after an iPhone 15 front camera replacement?",
      a: "Yes. The front TrueDepth camera shares the Face ID array. Our trained technicians carefully transfer and re-seat the original biometric components under microscopes, so Face ID keeps working after the repair.",
    },
    {
      q: "Do you offer iPhone 15 camera repair near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile labs bring the full iPhone 15 camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 15 Pro Max 5x zoom stopped working — can you fix it?",
      a: "Yes. The 5x tetraprism periscope is intricate and fails after hard drops. We replace the rear module with a genuine-grade part, fully restoring 5x optical zoom, OIS and autofocus.",
    },
  ],
  ctaHeading: "Capture Crystal-Clear iPhone 15 Photos Again Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 15 camera replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone16: CameraModelContent = {
  id: "iphone16",
  seriesName: "iPhone 16",
  heroBadge: "iPhone 16 Camera Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Doorstep iPhone 16 camera replacement & repair across Dubai — 16 Plus, 16 Pro & 16 Pro Max. We fit genuine modules in 30 minutes, restore the 48MP Fusion system & 5x telephoto, fix Camera Control, OIS & Night mode, and keep Face ID intact — backed by a 1-year guarantee.",
  qualityCheckpoints: cameraIncludes("iPhone 16"),
  variants: [
    {
      key: "promax",
      tabLabel: "16 Pro Max",
      systemLabel: "48MP Triple",
      name: "iPhone 16 Pro Max Camera Replacement",
      rear: "48MP Fusion + 48MP Ultra-Wide + 12MP 5x Telephoto",
      front: "12MP TrueDepth",
      commonIssue: 'Camera Control faults, 5x telephoto failure, or "Unknown Part" camera message.',
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabLabel: "16 Pro",
      systemLabel: "48MP Triple",
      name: "iPhone 16 Pro Camera Replacement",
      rear: "48MP Fusion + 48MP Ultra-Wide + 12MP 5x Telephoto",
      front: "12MP TrueDepth",
      commonIssue: "Foggy lens, shaking OIS, or autofocus that will not lock.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "plus",
      tabLabel: "16 Plus",
      systemLabel: "48MP Dual",
      name: "iPhone 16 Plus Camera Replacement",
      rear: "48MP Fusion + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Black camera preview, hazy photos, or dust on the Fusion sensor.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 16",
      systemLabel: "48MP Dual",
      name: "iPhone 16 Camera Replacement",
      rear: "48MP Fusion + 12MP Ultra-Wide",
      front: "12MP TrueDepth",
      commonIssue: "Cracked lens glass, focus hunting, or Camera Control not responding.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 16 model to see its original camera system, the most common failure, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers.",
  warningIntro:
    "If your iPhone 16 camera shows any of these symptoms, it is time for a repair. Book a free doorstep diagnostic anywhere in Dubai and we will confirm the exact fault on the spot.",
  seoSectionHeading: "iPhone 16 Camera Repair Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'An iPhone 16 camera replacement is delicate, multi-sensor surgery. The 16 series adds the Camera Control button and a 48MP Fusion system with a 5x telephoto on Pro, and an unauthorised swap can show an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them so every lens, Camera Control and feature works.',
    "Dust ruins a clean camera, so we never do open-air repairs. Every iPhone 16 camera change happens inside our HEPA-filtered mobile cleanroom and is finished with a new IP68 gasket — which is why so many residents searching for an iphone 16 camera repair near me choose our doorstep service across Dubai.",
  ],
  seoCards: [
    {
      title: "1. iPhone 16 Camera Replacement Near Me in Dubai",
      body: "Searched **iphone 16 camera replacement near me**? Our doorstep mobile lab brings a genuine **iphone 16 camera repair** to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 16 Pro Max 48MP Fusion Back Camera Replacement",
      body: "The 48MP Fusion system with 5x zoom is intricate. Our **iphone 16 pro max camera replacement** swaps the full rear module with a genuine part, restoring 5x optical zoom, OIS and Night mode.",
    },
    {
      title: "3. Cracked iPhone 16 Camera Lens Glass Replacement",
      body: "If the camera still works, choose our affordable **iphone 16 camera lens replacement** — we change only the shattered sapphire lens cover to stop dust and flare.",
    },
    {
      title: "4. iPhone 16 Front Camera Repair & Camera Not Focusing",
      body: "From black selfies to a **iphone 16 camera not focusing**, our **iphone 16 front camera repair** replaces the TrueDepth module while preserving Face ID.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 16 Camera Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine iPhone 16 camera modules, restore the 48MP Fusion system and 5x zoom, Camera Control, OIS and Night mode, keep Face ID intact and re-seal to factory IP68.",
    badge: "iPhone 16 Camera Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 16 camera replacement cost in Dubai, and how long does it take?",
      a: "It depends on whether you need the rear module, the front camera, or just the cracked lens glass. Most iPhone 16 camera repairs take about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
    },
    {
      q: 'Will I get an "Unknown Part" camera message after an iPhone 16 camera replacement?',
      a: 'Not with us. The iPhone 16 pairs the camera to the logic board, so an unauthorised swap can trigger an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them with professional tools, so no warning appears and Camera Control keeps working.',
    },
    {
      q: "Will Face ID still work after an iPhone 16 front camera replacement?",
      a: "Yes. The front TrueDepth camera shares the Face ID array. Our trained technicians carefully transfer and re-seat the original biometric components under microscopes, so Face ID keeps working after the repair.",
    },
    {
      q: "Do you offer iPhone 16 camera repair near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile labs bring the full iPhone 16 camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 16 Pro 5x telephoto stopped working — can you fix it?",
      a: "Yes. The 5x telephoto periscope is intricate and fails after hard drops. We replace the rear module with a genuine-grade part, fully restoring 5x optical zoom, OIS and autofocus.",
    },
  ],
  ctaHeading: "Capture Crystal-Clear iPhone 16 Photos Again Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 16 camera replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone17: CameraModelContent = {
  id: "iphone17",
  seriesName: "iPhone 17",
  heroBadge: "iPhone 17 Camera Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    "Doorstep iPhone 17 camera replacement & repair across Dubai — 17 Air, 17 Pro & 17 Pro Max. We fit genuine modules in 30 minutes, restore the 48MP Fusion triple system, up to 8x telephoto, OIS & the 18MP front camera, and keep Face ID intact — backed by a 1-year guarantee.",
  qualityCheckpoints: cameraIncludes("iPhone 17"),
  variants: [
    {
      key: "promax",
      tabLabel: "17 Pro Max",
      systemLabel: "48MP Triple",
      name: "iPhone 17 Pro Max Camera Replacement",
      rear: "48MP Fusion + 48MP Ultra-Wide + 48MP Telephoto (up to 8x)",
      front: "18MP Center Stage",
      commonIssue: 'Telephoto rattle/shake, "Unknown Part" message, or blurry ultra-wide after a drop.',
      estimatedTime: "30 Minutes",
    },
    {
      key: "pro",
      tabLabel: "17 Pro",
      systemLabel: "48MP Triple",
      name: "iPhone 17 Pro Camera Replacement",
      rear: "48MP Fusion + 48MP Ultra-Wide + 48MP Telephoto",
      front: "18MP Center Stage",
      commonIssue: "Shaking telephoto, foggy ultra-wide, or autofocus that will not lock.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "air",
      tabLabel: "17 Air",
      systemLabel: "48MP Single",
      name: "iPhone 17 Air Camera Replacement",
      rear: "48MP Fusion (single rear camera)",
      front: "18MP Center Stage",
      commonIssue: "Ultra-thin body makes the camera delicate — cracked lens glass or black preview.",
      estimatedTime: "30 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 17",
      systemLabel: "48MP Dual",
      name: "iPhone 17 Camera Replacement",
      rear: "48MP Fusion + 48MP Ultra-Wide",
      front: "18MP Center Stage",
      commonIssue: "Cracked lens glass, focus hunting, or shaking video.",
      estimatedTime: "30 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 17 model — including the ultra-thin iPhone 17 Air — to see its camera system, the most common failure, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers.",
  warningIntro:
    "If your iPhone 17 camera shows any of these symptoms, it is time for a repair. Book a free doorstep diagnostic anywhere in Dubai and we will confirm the exact fault on the spot.",
  seoSectionHeading: "iPhone 17 Camera Repair Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    `An iPhone 17 camera replacement is delicate, multi-sensor surgery. Apple's newest lineup pairs a 48MP Fusion triple system with up to 8x telephoto and an 18MP front camera, and an unauthorised swap can show an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them so every lens and feature works.`,
    "The ultra-thin iPhone 17 Air makes camera removal especially delicate. We use low-temperature debonding and custom jigs inside our HEPA-filtered mobile cleanroom, finishing with a new IP68 gasket — which is why residents searching for an iphone 17 camera repair near me choose our doorstep service across Dubai.",
  ],
  seoCards: [
    {
      title: "1. iPhone 17 Camera Replacement Near Me in Dubai",
      body: "Searched **iphone 17 camera replacement near me**? Our doorstep mobile lab brings a genuine **iphone 17 camera repair** to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 17 Pro Max 8x Telephoto Back Camera Replacement",
      body: "The 48MP telephoto with up to 8x zoom is intricate. Our **iphone 17 pro max camera replacement** swaps the full rear module with a genuine part, restoring long-range zoom, OIS and Night mode.",
    },
    {
      title: "3. iPhone 17 Air Camera Repair (Ultra-Thin Safe)",
      body: "The ultra-thin Air demands extreme care. Our **iphone 17 air camera replacement** uses low-temperature debonding so the slim chassis is never bent during the **iphone 17 camera lens replacement**.",
    },
    {
      title: "4. iPhone 17 Front Camera Repair & Camera Not Focusing",
      body: "From black selfies to a **iphone 17 camera not focusing**, our **iphone 17 front camera repair** replaces the 18MP Center Stage module while preserving Face ID.",
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 17 Camera Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine iPhone 17 camera modules, restore the 48MP Fusion system, up to 8x telephoto, OIS and the 18MP front camera, keep Face ID intact and re-seal to factory IP68 — including the ultra-thin Air.",
    badge: "iPhone 17 Camera Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 17 camera replacement cost in Dubai, and how long does it take?",
      a: "It depends on whether you need the rear module, the front camera, or just the cracked lens glass. Most iPhone 17 camera repairs take about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
    },
    {
      q: "Can you repair the ultra-thin iPhone 17 Air camera safely?",
      a: "Yes. The iPhone 17 Air’s 5.6mm body makes camera removal delicate. We use low-temperature debonding, custom jigs and ESD-grounded tools so the slim chassis is never bent, then re-pair the module and restore IP68 sealing.",
    },
    {
      q: 'Will I get an "Unknown Part" camera message after an iPhone 17 camera replacement?',
      a: 'Not with us. The iPhone 17 pairs the camera to the logic board, so an unauthorised swap can trigger an "Unknown Part" message. WeFixers fits genuine modules and re-pairs them with professional tools, so no warning appears and every feature works.',
    },
    {
      q: "Do you offer iPhone 17 camera repair near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile labs bring the full iPhone 17 camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 17 Pro Max telephoto zoom stopped working — can you fix it?",
      a: "Yes. The 48MP telephoto with up to 8x zoom is intricate and fails after hard drops. We replace the rear module with a genuine-grade part, fully restoring long-range optical zoom, OIS and autofocus.",
    },
  ],
  ctaHeading: "Capture Crystal-Clear iPhone 17 Photos Again Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 17 camera replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

export const cameraModels: Record<ModelId, CameraModelContent> = { iphone13, iphone14, iphone15, iphone16, iphone17 };
