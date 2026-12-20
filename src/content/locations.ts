import type { Faq } from "@/components/ui/FaqList";
import type { LocationId } from "@/lib/routes";

type Stat = { label: string; value: string };

export interface LocationContent {
  id: LocationId;
  areaName: string;
  shortName: string;
  heroBadge: string;
  heroHighlight: string;
  heroSubtext: string;
  responseTime: string;
  arrivalNote: string;
  coverage: string[];
  stats: Stat[];
  commonDamage: { title: string; desc: string }[];
  seoHeading: string;
  seoIntro: string[];
  /** `body` marks bold phrases with **double asterisks**. */
  seoCards: { title: string; body: string }[];
  faqs: Faq[];
  ctaHeading: string;
  ctaSubtext: string;
  /** Already URL-encoded Google Maps search query. */
  mapQuery: string;
  nearby: LocationId[];
}

/** Stats row: published service terms only, never business figures we cannot evidence. */
const serviceTerms = (arrival: string, highlight: Stat = { label: "Diagnostic", value: "Free" }): Stat[] => [
  { label: "Typical arrival", value: arrival },
  highlight,
  { label: "Guarantee", value: "1 Year" },
  { label: "Call-out fee", value: "AED 0" },
];

const marina: LocationContent = {
  id: "marina",
  areaName: "Dubai Marina",
  shortName: "Marina",
  heroBadge: "Dubai Marina Doorstep Lab",
  heroHighlight: "Dubai Marina & JBR",
  heroSubtext:
    "Our HEPA-filtered mobile repair van is stationed at Murjan 1, JBR — minutes from every Marina tower. We fix cracked screens, dying batteries and blurry cameras in your lobby, your apartment or your parking bay, usually within 25 minutes of your call.",
  responseTime: "20 – 30 minutes",
  arrivalNote:
    "We are physically based in JBR, so Marina is our fastest catchment in the whole city — most jobs are completed before your coffee goes cold.",
  coverage: [
    "Marina Promenade & Marina Walk",
    "Princess Tower, Marina 101 & Elite Residence",
    "Cayan Tower & Damac Heights",
    "Marina Gate 1, 2 & 3",
    "Sparkle Towers & Marina Star",
    "JBR Murjan, Sadaf, Bahar, Rimal & Shams",
    "Dubai Marina Mall & Pier 7",
    "Bluewaters Island & Ain Dubai",
  ],
  stats: serviceTerms("20 – 30 min"),
  commonDamage: [
    {
      title: "Poolside & Beach Water Ingress",
      desc: "Marina and JBR residents live between infinity pools and salt water, and phones end up in both. Salt is far more corrosive than chlorine — we run ultrasonic de-oxidation the same day to stop the board eating itself.",
    },
    {
      title: "Marble Lobby Drop Damage",
      desc: "Polished marble floors in Marina towers are unforgiving. A waist-height drop typically shatters the Ceramic Shield and kills a touch strip, which we replace with a paired OEM panel that keeps TrueTone.",
    },
    {
      title: "Balcony Heat Battery Swelling",
      desc: "Phones left charging on a west-facing Marina balcony cook at 45°C+. That accelerates cell degradation and causes swelling that lifts the display — a same-day battery job for safety.",
    },
    {
      title: "Sand & Lens Scratching",
      desc: "Fine JBR beach sand gets under camera lens glass and scratches it, leaving hazy, low-contrast photos. We swap the lens glass in a dust-free chamber and purge the module with dry nitrogen.",
    },
  ],
  seoHeading: "iPhone Repair Dubai Marina — Doorstep Service in Every Tower",
  seoIntro: [
    "If you searched iphone repair dubai marina or iphone screen repair near me from a Marina tower, you are inside our home catchment. WeFixers' mobile laboratory is based in Murjan 1, JBR, which means our technician is normally parked outside your building within half an hour — no driving to a mall kiosk in Barsha and leaving your phone with a stranger for three hours.",
    "Every Marina repair happens in front of you. The van carries paired OEM screens, 0-cycle batteries and camera modules for iPhone 13 through iPhone 17, plus JC-ID programmers so TrueTone, Face ID and Battery Health percentages survive the swap. Building security is no obstacle — give us your tower name and we handle the visitor access ourselves.",
  ],
  seoCards: [
    {
      title: "1. iPhone Screen Replacement in Dubai Marina",
      body: "A **cracked iphone screen in dubai marina** is fixed at your door in 25–30 minutes. We fit paired OEM OLED panels, restore the IP68 gasket and keep **TrueTone and Face ID** fully working — critical if you live in a tower with facial-recognition building apps.",
    },
    {
      title: "2. iPhone Battery Replacement Marina & JBR",
      body: 'Searching **iphone battery replacement dubai marina**? Balcony heat destroys cells fast here. We install genuine 0-cycle batteries that read **100% Battery Health** with no "Service" warning, in about 20 minutes on your kitchen counter.',
    },
    {
      title: "3. Water Damage Rescue from Marina Pools",
      body: "Dropped it in the pool or the Marina itself? **iphone water damage repair dubai marina** is our most urgent call-out. Do not charge it — we collect within the hour and run an ultrasonic board bath before corrosion becomes permanent.",
    },
    {
      title: "4. Camera Repair for JBR Beach Sand Damage",
      body: "Hazy photos after a beach day? **iphone camera repair dubai marina** covers scratched lens glass, dust-contaminated modules and failed OIS — all rebuilt in our HEPA-filtered van so no new specks get trapped inside.",
    },
  ],
  faqs: [
    {
      q: "How fast can you reach a Dubai Marina tower?",
      a: "Typically 20–30 minutes. Our lab van is based in Murjan 1, JBR, a few minutes from Marina Walk, so Marina and JBR are the fastest-served areas in our entire Dubai coverage map.",
    },
    {
      q: "Do you come inside the apartment or work in the lobby?",
      a: "Whichever you prefer. You can meet us in the lobby or the podium parking level, and we are equally happy to work at your dining table. The repair itself is done in front of you either way.",
    },
    {
      q: "Can you handle building access and visitor parking in the Marina?",
      a: "Yes. Tell us the tower and we register with security ourselves. We know the visitor parking rules for Marina Gate, Princess Tower, Cayan, Damac Heights and the JBR clusters, so there is no waiting around at the barrier.",
    },
    {
      q: "Is there an extra charge for doorstep service in Dubai Marina?",
      a: "No. There is no call-out fee, no parking surcharge and no minimum spend anywhere in Marina, JBR or Bluewaters. You pay exactly the same price as walking into a workshop.",
    },
    {
      q: "My iPhone went into the sea at JBR. Is it worth repairing?",
      a: "Often yes — but speed decides it. Salt water corrodes the logic board within hours. Switch it off, do not charge it, and call us immediately. The sooner the board is cleaned, the better its chances.",
    },
  ],
  ctaHeading: "Book an iPhone Repair in Dubai Marina Today",
  ctaSubtext:
    "Our JBR-based technician can be at your tower within half an hour with the parts already in the van. No call-out fee, no waiting, no leaving your phone behind.",
  mapQuery: "Dubai+Marina",
  nearby: ["jlt", "palm", "jumeirah"],
};

const jumeirah: LocationContent = {
  id: "jumeirah",
  areaName: "Jumeirah",
  shortName: "Jumeirah",
  heroBadge: "Jumeirah 1, 2 & 3 Villa Service",
  heroHighlight: "Jumeirah 1, 2 & 3",
  heroSubtext:
    "Villa-to-villa iPhone repair along Jumeirah Beach Road. Our mobile lab parks in your driveway and rebuilds screens, batteries and cameras on site in 20–30 minutes — ideal for families who cannot spend an afternoon in a mall.",
  responseTime: "25 – 40 minutes",
  arrivalNote:
    "We run a dedicated Jumeirah Beach Road loop between Umm Suqeim and Al Wasl, so villa call-outs slot into an existing route rather than a special trip.",
  coverage: [
    "Jumeirah 1, 2 & 3 villa communities",
    "Beach Road / Jumeirah Beach Road corridor",
    "Al Wasl Road & Al Manara",
    "Umm Suqeim 1, 2 & 3",
    "La Mer & Pearl Jumeira",
    "City Walk & Box Park",
    "Mercato Mall & Jumeirah Fishing Harbour",
    "Sunset Mall & Jumeirah Beach Park",
  ],
  stats: serviceTerms("25 – 40 min"),
  commonDamage: [
    {
      title: "Kids & Cracked Screens",
      desc: "Jumeirah is family territory, and the classic call is a child dropping an iPhone on villa tiling. We keep paired screens for iPhone 13–17 in the van so the whole family is back online in one visit.",
    },
    {
      title: "Sand-Filled Charging Ports",
      desc: "Beach Road living means compacted sand in the Lightning and USB-C ports until charging stops working. Very often this is a cleaning job, not a port replacement — we tell you honestly which one it is.",
    },
    {
      title: "Sun-Cooked Batteries",
      desc: "Phones left in a car in a villa driveway hit brutal cabin temperatures. Heat is the number one killer of lithium cells, and it shows up as sudden shutdowns at 40%.",
    },
    {
      title: "Salt Air Corrosion",
      desc: "Homes a street back from the beach see slow salt-air corrosion on speaker mesh, ports and internal shields. We clean and re-seal these during any repair at no extra cost.",
    },
  ],
  seoHeading: "iPhone Repair Jumeirah Dubai — Villa Doorstep Technicians",
  seoIntro: [
    "Searching iphone repair jumeirah or iphone screen replacement near me from a villa off Beach Road? WeFixers brings the workshop to your gate. There is no need to load the kids into the car and queue at Mercato — our technician arrives with a fully stocked mobile laboratory and completes most repairs in under half an hour in your driveway.",
    "We handle multiple family devices in a single visit, which suits busy Jumeirah households. Screens, batteries, cameras, charging ports and water damage are all serviced on site, with genuine paired parts and every original feature — TrueTone, Face ID, Battery Health — left intact.",
  ],
  seoCards: [
    {
      title: "1. iPhone Screen Replacement in Jumeirah",
      body: 'For a **cracked iphone screen jumeirah dubai** we come to the villa, replace the OLED with a paired OEM panel and re-seal the chassis to IP68 — with **TrueTone and Face ID preserved** and no "Unknown Part" warning afterwards.',
    },
    {
      title: "2. Family Multi-Device Repairs",
      body: "Booked one **iphone repair jumeirah** call-out and have three broken phones in the house? We service them all in the same visit. Multiple devices in one trip is no problem, and there is no extra call-out charge for any of them.",
    },
    {
      title: "3. Charging Port & Sand Cleaning",
      body: "If your **iphone is not charging in jumeirah**, sand compaction is the usual culprit. We diagnose free of charge and clean the port properly under magnification instead of upselling you an unnecessary flex replacement.",
    },
    {
      title: "4. Battery Replacement Along Beach Road",
      body: "**iphone battery replacement jumeirah** with genuine 0-cycle cells, restoring a true 100% Battery Health reading in around 20 minutes at your door — the fix for heat-degraded batteries that die at 40%.",
    },
  ],
  faqs: [
    {
      q: "Do you come to villas in Jumeirah 1, 2 and 3?",
      a: "Yes — all three, plus Umm Suqeim, Al Wasl, Al Manara, Pearl Jumeira and La Mer. We park in your driveway or on the street outside and work from the van, so nothing needs to come into your home.",
    },
    {
      q: "Can you repair several family iPhones in one visit?",
      a: "Absolutely. Tell us the models when you book so we load the right screens and batteries, and we will handle every device in a single call-out at no extra travel cost.",
    },
    {
      q: "How long does a Jumeirah villa call-out take?",
      a: "Our technician usually arrives within 25–40 minutes. A screen takes 25–30 minutes on site, a battery around 20 minutes, and a camera module about 30 minutes.",
    },
    {
      q: "My child cracked the screen but the phone still works. Should I wait?",
      a: "We would not recommend it. A cracked Ceramic Shield lets dust and humidity into the OLED layer and breaks the IP68 seal, so a cheap glass repair today can turn into a full display failure next month.",
    },
    {
      q: "Do you charge extra to travel to Jumeirah?",
      a: "No. Doorstep service anywhere in Jumeirah is free of call-out charges. The price you are quoted on the phone or WhatsApp is the price you pay at your door.",
    },
  ],
  ctaHeading: "Get Your iPhone Fixed at Your Jumeirah Villa",
  ctaSubtext:
    "One call and our mobile lab is in your driveway with the parts on board. Free diagnostics, no call-out fee, and every device in the house sorted in a single visit.",
  mapQuery: "Jumeirah+Dubai",
  nearby: ["downtown", "marina", "business-bay"],
};

const downtown: LocationContent = {
  id: "downtown",
  areaName: "Downtown Dubai",
  shortName: "Downtown",
  heroBadge: "Downtown & Burj Khalifa District",
  heroHighlight: "Downtown & Burj Khalifa",
  heroSubtext:
    "Office-hours iPhone repair across Downtown Dubai. We meet you at your building reception, your Dubai Mall parking level or your desk, and hand the phone back fully rebuilt inside your lunch break.",
  responseTime: "30 – 45 minutes",
  arrivalNote:
    "Downtown is a scheduled-slot area — book a 30-minute window and we time our arrival to it so you are never waiting in a lobby.",
  coverage: [
    "Burj Khalifa & Burj Views",
    "The Address Downtown, Dubai Mall & Fountain Views",
    "Boulevard Central, Plaza & Crescent",
    "Old Town, Souk Al Bahar & Manzil",
    "Emaar Square & Standpoint Towers",
    "Opera District & Act One Act Two",
    "DIFC & Sheikh Zayed Road offices",
    "World Trade Centre & Emirates Towers",
  ],
  stats: serviceTerms("30 – 45 min"),
  commonDamage: [
    {
      title: "Commuter Drop Damage",
      desc: "Downtown phones break on metro platforms, escalators and Boulevard pavements. Corner impacts are the classic signature — a hairline crack that spreads across the panel within days.",
    },
    {
      title: "Heavy-Use Battery Burnout",
      desc: "Business users run their iPhones flat twice a day, so cells here hit 80% health far sooner than average. That means throttling, shutdowns in meetings and a phone tied to a charger.",
    },
    {
      title: "Cracked Camera Glass",
      desc: "Face-down phones on café and boardroom tables scratch and shatter the rear camera glass, wrecking photo clarity long before the lens module itself fails.",
    },
    {
      title: "Charging Port Wear",
      desc: "Constant plugging in at desks, cars and hotel rooms wears out ports faster in Downtown than anywhere else. We test with a current meter before recommending a replacement.",
    },
  ],
  seoHeading: "iPhone Repair Downtown Dubai — Fixed Inside Your Lunch Break",
  seoIntro: [
    "You searched iphone repair downtown dubai from an office near Burj Khalifa, and the last thing you can afford is a two-day repair. WeFixers runs an appointment-based Downtown service: pick a 30-minute window, meet our technician at reception or in the parking level, and get a fully calibrated iPhone back before your next meeting.",
    "We support DIFC, Sheikh Zayed Road and the whole Boulevard ring with corporate invoicing available. Screens, batteries, cameras and diagnostics are handled in the van with paired OEM parts, so device-management profiles, Face ID and TrueTone all keep working exactly as your IT team expects.",
  ],
  seoCards: [
    {
      title: "1. Same-Day Screen Repair Near Burj Khalifa",
      body: "A **cracked iphone screen downtown dubai** is replaced at your building in 25–30 minutes with a paired OEM panel. **Face ID and TrueTone are preserved**, so corporate authentication apps keep working without a re-enrolment.",
    },
    {
      title: "2. Battery Replacement for Heavy Business Users",
      body: "If you need **iphone battery replacement downtown dubai** because your phone dies mid-afternoon, we fit genuine 0-cycle cells that restore a true 100% health reading — no more emergency power banks between meetings.",
    },
    {
      title: "3. Corporate & Bulk Device Repairs",
      body: "We service company fleets across DIFC and Emaar Square. Book several handsets on one visit for **iphone repair near burj khalifa**, with a single itemised invoice issued to your finance team.",
    },
    {
      title: "4. Camera & Lens Glass Repair Downtown",
      body: "**iphone camera repair downtown dubai** covers shattered rear lens glass, dust in the module and failed OIS. Rebuilt in a HEPA-filtered van so your photos come back clean, not hazy.",
    },
  ],
  faqs: [
    {
      q: "Can you repair my iPhone at my Downtown office?",
      a: "Yes. We meet you at reception, in the parking level or at your desk if the building allows it. Book a 30-minute slot and we time the arrival to it so it fits neatly into a lunch break.",
    },
    {
      q: "Do you cover DIFC and Sheikh Zayed Road as well as Downtown?",
      a: "We do. DIFC, Emirates Towers, World Trade Centre and the whole Sheikh Zayed Road corridor are inside the same coverage zone with the same free call-out.",
    },
    {
      q: "Can you issue a company invoice for a corporate repair?",
      a: "Yes. We handle company fleets and can issue a proper itemised invoice per device or one consolidated invoice for a batch of handsets.",
    },
    {
      q: "Where do you park at Dubai Mall or Burj Khalifa buildings?",
      a: "We usually take a visitor bay in the podium parking and meet you there, which avoids the Boulevard traffic entirely. Tell us your building at booking and we will confirm the exact meeting point by WhatsApp.",
    },
    {
      q: "Will a screen replacement break my work profile or Face ID?",
      a: "No. We transplant your original TrueDepth sensor array and write the factory display serial with a JC-ID programmer, so Face ID, TrueTone and any MDM/work profile stay untouched.",
    },
  ],
  ctaHeading: "Book a Downtown Dubai Repair Slot",
  ctaSubtext:
    "Choose a 30-minute window and we will be at your building with the parts loaded. Corporate invoicing available, no call-out fee, and your phone never leaves your sight.",
  mapQuery: "Downtown+Dubai",
  nearby: ["business-bay", "jumeirah", "dubai-hills"],
};

const palm: LocationContent = {
  id: "palm",
  areaName: "Palm Jumeirah",
  shortName: "Palm",
  heroBadge: "Palm Jumeirah Concierge Service",
  heroHighlight: "Palm Jumeirah & Atlantis",
  heroSubtext:
    "Discreet, concierge-grade iPhone repair across the Palm — Shoreline apartments, the Fronds, Atlantis and Five. Our technician clears security, comes to your residence or hotel suite, and rebuilds the device in front of you.",
  responseTime: "30 – 45 minutes",
  arrivalNote:
    "Frond villas and hotel suites need security clearance, so we pre-register your name and plate at booking to avoid any hold-up at the gate.",
  coverage: [
    "Shoreline Apartments (Al Sultana → Al Anbara)",
    "The Fronds A to M villas",
    "Palm Tower & The Palm Views",
    "Atlantis The Palm & Atlantis The Royal",
    "Five Palm Jumeirah & W Dubai",
    "Golden Mile Galleria & Nakheel Mall",
    "Marina Residences & Oceana",
    "Club Vista Mare & The Pointe",
  ],
  stats: serviceTerms("30 – 45 min"),
  commonDamage: [
    {
      title: "Salt-Water Submersion",
      desc: "Nowhere in Dubai is closer to the sea than the Palm. Salt is aggressively conductive and starts etching the logic board within hours — this is always treated as an emergency job.",
    },
    {
      title: "Pool & Jacuzzi Drops",
      desc: "Chlorinated water is less corrosive than the sea but still bridges circuits and wrecks speakers and mics. We strip, ultrasonically clean and dry the board rather than relying on a rice-and-hope approach.",
    },
    {
      title: "Sun Lounger Heat Damage",
      desc: "Left on a lounger at 48°C, an iPhone throttles, the battery swells and the OLED can develop permanent burn patches. Battery replacement plus a thermal check is the standard fix.",
    },
    {
      title: "Sand-Blasted Camera Glass",
      desc: "Beach sand micro-scratches the rear lens glass and clouds every photo. We replace only the lens glass where the module underneath is still perfect, which keeps the cost sensible.",
    },
  ],
  seoHeading: "iPhone Repair Palm Jumeirah — Residence & Hotel Suite Service",
  seoIntro: [
    "Whether you searched iphone repair palm jumeirah from a Shoreline apartment, a Frond villa or a suite at Atlantis, WeFixers comes to you. Our technician handles the security registration, arrives in an unmarked HEPA-filtered lab van and completes the repair in your living room, on your terrace or at the hotel concierge desk.",
    "Palm residents and guests get our full mobile capability: paired OEM screens, genuine 0-cycle batteries, camera modules and — most importantly here — emergency salt-water board recovery. If a phone has been in the sea, do not charge it. Power it down and call us; every hour of delay costs recoverability.",
  ],
  seoCards: [
    {
      title: "1. Emergency Sea-Water Recovery on the Palm",
      body: "**iphone water damage repair palm jumeirah** is our most time-critical call-out. We collect within the hour, strip the device and run an ultrasonic de-oxidation bath before salt corrosion permanently kills the logic board.",
    },
    {
      title: "2. Screen Replacement in Shoreline & the Fronds",
      body: "A **cracked iphone screen palm jumeirah** is replaced on site with a paired OEM OLED, full IP68 re-sealing and **TrueTone plus Face ID kept intact** — essential before the phone goes near water again.",
    },
    {
      title: "3. Hotel Guest Repairs at Atlantis & Five",
      body: "Visiting Dubai with a broken phone? We do **iphone repair near atlantis the palm** directly at your hotel. Same-day service, English-speaking technicians and a repair you can watch from start to finish.",
    },
    {
      title: "4. Battery Replacement for Heat-Damaged Cells",
      body: "Palm sun destroys batteries. **iphone battery replacement palm jumeirah** uses genuine 0-cycle cells and restores a true 100% Battery Health reading in around 20 minutes at your residence.",
    },
  ],
  faqs: [
    {
      q: "Do you service Frond villas and Shoreline apartments?",
      a: "Yes, both — plus Palm Tower, Oceana, Marina Residences and The Pointe. We pre-register with Nakheel security at the time of booking so there is no delay at the Frond gate.",
    },
    {
      q: "Can you repair my iPhone at Atlantis or Five while I am staying there?",
      a: "Yes, we come to hotel guests. Give us your hotel and room or meet us at the concierge desk — most screen and battery repairs are finished in under 30 minutes without you leaving the property.",
    },
    {
      q: "My iPhone fell into the sea off the Palm. What should I do right now?",
      a: "Power it off immediately, do not plug it in, do not put it in rice, and call us. Charging a wet board is what usually kills it for good. The sooner we clean the board, the better its chances.",
    },
    {
      q: "Is your service discreet? I live in a private villa.",
      a: "Yes. Our vans are unmarked, our technicians are uniformed and vetted, and we never photograph properties or access personal data on your device. Repairs are done in front of you.",
    },
    {
      q: "Do you charge extra for Palm Jumeirah call-outs?",
      a: "No. Despite the drive along the trunk, Palm Jumeirah carries the same zero call-out fee as the rest of our Dubai coverage.",
    },
  ],
  ctaHeading: "Book a Palm Jumeirah Doorstep Repair",
  ctaSubtext:
    "Residence, villa or hotel suite — we clear security, come to you and rebuild your iPhone on site. Emergency water-damage collection available within the hour.",
  mapQuery: "Palm+Jumeirah+Dubai",
  nearby: ["marina", "jlt", "jumeirah"],
};

const jlt: LocationContent = {
  id: "jlt",
  areaName: "Jumeirah Lake Towers (JLT)",
  shortName: "JLT",
  heroBadge: "JLT Cluster-by-Cluster Coverage",
  heroHighlight: "JLT Clusters A – Y",
  heroSubtext:
    "iPhone repair across every JLT cluster, from Almas Tower to Lake Terrace. We meet you in the podium parking or at your office floor and finish most repairs in 20–30 minutes — no need to cross the road to the Marina.",
  responseTime: "25 – 35 minutes",
  arrivalNote:
    "JLT parking is tight, so we default to meeting in your tower podium level or at the cluster entrance — tell us your cluster letter and we handle the rest.",
  coverage: [
    "Clusters A through Y (all 26 clusters)",
    "Almas Tower & Jumeirah Bay Towers",
    "Lake Terrace, Lake Point & Lake City",
    "Indigo Icon, Icon Tower 1 & 2",
    "Saba Towers 1, 2 & 3",
    "Goldcrest Views & Green Lakes",
    "DMCC Metro & JLT Park",
    "Uptown Dubai & Al Sarayat area",
  ],
  stats: serviceTerms("25 – 35 min", { label: "Clusters covered", value: "26 / 26" }),
  commonDamage: [
    {
      title: "Office Desk Drop Cracks",
      desc: "JLT is wall-to-wall SMEs and freelancers. Most damage here is a phone sliding off a standing desk onto tiled office flooring — a corner crack that quickly spreads into dead touch zones.",
    },
    {
      title: "All-Day Battery Fatigue",
      desc: 'Hot-desking, hotspot tethering and back-to-back calls flatten batteries twice a day. Cells reach the 80% "Service" threshold noticeably faster in JLT than in residential areas.',
    },
    {
      title: "Charging Port Debris",
      desc: 'Pocket lint compacted by daily commuting is a leading cause of "not charging" faults. We clean under magnification and only replace a port if the flex is genuinely damaged.',
    },
    {
      title: "Screen Burn From Static Apps",
      desc: "Traders and analysts leave the same dashboard on screen for hours, which can leave faint OLED image retention. We diagnose whether it is retention or true burn-in before quoting a panel.",
    },
  ],
  seoHeading: "iPhone Repair JLT Dubai — Every Cluster, Same Day",
  seoIntro: [
    "Searching iphone repair jlt or iphone screen repair jumeirah lake towers? WeFixers covers all 26 JLT clusters from our JBR base, typically arriving inside half an hour. Because so many JLT clients are running businesses from these towers, we work around your calendar: pick a slot, meet us in the podium parking, and be back at your desk in half an hour.",
    "We stock paired OEM screens, genuine 0-cycle batteries and camera modules for iPhone 13 through 17 in the van, and we can invoice your DMCC-registered company directly. Nothing is sent away, nothing is left overnight, and every repair is done in front of you.",
  ],
  seoCards: [
    {
      title: "1. Screen Replacement in Any JLT Cluster",
      body: "From Cluster A to Cluster Y, a **cracked iphone screen jlt** is replaced in your tower in 25–30 minutes with a paired OEM OLED panel, IP68 re-seal and **TrueTone and Face ID fully preserved**.",
    },
    {
      title: "2. Battery Replacement for JLT Professionals",
      body: "If your phone cannot survive a working day, **iphone battery replacement jlt** fits genuine 0-cycle cells and restores a true 100% Battery Health reading — no throttling, no shutdowns mid-call.",
    },
    {
      title: "3. DMCC Company & SME Device Repairs",
      body: "We handle small-business fleets across DMCC. Book multiple handsets for one **iphone repair jumeirah lake towers** visit and receive a single itemised invoice for your accountant.",
    },
    {
      title: '4. Charging Port & "Not Charging" Diagnostics',
      body: "If your **iphone is not charging in jlt**, we run a free current-draw diagnostic first. Most cases are compacted lint that we clean out on the spot rather than an expensive port replacement.",
    },
  ],
  faqs: [
    {
      q: "Do you cover every JLT cluster?",
      a: "Yes — all 26 clusters, A through Y, plus Almas Tower, Jumeirah Bay Towers and the Uptown Dubai side. Just give us your cluster letter and tower name when booking.",
    },
    {
      q: "Where do we meet in JLT? Parking is difficult.",
      a: "We usually meet in your tower podium parking level or at the cluster entrance, which avoids the surface parking crunch entirely. We confirm the exact spot by WhatsApp before arriving.",
    },
    {
      q: "Can you invoice my DMCC company?",
      a: "Yes. We service DMCC-registered SMEs and can issue itemised invoices per device or a consolidated invoice for a batch of company handsets.",
    },
    {
      q: "How quickly can you get to JLT from your base?",
      a: "Typically 25–35 minutes. We are based in Murjan 1, JBR, which is a short hop across Sheikh Zayed Road, so JLT is one of our fastest-served business districts.",
    },
    {
      q: "Can you fix a phone while I stay in a meeting?",
      a: "Yes. Hand the device to our technician at reception, carry on with your meeting, and collect it fully tested 25–30 minutes later. We will WhatsApp you the moment it passes the final diagnostic.",
    },
  ],
  ctaHeading: "Book an iPhone Repair in JLT",
  ctaSubtext:
    "Pick a slot, meet us in the podium parking and be back at your desk within the half hour. All 26 clusters covered, DMCC invoicing available, zero call-out fee.",
  mapQuery: "Jumeirah+Lake+Towers+Dubai",
  nearby: ["marina", "palm", "business-bay"],
};

const businessBay: LocationContent = {
  id: "business-bay",
  areaName: "Business Bay",
  shortName: "Business Bay",
  heroBadge: "Business Bay Corporate Lab",
  heroHighlight: "Business Bay & Al Khail",
  heroSubtext:
    "Fast, invoice-friendly iPhone repair across Business Bay towers and the Dubai Canal strip. Screens, batteries and cameras rebuilt in your building in about half an hour, with corporate billing on request.",
  responseTime: "30 – 40 minutes",
  arrivalNote:
    "Business Bay towers have strict visitor policies, so we register in advance and meet you at reception or the parking level rather than roaming the building.",
  coverage: [
    "Bay Square & Bay Avenue",
    "Executive Towers A – M",
    "The Opus, The Binary & Ubora Towers",
    "Damac Towers & Paramount Towers",
    "Dubai Canal & Marasi Drive waterfront",
    "Churchill Towers & Regal Tower",
    "Al Khail Road office strip",
    "Al Quoz 1 border & Safa Park side",
  ],
  stats: serviceTerms("30 – 40 min"),
  commonDamage: [
    {
      title: "Site & Commute Impact Damage",
      desc: "Between construction sites, canal walkways and multi-storey car parks, Business Bay phones take hard, high-impact drops — often cracking both the display and the rear glass at once.",
    },
    {
      title: "Dual-SIM Business Battery Drain",
      desc: "Two active lines, constant hotspot use and all-day calls flatten cells fast. When Battery Health drops under 80%, iOS throttles the A-series chip and everything feels sluggish.",
    },
    {
      title: "Dust Ingress From Construction",
      desc: "Ongoing construction pushes fine dust into speaker mesh, ports and camera modules. We purge with dry nitrogen during every repair so grit is not sealed back inside.",
    },
    {
      title: "Cracked Rear Glass",
      desc: "Hard drops often take the rear glass with them. We separate it with a laser machine rather than heat-and-pry, so the antenna lines and wireless charging coil survive intact.",
    },
  ],
  seoHeading: "iPhone Repair Business Bay Dubai — Corporate-Grade Doorstep Service",
  seoIntro: [
    "If you searched iphone repair business bay from an office in Executive Towers or The Opus, you need the phone back in working order today, not next week. WeFixers sends a fully equipped mobile laboratory to your building, completes the repair in front of you and issues a proper invoice for your finance team.",
    "We keep paired OEM displays, 0-cycle batteries, rear glass panels and camera modules for iPhone 13 through 17 on board. Laser back-glass separation, board-level diagnostics and IP68 re-sealing are all done on site, so a device that came in cracked leaves genuinely restored rather than patched.",
  ],
  seoCards: [
    {
      title: "1. Screen Repair in Business Bay Towers",
      body: "A **cracked iphone screen business bay** is replaced at your office in 25–30 minutes with a paired OEM OLED, IP68 re-seal and **Face ID and TrueTone preserved** for uninterrupted corporate app access.",
    },
    {
      title: "2. Laser Back Glass Replacement",
      body: "For **iphone back glass replacement business bay** we use laser separation instead of brute-force heat, protecting the antenna lines and MagSafe coil while matching the original colour exactly.",
    },
    {
      title: "3. Corporate Fleet Repairs & Invoicing",
      body: "Managing company handsets? Book a batch **iphone repair business bay dubai** visit and receive one consolidated, itemised invoice — the simplest way to keep a team of devices operational.",
    },
    {
      title: "4. Battery Replacement for Dual-SIM Power Users",
      body: "**iphone battery replacement business bay** with genuine 0-cycle cells, restoring a true 100% health reading so a heavy dual-line workday no longer needs a mid-afternoon power bank.",
    },
  ],
  faqs: [
    {
      q: "Can you repair iPhones inside Business Bay office towers?",
      a: "Yes. We pre-register as visitors and meet you at reception or in the parking level. If your building permits it we will work at your desk; otherwise everything happens in the van downstairs.",
    },
    {
      q: "Do you offer corporate invoicing and batch repairs?",
      a: "We do — book several devices in one visit and we issue a single itemised invoice, or one per device if your finance process requires it.",
    },
    {
      q: "Can you replace cracked back glass without damaging the wireless charging?",
      a: "Yes. We use a laser separation machine that lifts only the glass layer, leaving the antenna lines and MagSafe/wireless charging coil untouched, then fit a colour-matched OEM-quality panel.",
    },
    {
      q: "How long does a Business Bay call-out take?",
      a: "Arrival is typically 30–40 minutes depending on Al Khail traffic. Screens take 25–30 minutes on site, batteries around 20, and laser back glass about an hour.",
    },
    {
      q: "Is the repair done in front of me?",
      a: "Always. Nothing is taken away, nothing is done behind a curtain. You watch the entire process and we run a 34-point verification with you before handing the device back.",
    },
  ],
  ctaHeading: "Book a Business Bay iPhone Repair",
  ctaSubtext:
    "Doorstep service to any Business Bay tower with corporate invoicing, batch bookings and a free 34-point diagnostic before we touch a single screw.",
  mapQuery: "Business+Bay+Dubai",
  nearby: ["downtown", "dubai-hills", "jlt"],
};

const dubaiHills: LocationContent = {
  id: "dubai-hills",
  areaName: "Dubai Hills Estate",
  shortName: "Dubai Hills",
  heroBadge: "Dubai Hills Community Service",
  heroHighlight: "Dubai Hills Estate",
  heroSubtext:
    "Community-wide iPhone repair across Dubai Hills Estate — villas, park-side apartments and the Boulevard. We come to your door, work in the driveway and hand back a fully calibrated device inside half an hour.",
  responseTime: "35 – 50 minutes",
  arrivalNote:
    "Dubai Hills is gated by community, so we register your name at the gatehouse in advance and drive straight to your villa or building entrance.",
  coverage: [
    "Sidra, Maple & Club Villas",
    "Golf Place, Golf Grove & Fairway Vistas",
    "Park Ridge, Park Point & Park Heights",
    "Collective 1.0 & 2.0 apartments",
    "Dubai Hills Mall & Dubai Hills Business Park",
    "Dubai Hills Golf Club",
    "Acacia & Mulberry towers",
    "Al Barsha South border communities",
  ],
  stats: serviceTerms("35 – 50 min"),
  commonDamage: [
    {
      title: "Family & School-Run Drops",
      desc: "Dubai Hills is family-dense, so cracked screens from kids, school runs and playgrounds are part of life here. We carry paired panels for every model from iPhone 13 up.",
    },
    {
      title: "Golf Course & Park Water Damage",
      desc: "Water features, sprinkler lines and pool-side afternoons can all cause liquid damage. Early ultrasonic cleaning saves boards that would otherwise corrode.",
    },
    {
      title: "Ageing Batteries in Second Devices",
      desc: "Households here often keep older iPhones as kids' devices. Those two- and three-year-old cells sit well under 80% health and need replacing before they swell.",
    },
    {
      title: "Camera Damage From Active Lifestyles",
      desc: "Cycling tracks, the park and the golf club mean phones take knocks that crack rear lens glass while leaving the sensor intact — a cheap fix if it is done before dust gets in.",
    },
  ],
  seoHeading: "iPhone Repair Dubai Hills Estate — Doorstep Across the Community",
  seoIntro: [
    "Searched iphone repair dubai hills or iphone screen replacement near dubai hills mall? Rather than driving to a mall counter and waiting, book our mobile lab and we will come to your villa, townhouse or apartment building anywhere in the Estate. Most repairs are finished on the driveway within half an hour.",
    "We cover Sidra, Maple, Club Villas, Golf Place, Park Ridge, Collective and the Mall district, with paired OEM screens, genuine batteries and camera modules on board. Families can book two or three devices at once — there is no extra travel charge for additional handsets on the same visit.",
  ],
  seoCards: [
    {
      title: "1. Villa Doorstep Screen Replacement",
      body: 'For a **cracked iphone screen dubai hills**, we replace the OLED at your villa with a paired OEM panel and restore the IP68 seal — **TrueTone and Face ID preserved**, no "Unknown Part" warning afterwards.',
    },
    {
      title: "2. Family Multi-Device Visits",
      body: "One **iphone repair dubai hills estate** booking can cover the whole household. Parents' and kids' phones are serviced in a single call-out with no additional travel fee for extra devices.",
    },
    {
      title: "3. Battery Replacement for Older Family iPhones",
      body: "**iphone battery replacement dubai hills** fits genuine 0-cycle cells into hand-me-down iPhones, restoring 100% Battery Health and removing the shutdown risk from swollen, ageing cells.",
    },
    {
      title: "4. Water Damage Near the Golf Club & Park",
      body: "Pool, sprinkler or water-feature accident? **iphone water damage repair dubai hills** starts with an ultrasonic board bath the same day, before corrosion spreads across the logic board.",
    },
  ],
  faqs: [
    {
      q: "Do you cover all Dubai Hills sub-communities?",
      a: "Yes — Sidra, Maple, Club Villas, Golf Place, Golf Grove, Park Ridge, Park Point, Park Heights, Collective, Acacia and Mulberry, plus the Mall and Business Park districts.",
    },
    {
      q: "How do you get through the community gate?",
      a: "We register your name and our vehicle plate at the gatehouse when you book, so the guard has us on the visitor list and there is no delay when we arrive.",
    },
    {
      q: "Can you fix more than one iPhone during the same visit?",
      a: "Yes. Tell us the models when booking so we carry the right parts, and every device is serviced in one call-out at no extra travel cost.",
    },
    {
      q: "How long will the technician take to arrive?",
      a: "Usually 35–50 minutes from JBR depending on Al Khail Road traffic. We send a live WhatsApp update when the technician sets off so you are not left guessing.",
    },
    {
      q: "Do you work at weekends in Dubai Hills?",
      a: "Yes. We operate every day from 09:00 to 22:00, weekends included.",
    },
  ],
  ctaHeading: "Book a Dubai Hills Doorstep Repair",
  ctaSubtext:
    "One visit, every phone in the house sorted. Free 34-point diagnostics, genuine paired parts and no call-out fee anywhere in Dubai Hills Estate.",
  mapQuery: "Dubai+Hills+Estate",
  nearby: ["business-bay", "downtown", "silicon-oasis"],
};

const siliconOasis: LocationContent = {
  id: "silicon-oasis",
  areaName: "Dubai Silicon Oasis",
  shortName: "Silicon Oasis",
  heroBadge: "Silicon Oasis & Academic City",
  heroHighlight: "Silicon Oasis & Academic City",
  heroSubtext:
    "Affordable, honest iPhone repair across Dubai Silicon Oasis, Academic City and Nad Al Sheba. Student-friendly pricing, transparent parts grading and a doorstep service that reaches DSO apartments and offices in under an hour.",
  responseTime: "40 – 55 minutes",
  arrivalNote:
    "DSO sits at the far end of our coverage map, so we batch bookings into morning and evening runs — book ahead and we will lock in a fixed arrival window.",
  coverage: [
    "Silicon Gates & Silicon Heights",
    "Palace Towers & Le Presidium",
    "Binghatti clusters & Arabian Gates",
    "Cordoba Palace & Ruby Residence",
    "DSO Techno Hub & Techno Point",
    "Dubai Academic City campuses",
    "Nad Al Sheba & Liwan / Queue Point",
    "Dubai Digital Park & Silicon Central Mall",
  ],
  stats: serviceTerms("40 – 55 min", { label: "Budget-tier options", value: "3 grades" }),
  commonDamage: [
    {
      title: "Older-Generation iPhones",
      desc: "DSO and Academic City run a lot of iPhone 11, 12 and 13 handsets. Those devices need batteries and screens far more often, and we grade parts transparently so you can pick a budget that works.",
    },
    {
      title: "Campus Drop Damage",
      desc: "Lecture halls, stairwells and campus tiling produce constant cracked screens. Glass-only refusion is often possible here, which keeps the original OLED and cuts the cost substantially.",
    },
    {
      title: "Charging Port Failure",
      desc: "Cheap third-party cables and constant plugging in wear out Lightning ports. We diagnose free of charge and clean rather than replace whenever the flex is still healthy.",
    },
    {
      title: "Battery Health Under 80%",
      desc: "Three-year-old cells throttle the CPU and shut the phone down at 30%. A genuine 0-cycle replacement is by far the cheapest way to make an older iPhone usable again.",
    },
  ],
  seoHeading: "iPhone Repair Dubai Silicon Oasis — Honest Pricing, Doorstep Service",
  seoIntro: [
    "Searching iphone repair silicon oasis or iphone screen replacement academic city? WeFixers covers DSO, Academic City, Nad Al Sheba and Liwan with the same lab-grade standards we apply on the Palm — but with transparent parts grading so students and young professionals can choose a tier that fits the budget.",
    "You get a free diagnostic before anything is quoted, three honestly labelled quality tiers (Genuine OEM, Refurbished Original, Ultra-Premium Soft OLED) and a written explanation of the trade-off. We never hide a cheap copy behind a premium price, and every repair is completed in front of you.",
  ],
  seoCards: [
    {
      title: "1. Budget-Aware Screen Replacement in DSO",
      body: "For a **cracked iphone screen silicon oasis**, we quote all three quality tiers openly. Where your OLED still works, glass-only refusion keeps the original Apple panel and cuts the **iphone screen replacement cost dubai** significantly.",
    },
    {
      title: "2. Student iPhone Repairs in Academic City",
      body: "**iphone repair academic city dubai** for campus residents — doorstep service to your accommodation, honest pricing on older iPhone 11, 12 and 13 models, and a free diagnostic before you commit to anything.",
    },
    {
      title: "3. Battery Replacement for Ageing iPhones",
      body: "**iphone battery replacement silicon oasis** with genuine 0-cycle cells is the cheapest way to rescue a throttled older iPhone — 100% Battery Health restored in about 20 minutes at your door.",
    },
    {
      title: "4. Charging Port & Free Diagnostics",
      body: "If your **iphone is not charging in dso**, we test current draw for free. Most cases are lint compaction cleaned on the spot, and we only quote a port replacement when the flex is genuinely dead.",
    },
  ],
  faqs: [
    {
      q: "Do you actually travel out to Dubai Silicon Oasis?",
      a: "Yes, every day. DSO, Academic City, Nad Al Sheba and Liwan are all inside our coverage. Because it is at the far end of the map we batch bookings into morning and evening runs, so booking ahead gets you a fixed arrival window.",
    },
    {
      q: "Is there a cheaper option than a genuine OEM screen?",
      a: "Yes, and we label it honestly. Refurbished Original keeps your genuine Apple OLED with fresh glass, and Ultra-Premium Soft OLED is the best aftermarket grade available. We explain the trade-off and let you choose — no hidden downgrades.",
    },
    {
      q: "Do you repair older models like iPhone 11 and 12?",
      a: "We do. We stock screens, batteries and charging flexes for them alongside the iPhone 13–17 range.",
    },
    {
      q: "Can you come to student accommodation on campus?",
      a: "Yes. We meet you at the accommodation entrance or a nearby parking bay and complete the repair in the van, usually in under 30 minutes.",
    },
    {
      q: "Is the diagnostic really free?",
      a: "Completely free, with no obligation. We run a 34-point check, tell you exactly what is wrong and give you a written quote. If you decide not to proceed, you pay nothing.",
    },
  ],
  ctaHeading: "Book an iPhone Repair in Silicon Oasis",
  ctaSubtext:
    "Free 34-point diagnostics, three honestly graded quality tiers and doorstep service across DSO, Academic City and Nad Al Sheba with zero call-out fee.",
  mapQuery: "Dubai+Silicon+Oasis",
  nearby: ["dubai-hills", "business-bay", "downtown"],
};

export const locations: Record<LocationId, LocationContent> = {
  marina,
  jumeirah,
  downtown,
  palm,
  jlt,
  "business-bay": businessBay,
  "dubai-hills": dubaiHills,
  "silicon-oasis": siliconOasis,
};

/** Display order in the navigation and sitemap. */
export const locationIds: LocationId[] = [
  "marina",
  "downtown",
  "palm",
  "jumeirah",
  "jlt",
  "business-bay",
  "dubai-hills",
  "silicon-oasis",
];
