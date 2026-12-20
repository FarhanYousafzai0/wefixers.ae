import type { ModelContent, ModelVariant } from "@/components/models/types";
import type { ModelId } from "@/lib/routes";

export interface BatteryVariant extends ModelVariant {
  tabLabel: string;
  capacityLabel: string;
  capacity: string;
  /** Rated video playback endurance. */
  talk: string;
}

export interface BatteryModelContent extends ModelContent {
  variants: BatteryVariant[];
  selectorSub: string;
  warningIntro: string;
}

const batteryIncludes = (series: string) => [
  `Genuine 0-cycle ${series} battery cell`,
  'Cycle count reset — no "Service" warning',
  "IP68 waterproof gasket restored",
  "Free 34-point battery health diagnostics",
];

const iphone13: BatteryModelContent = {
  id: "iphone13",
  seriesName: "iPhone 13",
  heroBadge: "iPhone 13 Battery Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    'Doorstep iPhone 13 battery replacement & change across Dubai — 13 Pro, 13 Pro Max & 13 Mini. We fit genuine 0-cycle cells in 20 minutes, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.',
  qualityCheckpoints: batteryIncludes("iPhone 13"),
  variants: [
    {
      key: "promax",
      tabLabel: "13 Pro Max",
      capacityLabel: "4,352 mAh",
      name: "iPhone 13 Pro Max Battery Replacement",
      capacity: "4,352 mAh",
      talk: "Up to 28 hrs video playback",
      commonIssue: "Health drop after 500+ cycles, slow charging, or shutdowns in cold A/C rooms.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "pro",
      tabLabel: "13 Pro",
      capacityLabel: "3,095 mAh",
      name: "iPhone 13 Pro Battery Replacement",
      capacity: "3,095 mAh",
      talk: "Up to 22 hrs video playback",
      commonIssue: 'ProMotion drain, throttled performance, or a "Service" battery recommendation.',
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 13",
      capacityLabel: "3,240 mAh",
      name: "iPhone 13 Battery Replacement",
      capacity: "3,240 mAh",
      talk: "Up to 19 hrs video playback",
      commonIssue: "Fast drain by midday, sudden percentage jumps, or overheating while charging.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "mini",
      tabLabel: "13 Mini",
      capacityLabel: "2,406 mAh",
      name: "iPhone 13 Mini Battery Replacement",
      capacity: "2,406 mAh",
      talk: "Up to 17 hrs video playback",
      commonIssue: "The compact cell ages fastest — early health loss and unexpected shutdowns.",
      estimatedTime: "20 - 25 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 13 model to see its original factory battery capacity, the most common failure, and honest, transparent Dubai pricing on a genuine battery change with WeFixers.",
  warningIntro:
    "If your iPhone 13 shows any of these symptoms, it is time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we will confirm your exact Battery Health on the spot.",
  seoSectionHeading: "iPhone 13 Battery Replacement Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'A genuine iPhone 13 battery replacement is far more than swapping a cell. Apple cryptographically pairs every iPhone 13 battery to the logic board, so an unauthorised battery change instantly triggers a "Service" warning and hides your true Battery Health. WeFixers re-codes the genuine data chip, resets the cycle count to zero and restores 100% maximum capacity.',
    "Dubai's heat accelerates lithium-ion ageing, which is why so many residents search for an iphone 13 battery replacement near me after 18–24 months. Our mobile labs fit only premium and genuine 0-cycle cells — never cheap low-capacity copies — so your iPhone 13 lasts a full day and runs without performance throttling again.",
  ],
  seoCards: [
    {
      title: "1. iPhone 13 Battery Replacement Near Me in Dubai",
      body: "Searched **iphone 13 battery replacement near me**? Our doorstep mobile lab brings a genuine **iphone 13 battery change** to your home or office across Dubai, finishing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 13 Pro & Pro Max Battery Replacement",
      body: "The big 4,352 mAh Pro Max cell needs careful handling. Our **iphone 13 pro max battery replacement** uses genuine cells and full re-coding to preserve ProMotion efficiency and remove any battery warning.",
    },
    {
      title: "3. Swollen iPhone 13 Battery Change in Dubai",
      body: "A swollen cell is dangerous. Our urgent same-day **swollen iphone 13 battery** removal uses fire-safe tools, fits a sealed new cell, and restores your IP68 waterproof gasket.",
    },
    {
      title: '4. iPhone 13 Battery Health Reset & "Service" Fix',
      body: 'Stuck on a "Service" message? Our **iphone 13 battery health** re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks cannot do.',
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 13 Battery Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your iPhone 13 Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change.",
    badge: "iPhone 13 Battery Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 13 battery replacement cost in Dubai, and how long does it take?",
      a: "Pricing depends on your exact iPhone 13 model and the cell tier (premium vs. genuine 0-cycle original). Most swaps are completed in 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
    },
    {
      q: 'Will my iPhone 13 Battery Health show 100% and remove the "Service" message?',
      a: 'Yes. We fit brand-new 0-cycle cells and use professional battery programmers to reset the cycle count and write the genuine data chip, restoring 100% maximum capacity and removing the "Service" / "Unknown Part" warning.',
    },
    {
      q: "Do you offer iPhone 13 battery replacement near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile vans bring the full iPhone 13 battery change to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 13 battery is swollen — is a battery change safe?",
      a: "A swollen battery is a safety hazard — stop charging it immediately. Our trained technicians safely discharge and remove swollen cells with fire-safe handling, fit a sealed new cell, and restore the IP68 gasket. Book an urgent same-day visit.",
    },
    {
      q: "Will replacing the iPhone 13 battery restore performance and waterproofing?",
      a: "Yes. A healthy new cell removes iOS throttling so your iPhone 13 runs at full speed and lasts a full day, and we replace the adhesive gasket to fully restore factory IP68 dust and water resistance.",
    },
  ],
  ctaHeading: "Restore All-Day iPhone 13 Battery Life Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 13 battery replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone14: BatteryModelContent = {
  id: "iphone14",
  seriesName: "iPhone 14",
  heroBadge: "iPhone 14 Battery Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    'Doorstep iPhone 14 battery replacement & change across Dubai — 14 Plus, 14 Pro & 14 Pro Max. We fit genuine 0-cycle cells in 20 minutes, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.',
  qualityCheckpoints: batteryIncludes("iPhone 14"),
  variants: [
    {
      key: "promax",
      tabLabel: "14 Pro Max",
      capacityLabel: "4,323 mAh",
      name: "iPhone 14 Pro Max Battery Replacement",
      capacity: "4,323 mAh",
      talk: "Up to 29 hrs video playback",
      commonIssue: "Always-On display drain, overheating on the charger, or shutdowns below 30%.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "pro",
      tabLabel: "14 Pro",
      capacityLabel: "3,200 mAh",
      name: "iPhone 14 Pro Battery Replacement",
      capacity: "3,200 mAh",
      talk: "Up to 23 hrs video playback",
      commonIssue: 'Fast drain from Always-On & ProMotion, or a "Service" battery recommendation.',
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "plus",
      tabLabel: "14 Plus",
      capacityLabel: "4,325 mAh",
      name: "iPhone 14 Plus Battery Replacement",
      capacity: "4,325 mAh",
      talk: "Up to 26 hrs video playback",
      commonIssue: "Gradual capacity loss on the large cell and slower charging over time.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 14",
      capacityLabel: "3,279 mAh",
      name: "iPhone 14 Battery Replacement",
      capacity: "3,279 mAh",
      talk: "Up to 20 hrs video playback",
      commonIssue: 'Sudden percentage jumps, midday drain, or the "Important Battery Message".',
      estimatedTime: "20 - 25 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 14 model to see its original factory battery capacity, the most common failure, and honest, transparent Dubai pricing on a genuine battery change with WeFixers.",
  warningIntro:
    "If your iPhone 14 shows any of these symptoms, it is time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we will confirm your exact Battery Health on the spot.",
  seoSectionHeading: "iPhone 14 Battery Replacement Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'A genuine iPhone 14 battery replacement is far more than swapping a cell. Apple cryptographically pairs every iPhone 14 battery to the logic board, so an unauthorised battery change instantly triggers a "Service" warning and hides your true Battery Health. WeFixers re-codes the genuine data chip, resets the cycle count to zero and restores 100% maximum capacity.',
    "Dubai's heat accelerates lithium-ion ageing, which is why so many residents search for an iphone 14 battery replacement near me after 18–24 months. Our mobile labs fit only premium and genuine 0-cycle cells, so your iPhone 14 lasts a full day and runs without performance throttling again.",
  ],
  seoCards: [
    {
      title: "1. iPhone 14 Battery Replacement Near Me in Dubai",
      body: "Searched **iphone 14 battery replacement near me**? Our doorstep mobile lab brings a genuine **iphone 14 battery change** to your home or office across Dubai, finishing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 14 Pro & Pro Max Battery Replacement",
      body: "The 4,323 mAh Pro Max cell with Always-On display needs careful handling. Our **iphone 14 pro max battery replacement** uses genuine cells and full re-coding to preserve fast charging and remove any battery warning.",
    },
    {
      title: "3. Swollen iPhone 14 Battery Change in Dubai",
      body: "A swollen cell is dangerous. Our urgent same-day **swollen iphone 14 battery** removal uses fire-safe tools, fits a sealed new cell, and restores your IP68 waterproof gasket.",
    },
    {
      title: '4. iPhone 14 Battery Health Reset & "Service" Fix',
      body: 'Stuck on a "Service" message? Our **iphone 14 battery health** re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks cannot do.',
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 14 Battery Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your iPhone 14 Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change.",
    badge: "iPhone 14 Battery Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 14 battery replacement cost in Dubai, and how long does it take?",
      a: "Pricing depends on your exact iPhone 14 model and the cell tier (premium vs. genuine 0-cycle original). Most swaps take 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
    },
    {
      q: 'Will my iPhone 14 Battery Health show 100% and remove the "Service" message?',
      a: 'Yes. We fit brand-new 0-cycle cells and use professional battery programmers to reset the cycle count and write the genuine data chip, restoring 100% maximum capacity and removing the "Service" / "Unknown Part" warning.',
    },
    {
      q: "Do you offer iPhone 14 battery replacement near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile vans bring the full iPhone 14 battery change to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 14 battery is swollen — is a battery change safe?",
      a: "A swollen battery is a safety hazard — stop charging it immediately. Our trained technicians safely discharge and remove swollen cells with fire-safe handling, fit a sealed new cell, and restore the IP68 gasket. Book an urgent same-day visit.",
    },
    {
      q: "Will replacing the iPhone 14 battery restore performance and waterproofing?",
      a: "Yes. A healthy new cell removes iOS throttling so your iPhone 14 runs at full speed and lasts a full day, and we replace the adhesive gasket to fully restore factory IP68 dust and water resistance.",
    },
  ],
  ctaHeading: "Restore All-Day iPhone 14 Battery Life Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 14 battery replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone15: BatteryModelContent = {
  id: "iphone15",
  seriesName: "iPhone 15",
  heroBadge: "iPhone 15 Battery Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    'Doorstep iPhone 15 battery replacement & change across Dubai — 15 Plus, 15 Pro & 15 Pro Max. We fit genuine 0-cycle cells in 20 minutes, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.',
  qualityCheckpoints: batteryIncludes("iPhone 15"),
  variants: [
    {
      key: "promax",
      tabLabel: "15 Pro Max",
      capacityLabel: "4,422 mAh",
      name: "iPhone 15 Pro Max Battery Replacement",
      capacity: "4,422 mAh",
      talk: "Up to 29 hrs video playback",
      commonIssue: "Titanium-model drain under heavy use, swelling, or shutdowns below 30%.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "pro",
      tabLabel: "15 Pro",
      capacityLabel: "3,274 mAh",
      name: "iPhone 15 Pro Battery Replacement",
      capacity: "3,274 mAh",
      talk: "Up to 23 hrs video playback",
      commonIssue: 'Fast drain from Always-On & USB-C fast charging, or a "Service" recommendation.',
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "plus",
      tabLabel: "15 Plus",
      capacityLabel: "4,383 mAh",
      name: "iPhone 15 Plus Battery Replacement",
      capacity: "4,383 mAh",
      talk: "Up to 26 hrs video playback",
      commonIssue: "Gradual capacity loss on the large cell and slower USB-C charging.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 15",
      capacityLabel: "3,349 mAh",
      name: "iPhone 15 Battery Replacement",
      capacity: "3,349 mAh",
      talk: "Up to 20 hrs video playback",
      commonIssue: "Midday drain, sudden percentage jumps, or overheating while charging.",
      estimatedTime: "20 - 25 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 15 model to see its original factory battery capacity, the most common failure, and honest, transparent Dubai pricing on a genuine battery change with WeFixers.",
  warningIntro:
    "If your iPhone 15 shows any of these symptoms, it is time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we will confirm your exact Battery Health on the spot.",
  seoSectionHeading: "iPhone 15 Battery Replacement Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'A genuine iPhone 15 battery replacement is far more than swapping a cell. Apple cryptographically pairs every iPhone 15 battery to the logic board, so an unauthorised battery change instantly triggers a "Service" warning and hides your true Battery Health. WeFixers re-codes the genuine data chip, resets the cycle count to zero and restores 100% maximum capacity.',
    "Dubai's heat accelerates lithium-ion ageing, which is why so many residents search for an iphone 15 battery replacement near me after 18–24 months. Our mobile labs fit only premium and genuine 0-cycle cells, so your iPhone 15 lasts a full day and runs without performance throttling again.",
  ],
  seoCards: [
    {
      title: "1. iPhone 15 Battery Replacement Near Me in Dubai",
      body: "Searched **iphone 15 battery replacement near me**? Our doorstep mobile lab brings a genuine **iphone 15 battery change** to your home or office across Dubai, finishing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 15 Pro & Pro Max Battery Replacement",
      body: "The titanium-framed 4,422 mAh Pro Max cell needs careful handling. Our **iphone 15 pro max battery replacement** uses genuine cells and full re-coding to preserve fast charging and remove any battery warning.",
    },
    {
      title: "3. Swollen iPhone 15 Battery Change in Dubai",
      body: "A swollen cell is dangerous. Our urgent same-day **swollen iphone 15 battery** removal uses fire-safe tools, fits a sealed new cell, and restores your IP68 waterproof gasket.",
    },
    {
      title: '4. iPhone 15 Battery Health Reset & "Service" Fix',
      body: 'Stuck on a "Service" message? Our **iphone 15 battery health** re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks cannot do.',
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 15 Battery Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your iPhone 15 Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change.",
    badge: "iPhone 15 Battery Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 15 battery replacement cost in Dubai, and how long does it take?",
      a: "Pricing depends on your exact iPhone 15 model and the cell tier (premium vs. genuine 0-cycle original). Most swaps take 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
    },
    {
      q: 'Will my iPhone 15 Battery Health show 100% and remove the "Service" message?',
      a: 'Yes. We fit brand-new 0-cycle cells and use professional battery programmers to reset the cycle count and write the genuine data chip, restoring 100% maximum capacity and removing the "Service" / "Unknown Part" warning.',
    },
    {
      q: "Do you offer iPhone 15 battery replacement near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile vans bring the full iPhone 15 battery change to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 15 battery is swollen — is a battery change safe?",
      a: "A swollen battery is a safety hazard — stop charging it immediately. Our trained technicians safely discharge and remove swollen cells with fire-safe handling, fit a sealed new cell, and restore the IP68 gasket. Book an urgent same-day visit.",
    },
    {
      q: "Will replacing the iPhone 15 battery restore performance and waterproofing?",
      a: "Yes. A healthy new cell removes iOS throttling so your iPhone 15 runs at full speed and lasts a full day, and we replace the adhesive gasket to fully restore factory IP68 dust and water resistance.",
    },
  ],
  ctaHeading: "Restore All-Day iPhone 15 Battery Life Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 15 battery replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone16: BatteryModelContent = {
  id: "iphone16",
  seriesName: "iPhone 16",
  heroBadge: "iPhone 16 Battery Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    'Doorstep iPhone 16 battery replacement & change across Dubai — 16 Plus, 16 Pro & 16 Pro Max. We fit genuine 0-cycle cells in 20 minutes, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.',
  qualityCheckpoints: batteryIncludes("iPhone 16"),
  variants: [
    {
      key: "promax",
      tabLabel: "16 Pro Max",
      capacityLabel: "4,685 mAh",
      name: "iPhone 16 Pro Max Battery Replacement",
      capacity: "4,685 mAh",
      talk: "Up to 33 hrs video playback",
      commonIssue: "Heavy 120Hz / Apple Intelligence drain, overheating, or shutdowns below 30%.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "pro",
      tabLabel: "16 Pro",
      capacityLabel: "3,582 mAh",
      name: "iPhone 16 Pro Battery Replacement",
      capacity: "3,582 mAh",
      talk: "Up to 27 hrs video playback",
      commonIssue: 'Fast drain from Always-On & AI features, or a "Service" battery recommendation.',
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "plus",
      tabLabel: "16 Plus",
      capacityLabel: "4,674 mAh",
      name: "iPhone 16 Plus Battery Replacement",
      capacity: "4,674 mAh",
      talk: "Up to 27 hrs video playback",
      commonIssue: "Gradual capacity loss on the large cell and slower charging over time.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 16",
      capacityLabel: "3,561 mAh",
      name: "iPhone 16 Battery Replacement",
      capacity: "3,561 mAh",
      talk: "Up to 22 hrs video playback",
      commonIssue: "Midday drain, sudden percentage jumps, or overheating in Dubai heat.",
      estimatedTime: "20 - 25 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 16 model to see its original factory battery capacity, the most common failure, and honest, transparent Dubai pricing on a genuine battery change with WeFixers.",
  warningIntro:
    "If your iPhone 16 shows any of these symptoms, it is time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we will confirm your exact Battery Health on the spot.",
  seoSectionHeading: "iPhone 16 Battery Replacement Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'A genuine iPhone 16 battery replacement is far more than swapping a cell. Apple cryptographically pairs every iPhone 16 battery (now in metal-shell cells on Pro) to the logic board, so an unauthorised battery change instantly triggers a "Service" warning and hides your true Battery Health. WeFixers re-codes the genuine data chip, resets the cycle count and restores 100% maximum capacity.',
    "Dubai's heat accelerates lithium-ion ageing, which is why so many residents search for an iphone 16 battery replacement near me after just over a year of heavy AI and 120Hz use. Our mobile labs fit only premium and genuine 0-cycle cells, so your iPhone 16 lasts a full day without performance throttling.",
  ],
  seoCards: [
    {
      title: "1. iPhone 16 Battery Replacement Near Me in Dubai",
      body: "Searched **iphone 16 battery replacement near me**? Our doorstep mobile lab brings a genuine **iphone 16 battery change** to your home or office across Dubai, finishing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 16 Pro & Pro Max Battery Replacement",
      body: "The 4,685 mAh metal-shell Pro Max cell needs specialist handling. Our **iphone 16 pro max battery replacement** uses genuine cells and full re-coding to preserve fast charging and remove any battery warning.",
    },
    {
      title: "3. Swollen iPhone 16 Battery Change in Dubai",
      body: "A swollen cell is dangerous. Our urgent same-day **swollen iphone 16 battery** removal uses fire-safe tools, fits a sealed new cell, and restores your IP68 waterproof gasket.",
    },
    {
      title: '4. iPhone 16 Battery Health Reset & "Service" Fix',
      body: 'Stuck on a "Service" message? Our **iphone 16 battery health** re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks cannot do.',
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 16 Battery Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your iPhone 16 Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change.",
    badge: "iPhone 16 Battery Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 16 battery replacement cost in Dubai, and how long does it take?",
      a: "Pricing depends on your exact iPhone 16 model and the cell tier (premium vs. genuine 0-cycle original). Most swaps take 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
    },
    {
      q: 'Will my iPhone 16 Battery Health show 100% and remove the "Service" message?',
      a: 'Yes. We fit brand-new 0-cycle cells and use professional battery programmers to reset the cycle count and write the genuine data chip, restoring 100% maximum capacity and removing the "Service" / "Unknown Part" warning.',
    },
    {
      q: "Do you offer iPhone 16 battery replacement near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile vans bring the full iPhone 16 battery change to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "My iPhone 16 battery is swollen — is a battery change safe?",
      a: "A swollen battery is a safety hazard — stop charging it immediately. Our trained technicians safely discharge and remove swollen cells with fire-safe handling, fit a sealed new cell, and restore the IP68 gasket. Book an urgent same-day visit.",
    },
    {
      q: "Will replacing the iPhone 16 battery restore performance and waterproofing?",
      a: "Yes. A healthy new cell removes iOS throttling so your iPhone 16 runs at full speed and lasts a full day, and we replace the adhesive gasket to fully restore factory IP68 dust and water resistance.",
    },
  ],
  ctaHeading: "Restore All-Day iPhone 16 Battery Life Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 16 battery replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

const iphone17: BatteryModelContent = {
  id: "iphone17",
  seriesName: "iPhone 17",
  heroBadge: "iPhone 17 Battery Experts",
  heroLocations: "Dubai Marina, Jumeirah & Downtown",
  heroSubtext:
    'Doorstep iPhone 17 battery replacement & change across Dubai — 17 Air, 17 Pro & 17 Pro Max. We fit genuine 0-cycle cells in 20 minutes, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.',
  qualityCheckpoints: batteryIncludes("iPhone 17"),
  variants: [
    {
      key: "promax",
      tabLabel: "17 Pro Max",
      capacityLabel: "≈ 5,000 mAh",
      name: "iPhone 17 Pro Max Battery Replacement",
      capacity: "≈ 5,000 mAh",
      talk: "Up to 39 hrs video playback",
      commonIssue: "Heavy 120Hz / 5G / AI drain, overheating in Dubai heat, or shutdowns below 30%.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "pro",
      tabLabel: "17 Pro",
      capacityLabel: "≈ 4,250 mAh",
      name: "iPhone 17 Pro Battery Replacement",
      capacity: "≈ 4,250 mAh",
      talk: "Up to 31 hrs video playback",
      commonIssue: 'Fast drain from Always-On & AI features, or an early "Service" recommendation.',
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "air",
      tabLabel: "17 Air",
      capacityLabel: "≈ 3,000 mAh",
      name: "iPhone 17 Air Battery Replacement",
      capacity: "≈ 3,000 mAh",
      talk: "Up to 27 hrs video playback",
      commonIssue: "The ultra-thin cell ages faster — early health loss; needs delicate, precise removal.",
      estimatedTime: "20 - 25 Minutes",
    },
    {
      key: "standard",
      tabLabel: "iPhone 17",
      capacityLabel: "≈ 3,700 mAh",
      name: "iPhone 17 Battery Replacement",
      capacity: "≈ 3,700 mAh",
      talk: "Up to 30 hrs video playback",
      commonIssue: "Midday drain, sudden percentage jumps, or overheating while fast charging.",
      estimatedTime: "20 - 25 Minutes",
    },
  ],
  defaultVariantKey: "promax",
  selectorSub:
    "Choose your exact iPhone 17 model — including the ultra-thin iPhone 17 Air — to see its battery capacity, the most common failure, and honest, transparent Dubai pricing on a genuine battery change with WeFixers.",
  warningIntro:
    "If your iPhone 17 shows any of these symptoms, it is time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we will confirm your exact Battery Health on the spot.",
  seoSectionHeading: "iPhone 17 Battery Replacement Near Me — Dubai Standards & Calibration",
  seoIntroParagraphs: [
    'A genuine iPhone 17 battery replacement is far more than swapping a cell. Apple cryptographically pairs every iPhone 17 battery to the logic board, so an unauthorised battery change instantly triggers a "Service" warning and hides your true Battery Health. WeFixers re-codes the genuine data chip, resets the cycle count and restores 100% maximum capacity.',
    "The ultra-thin iPhone 17 Air makes battery removal especially delicate, and Dubai's heat accelerates ageing on every model — so many owners already search for an iphone 17 battery replacement near me. Our mobile labs use precise low-temperature debonding and fit only premium and genuine 0-cycle cells for full-day life without throttling.",
  ],
  seoCards: [
    {
      title: "1. iPhone 17 Battery Replacement Near Me in Dubai",
      body: "Searched **iphone 17 battery replacement near me**? Our doorstep mobile lab brings a genuine **iphone 17 battery change** to your home or office across Dubai, finishing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    },
    {
      title: "2. iPhone 17 Pro & Pro Max Battery Replacement",
      body: "The large ≈5,000 mAh Pro Max cell needs specialist handling. Our **iphone 17 pro max battery replacement** uses genuine cells and full re-coding to preserve fast charging and remove any battery warning.",
    },
    {
      title: "3. iPhone 17 Air Battery Change (Ultra-Thin Safe)",
      body: "The ultra-thin Air demands extreme care. Our **iphone 17 air battery replacement** uses low-temperature debonding and custom jigs so the slim chassis is never bent during the battery change.",
    },
    {
      title: '4. iPhone 17 Battery Health Reset & "Service" Fix',
      body: 'Stuck on a "Service" message? Our **iphone 17 battery health** re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks cannot do.',
    },
  ],
  whyChoose: {
    title: "Why Dubai Chooses WeFixers for iPhone 17 Battery Replacement",
    subtitle:
      "Our trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your iPhone 17 Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change — including the ultra-thin Air.",
    badge: "iPhone 17 Battery Specialty Laboratory",
  },
  faqs: [
    {
      q: "How much does an iPhone 17 battery replacement cost in Dubai, and how long does it take?",
      a: "Pricing depends on your exact iPhone 17 model and the cell tier (premium vs. genuine 0-cycle original). Most swaps take 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
    },
    {
      q: "Can you replace the ultra-thin iPhone 17 Air battery safely?",
      a: "Yes. The iPhone 17 Air’s 5.6mm body makes battery removal delicate. We use low-temperature debonding, custom jigs and ESD-grounded tools so the slim chassis is never bent, then re-code the data chip and restore IP68 sealing.",
    },
    {
      q: 'Will my iPhone 17 Battery Health show 100% and remove the "Service" message?',
      a: 'Yes. We fit brand-new 0-cycle cells and use professional battery programmers to reset the cycle count and write the genuine data chip, restoring 100% maximum capacity and removing the "Service" / "Unknown Part" warning.',
    },
    {
      q: "Do you offer iPhone 17 battery replacement near me — at home or office?",
      a: "Absolutely. Our HEPA-filtered mobile vans bring the full iPhone 17 battery change to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches — same-day, with no call-out fee.",
    },
    {
      q: "Will replacing the iPhone 17 battery restore performance and waterproofing?",
      a: "Yes. A healthy new cell removes iOS throttling so your iPhone 17 runs at full speed and lasts a full day, and we replace the adhesive gasket to fully restore factory IP68 dust and water resistance.",
    },
  ],
  ctaHeading: "Restore All-Day iPhone 17 Battery Life Today",
  ctaSubtext:
    "Book your trained technician instantly. Genuine iPhone 17 battery replacement at your doorstep with Dubai's specialty repair team: WeFixers.",
};

export const batteryModels: Record<ModelId, BatteryModelContent> = { iphone13, iphone14, iphone15, iphone16, iphone17 };
