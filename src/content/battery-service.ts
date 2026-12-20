import { BatteryWarning, Gauge, Percent, Power, Thermometer, TrendingDown } from "@/components/ui/icons";
import type { IconCard, LocalTopic, PriceTier, SeriesSummary } from "@/components/services/hub/types";
import type { Faq } from "@/components/ui/FaqList";

export interface BatterySeries extends SeriesSummary {
  chemistry: string;
  models: { name: string; capacity: string; talk: string }[];
}

export const batterySeries: BatterySeries[] = [
  {
    id: "iphone17",
    title: "iPhone 17 Series",
    chemistry: "High-density Li-ion with adaptive fast-charge controller",
    commonIssue: 'Rapid Battery Health drop below 90% within months, or a "Service" recommendation after heavy 120Hz / 5G usage.',
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 17 Pro Max", capacity: "≈ 5,000 mAh", talk: "Up to 39 hrs video" },
      { name: "iPhone 17 Pro", capacity: "≈ 4,250 mAh", talk: "Up to 31 hrs video" },
      { name: "iPhone 17 Air", capacity: "≈ 3,000 mAh", talk: "Up to 27 hrs video" },
      { name: "iPhone 17", capacity: "≈ 3,700 mAh", talk: "Up to 30 hrs video" },
    ],
  },
  {
    id: "iphone16",
    title: "iPhone 16 Series",
    chemistry: "High-density Li-ion (metal-shell cells on Pro)",
    commonIssue: "Unexpected shutdowns in Dubai heat, throttled performance, or fast drain after iOS updates.",
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 16 Pro Max", capacity: "4,685 mAh", talk: "Up to 33 hrs video" },
      { name: "iPhone 16 Pro", capacity: "3,582 mAh", talk: "Up to 27 hrs video" },
      { name: "iPhone 16 Plus", capacity: "4,674 mAh", talk: "Up to 27 hrs video" },
      { name: "iPhone 16", capacity: "3,561 mAh", talk: "Up to 22 hrs video" },
    ],
  },
  {
    id: "iphone15",
    title: "iPhone 15 Series",
    chemistry: "Li-ion with USB-C charge management",
    commonIssue: "Battery Health stuck under 80%, swelling that lifts the screen, or shutdowns below 30%.",
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 15 Pro Max", capacity: "4,422 mAh", talk: "Up to 29 hrs video" },
      { name: "iPhone 15 Pro", capacity: "3,274 mAh", talk: "Up to 23 hrs video" },
      { name: "iPhone 15 Plus", capacity: "4,383 mAh", talk: "Up to 26 hrs video" },
      { name: "iPhone 15", capacity: "3,349 mAh", talk: "Up to 20 hrs video" },
    ],
  },
  {
    id: "iphone14",
    title: "iPhone 14 Series",
    chemistry: "Li-ion with optimized charging logic",
    commonIssue: 'Sudden percentage jumps, overheating while charging, or the "Important Battery Message".',
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 14 Pro Max", capacity: "4,323 mAh", talk: "Up to 29 hrs video" },
      { name: "iPhone 14 Pro", capacity: "3,200 mAh", talk: "Up to 23 hrs video" },
      { name: "iPhone 14 Plus", capacity: "4,325 mAh", talk: "Up to 26 hrs video" },
      { name: "iPhone 14", capacity: "3,279 mAh", talk: "Up to 20 hrs video" },
    ],
  },
  {
    id: "iphone13",
    title: "iPhone 13 Series",
    chemistry: "Li-ion (high-capacity L-shape cells)",
    commonIssue: "Degraded Battery Health after 500+ cycles, slow charging, or shutdowns in cold A/C rooms.",
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 13 Pro Max", capacity: "4,352 mAh", talk: "Up to 28 hrs video" },
      { name: "iPhone 13 Pro", capacity: "3,095 mAh", talk: "Up to 22 hrs video" },
      { name: "iPhone 13", capacity: "3,240 mAh", talk: "Up to 19 hrs video" },
      { name: "iPhone 13 Mini", capacity: "2,406 mAh", talk: "Up to 17 hrs video" },
    ],
  },
  {
    id: "iphone12",
    title: "iPhone 12 Series",
    chemistry: "Li-ion with MagSafe charge coil",
    commonIssue: "Battery Health near 80%, heavy drain on 5G, or rapid loss of charge overnight.",
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 12 Pro Max", capacity: "3,687 mAh", talk: "Up to 20 hrs video" },
      { name: "iPhone 12 Pro", capacity: "2,815 mAh", talk: "Up to 17 hrs video" },
      { name: "iPhone 12", capacity: "2,815 mAh", talk: "Up to 17 hrs video" },
      { name: "iPhone 12 Mini", capacity: "2,227 mAh", talk: "Up to 15 hrs video" },
    ],
  },
  {
    id: "iphone11",
    title: "iPhone 11 Series",
    chemistry: "Li-ion (legacy high-capacity cells)",
    commonIssue: "Worn cells below 80% health, unexpected shutdowns, and noticeably slower performance.",
    estimatedTime: "20 - 25 Minutes",
    models: [
      { name: "iPhone 11 Pro Max", capacity: "3,969 mAh", talk: "Up to 20 hrs video" },
      { name: "iPhone 11 Pro", capacity: "3,046 mAh", talk: "Up to 18 hrs video" },
      { name: "iPhone 11", capacity: "3,110 mAh", talk: "Up to 17 hrs video" },
      { name: "iPhone XR / XS", capacity: "2,942 / 2,658 mAh", talk: "Up to 16 hrs video" },
    ],
  },
];

export const batterySymptoms: IconCard[] = [
  {
    icon: Percent,
    title: "Battery Health Below 80%",
    desc: 'Settings → Battery shows "Service" or maximum capacity has dropped under 80% — your cell can no longer hold a full charge.',
  },
  {
    icon: Power,
    title: "Unexpected Shutdowns",
    desc: "Your iPhone dies at 30–40% or shuts off the instant you open the camera — a classic worn-battery voltage collapse.",
  },
  {
    icon: Thermometer,
    title: "Overheating While Charging",
    desc: "The phone gets uncomfortably hot on the charger — common and risky in Dubai's climate, and a sign the cell is failing.",
  },
  {
    icon: TrendingDown,
    title: "Drains Far Too Fast",
    desc: "You're reaching for a charger by midday, or the percentage plummets in big jumps from 60% to 20%.",
  },
  {
    icon: BatteryWarning,
    title: "Swelling / Lifted Screen",
    desc: "A swollen battery pushes the display or back glass outward — stop using it and book an urgent battery replacement.",
  },
  {
    icon: Gauge,
    title: "Performance Throttling",
    desc: "iOS has reduced peak performance to prevent shutdowns, so apps stutter and the phone feels sluggish.",
  },
];

export const batteryFaqs: Faq[] = [
  {
    q: "How much does an iPhone battery replacement cost in Dubai, and how long does it take?",
    a: "Pricing depends on your exact model and the cell tier you choose (premium high-capacity vs. genuine 0-cycle original). Most iPhone battery replacements are completed in just 20–25 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — no hidden fees, free call-out anywhere in Dubai.",
  },
  {
    q: 'Will my Battery Health show 100% and remove the "Service" message after the replacement?',
    a: 'Yes. We fit brand-new, 0-cycle cells and use professional battery programmers (JC-ID / battery re-coding) to reset the cycle count and write the genuine data chip. This restores your maximum capacity to 100% and removes the "Service" / "Unknown Part" battery warning in Settings.',
  },
  {
    q: "Do you offer iPhone battery replacement near me — at home or office?",
    a: 'Absolutely. Our HEPA-filtered mobile laboratory vans bring the full battery change service to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches. Search "iphone battery replacement near me" and we come to you — same-day, with no call-out fee.',
  },
  {
    q: "Is a battery change safe? My iPhone battery is swollen.",
    a: "A swollen battery is a safety hazard — stop charging it immediately. Our trained technicians safely discharge and remove swollen cells using ESD-grounded tools and fire-safe handling, then fit a new sealed cell and restore the IP68 waterproof gasket. Book an urgent same-day visit and do not puncture or bend the device.",
  },
  {
    q: "Will replacing the battery restore my original performance and waterproofing?",
    a: "Yes. A healthy new cell removes iOS performance throttling, so your iPhone runs at full speed again and lasts a full day. We also replace the adhesive perimeter gasket during every battery replacement, fully restoring your factory IP68 dust and water resistance.",
  },
  {
    q: "Do you use genuine batteries and what warranty do I get?",
    a: "We offer two transparent tiers: a premium high-capacity cell and a genuine original-capacity 0-cycle battery. Both are backed by a parts-and-labour warranty (up to 1 year on genuine cells). If you notice fast drain or any fault, our technician revisits and replaces the cell at no extra cost.",
  },
];

export const batteryChecklist = [
  "Genuine 0-cycle battery cells",
  'Cycle count reset — no "Service" warning',
  "IP68 waterproof gasket restored",
  "Free 34-point health diagnostics",
];

export const batteryPriceTiers: PriceTier[] = [
  { name: "Premium High-Capacity Cell", note: "Up to +10% capacity, fast warranty swap", tone: "blue" },
  { name: "Genuine Original 0-Cycle", note: '100% Battery Health, no "Service" warning', tone: "emerald", recommended: true },
];

export const batteryGuide = [
  'A modern iPhone battery replacement is far more than swapping a cell. Since iOS 14, Apple cryptographically pairs every battery to the logic board, so an unauthorised battery change instantly triggers a "Service" or "Unknown Part" warning and hides your true Battery Health. At WeFixers we use professional battery programmers to re-code the genuine data chip, resetting your cycle count to zero and restoring 100% maximum capacity.',
  `Dubai's heat is brutal on lithium-ion cells — high ambient temperatures accelerate chemical ageing, which is why so many residents search for an "iphone battery replacement near me" after just 18–24 months. Our mobile labs fit only premium and genuine 0-cycle cells, never cheap low-capacity copies, so your iPhone lasts a full day and runs without performance throttling again.`,
];

export const batteryTopics: LocalTopic[] = [
  {
    title: "1. iPhone Battery Replacement Near Me in Dubai",
    body: [
      "Searched ",
      { strong: "iphone battery replacement near me" },
      "? Our doorstep mobile lab brings a genuine ",
      { strong: "iphone battery change" },
      " to your home or office across Dubai, completing the swap and Battery Health reset in about 20 minutes with zero call-out fees.",
    ],
  },
  {
    title: "2. iPhone Pro & Pro Max Battery Replacement Service",
    body: [
      "The high-capacity cells in the Pro Max line demand careful handling. Our ",
      { strong: "iphone battery replacement" },
      " for Pro and Pro Max models uses metal-shell genuine cells and full re-coding to preserve fast charging and remove any battery warning.",
    ],
  },
  {
    title: "3. Swollen iPhone Battery Change in Dubai",
    body: [
      "A swollen cell is dangerous. Our urgent same-day ",
      { strong: "iphone battery change" },
      " safely discharges and removes the swollen battery with fire-safe tools, fits a sealed new cell, and restores your IP68 waterproof gasket.",
    ],
  },
  {
    title: '4. iPhone Battery Health Reset & "Service" Message Fix',
    body: [
      'Stuck on a "Service" battery message? Our ',
      { strong: "iphone battery health" },
      " re-coding writes the genuine data chip so Settings shows 100% maximum capacity again — something most local kiosks simply cannot do.",
    ],
  },
];
