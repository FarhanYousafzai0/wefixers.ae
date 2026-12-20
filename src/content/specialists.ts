import type { ProcessStep } from "@/components/info/ProcessStepper";
import type { Faq } from "@/components/ui/FaqList";
import type { SpecialistId } from "@/lib/routes";

export type SymptomIcon =
  | "battery"
  | "cpu"
  | "droplets"
  | "gauge"
  | "microscope"
  | "power"
  | "search"
  | "shield"
  | "sparkles"
  | "thermometer"
  | "waves"
  | "wrench"
  | "zap";

export interface Symptom {
  icon: SymptomIcon;
  title: string;
  desc: string;
}

export interface Specialist {
  id: SpecialistId;
  heroBadge: string;
  h1: string;
  h1Highlight: string;
  heroSubtext: string;
  /** Service name preselected in the booking form. */
  bookingName: string;
  stats: { label: string; value: string }[];
  symptomsHeading: string;
  symptomsIntro: string;
  symptoms: Symptom[];
  processHeading: string;
  processIntro: string;
  process: ProcessStep[];
  scope: { canDo: string[]; cannotDo: string[]; note: string };
  seoHeading: string;
  seoIntro: string[];
  /** Card bodies mark bold phrases with **double asterisks**. */
  seoCards: { title: string; body: string }[];
  faqs: Faq[];
  ctaHeading: string;
  ctaSubtext: string;
}

const backGlass: Specialist = {
  id: "back-glass",
  heroBadge: "Laser Separation Laboratory",
  h1: "iPhone Back Glass Replacement",
  h1Highlight: "Dubai — Laser, Not Brute Force",
  heroSubtext:
    "Cracked rear glass on your iPhone? We use a medical-grade laser separation machine to vaporise the adhesive layer and lift the broken panel cleanly — no frame warping, no damaged antenna lines, no dead wireless charging. Colour-matched OEM-quality glass, refitted and re-sealed to IP68.",
  bookingName: "iPhone Back Glass Replacement",
  stats: [
    { label: "Turnaround", value: "60 – 90 min" },
    { label: "Frame damage risk", value: "Near zero" },
    { label: "Colour match", value: "Original" },
    { label: "Guarantee", value: "1 year" },
  ],
  symptomsHeading: "When Back Glass Needs Replacing",
  symptomsIntro:
    "Rear glass is structural on modern iPhones — it seals the chassis and hosts the wireless charging coil. Ignoring a crack is how a cosmetic problem becomes an internal one.",
  symptoms: [
    {
      icon: "sparkles",
      title: "Spider-Web Rear Cracks",
      desc: "A drop onto a hard edge shatters the rear panel into a web. Fragments lift over time, catch on pockets and slice fingers — and every gap lets Dubai dust straight into the chassis.",
    },
    {
      icon: "zap",
      title: "Wireless Charging Stopped Working",
      desc: "The MagSafe/Qi coil sits directly under the rear glass. Impact damage or a botched previous repair frequently kills wireless charging even when the phone otherwise looks fine.",
    },
    {
      icon: "droplets",
      title: "Broken Water Seal",
      desc: "Cracked rear glass means the IP68 perimeter is compromised. The phone is no longer pool-safe, and humidity gets to the logic board long before you notice corrosion.",
    },
    {
      icon: "shield",
      title: "Camera Bump Glass Shattered",
      desc: "The raised camera island takes the hardest hit. Broken lens glass over the module scatters light, ruins photo contrast and lets dust settle directly onto the sensor.",
    },
    {
      icon: "thermometer",
      title: "Previous Heat-Gun Repair Gone Wrong",
      desc: "Kiosks that use a heat gun and pry tools warp the aluminium/titanium frame and pop off internal shields. We regularly rebuild devices after that kind of repair.",
    },
    {
      icon: "wrench",
      title: "Rattling or Lifting Panel",
      desc: "If the rear panel moves, clicks or lifts at a corner, the adhesive has failed. Left alone, the panel eventually separates completely and takes the coil flex with it.",
    },
  ],
  processHeading: "How Laser Back Glass Replacement Works",
  processIntro:
    "This is the repair most shops in Dubai get wrong. Here is exactly what happens in our lab, step by step.",
  process: [
    {
      title: "Free 34-Point Intake Diagnostic",
      desc: "We test wireless charging, NFC, the rear cameras, all antennas and the flash before starting, so we know exactly what the impact damaged beyond the glass itself.",
    },
    {
      title: "Full Component Isolation",
      desc: "Battery, cameras and the wireless charging coil are disconnected and shielded. This is the step budget shops skip, and it is why they burn coils and flex cables.",
    },
    {
      title: "Laser Adhesive Vaporisation",
      desc: "The device is fixtured in a CNC laser separator. The beam traces the perimeter and vaporises the factory adhesive under the glass without transferring heat into the frame.",
    },
    {
      title: "Fragment Extraction & Residue Clean",
      desc: "Remaining glass shards and adhesive residue are removed under magnification with non-marking tools, leaving a perfectly flat bonding surface — not a scratched, gouged one.",
    },
    {
      title: "Colour-Matched Panel Fitting",
      desc: "A new OEM-quality panel matched to your exact finish and camera-ring cut-out is dry-fitted and checked for flush alignment before any adhesive touches it.",
    },
    {
      title: "IP68 Gasket & Pressure Cure",
      desc: "A fresh waterproof perimeter gasket is applied and the device is cured in a pneumatic press for 90 seconds, so the seal sets uniformly with no gaps.",
    },
    {
      title: "Wireless & Antenna Re-Verification",
      desc: "We re-run the full diagnostic: MagSafe alignment, Qi charging, NFC, Wi-Fi, cellular and GPS all have to pass before the device is handed back.",
    },
  ],
  scope: {
    canDo: [
      "Rear glass on iPhone 8 through iPhone 17 (all Pro & Max variants)",
      "Camera bump lens glass replaced separately or together",
      "Colour-matched panels including Titanium and Pro finishes",
      "Wireless charging coil replacement if the impact killed it",
      "Full IP68 re-seal with a new perimeter gasket",
    ],
    cannotDo: [
      "Restoring a bent or crushed frame to factory-straight geometry",
      "Guaranteeing an exact match on rare limited-edition colourways",
      "Salvaging a coil already destroyed by a previous heat-gun repair (we replace it instead)",
    ],
    note: "If the chassis itself is bent, the honest answer is a housing swap rather than a glass swap — and we will tell you that before taking any money.",
  },
  seoHeading: "iPhone Back Glass Replacement Dubai — Laser Separation Standard",
  seoIntro: [
    "Searching iphone back glass replacement dubai or iphone back glass repair near me? Nearly every kiosk in Dubai does this job with a heat gun and a pry tool, which warps the frame, breaks internal shields and frequently kills wireless charging. WeFixers uses a CNC laser separation machine that vaporises only the adhesive layer, so the chassis never absorbs damaging heat.",
    "The rear panel is not cosmetic. It carries the MagSafe and Qi charging coil, forms part of the antenna structure and completes the IP68 water seal. Replacing it properly means isolating those components first, cleaning the bonding surface to a flat finish, and re-sealing with a new gasket cured under uniform pressure — which is exactly the process we follow on every device.",
  ],
  seoCards: [
    {
      title: "1. Laser iPhone Back Glass Replacement in Dubai",
      body: "Our **iphone back glass replacement dubai** service uses medical-grade laser separation instead of heat and prying. That means **no frame deformation**, no broken antenna lines and no dead wireless charging after the repair.",
    },
    {
      title: "2. iPhone Pro & Pro Max Rear Glass Repair",
      body: "Titanium and Pro Max models bond the rear panel far more aggressively. Our **iphone pro max back glass repair dubai** process fixtures the device in a CNC jig so the beam tracks the perimeter perfectly on the larger chassis.",
    },
    {
      title: "3. Camera Bump Lens Glass Replacement",
      body: "Shattered glass over the camera island scatters light and ruins photos. We replace **iphone camera glass dubai** separately where the module underneath is intact, which keeps the cost far below a full camera replacement.",
    },
    {
      title: "4. Back Glass Replacement Cost in Dubai",
      body: "Your **iphone back glass replacement cost dubai** depends on the model and whether the wireless coil survived the impact. We diagnose free of charge and quote in writing before starting — never a surprise on collection.",
    },
  ],
  faqs: [
    {
      q: "Will wireless charging and MagSafe still work after back glass replacement?",
      a: "Yes. We disconnect and shield the Qi/MagSafe coil before the laser runs, and we re-verify wireless charging, MagSafe alignment and NFC in the final 34-point test. If the impact itself destroyed the coil, we replace it and tell you the cost upfront.",
    },
    {
      q: "Why is laser separation better than the heat-gun method?",
      a: "A heat gun pushes heat through the whole chassis, which warps aluminium and titanium frames, loosens internal shields and cooks adhesive around the battery. A laser vaporises only the thin adhesive layer under the glass, so the frame stays cool and straight.",
    },
    {
      q: "How long does an iPhone back glass replacement take?",
      a: "Between 60 and 90 minutes depending on the model. It is the longest of our standard repairs because the laser pass, residue cleaning and pressure cure cannot be rushed without compromising the result.",
    },
    {
      q: "Will the replacement glass match my original colour?",
      a: "On standard colourways, yes — we source colour-matched OEM-quality panels including the Titanium and Pro finishes. On rare limited-edition colours the match can be very close but not always perfect, and we will show you the panel before fitting it.",
    },
    {
      q: "Is my iPhone still water resistant afterwards?",
      a: "Yes. Every back glass job includes a brand-new IP68 perimeter gasket cured in a pneumatic press. That restores factory-grade dust and water resistance — something most shops skip entirely.",
    },
    {
      q: "Can you replace back glass at my home or office in Dubai?",
      a: "The laser separator is a fixed lab machine, so back glass is our one repair that is completed at the lab rather than in the van. We collect from and return to your address anywhere in Dubai at no extra charge.",
    },
  ],
  ctaHeading: "Restore Your iPhone Back Glass Properly",
  ctaSubtext:
    "Free diagnostics, laser separation, colour-matched panels and a full IP68 re-seal — with free collection and return anywhere in Dubai.",
};

const waterDamage: Specialist = {
  id: "water-damage",
  heroBadge: "Emergency Board-Level Recovery",
  h1: "iPhone Water Damage Repair",
  h1Highlight: "Dubai — Same-Day Board Rescue",
  heroSubtext:
    "Pool, sea, jacuzzi or coffee? Do not put it in rice and do not plug it in. We run ultrasonic chemical de-oxidation, board dehydration and micro-soldering to bring water-damaged iPhones back to life, with the best chances when we get the device the same day.",
  bookingName: "iPhone Water Damage Restoration",
  stats: [
    { label: "Recovery policy", value: "No fix, no fee" },
    { label: "Turnaround", value: "Same day" },
    { label: "Diagnostic", value: "Free" },
    { label: "Collection", value: "Within 1 hr" },
  ],
  symptomsHeading: "Signs of Liquid Damage",
  symptomsIntro:
    'Water damage rarely kills a phone instantly. Corrosion spreads over hours and days, which is why the device that "seems fine" tonight is dead on Thursday.',
  symptoms: [
    {
      icon: "power",
      title: "Will Not Turn On At All",
      desc: "A short across the power rails after submersion. Do not keep pressing the power button or plugging it in — every attempt pushes current through corroded traces and widens the damage.",
    },
    {
      icon: "droplets",
      title: "Water Behind the Screen",
      desc: "Visible moisture, blotchy patches or a rainbow sheen under the OLED. The panel is usually salvageable if the board is cleaned quickly, but not if it sits for days.",
    },
    {
      icon: "waves",
      title: "Muffled or Dead Audio",
      desc: "Speaker mesh and mic ports trap liquid first. Sound goes crackly or vanishes, and callers cannot hear you — often the earliest symptom people notice.",
    },
    {
      icon: "thermometer",
      title: "Overheating or Rapid Battery Drain",
      desc: "A partially shorted board draws far more current than it should. The phone runs hot at idle and the battery collapses in a couple of hours.",
    },
    {
      icon: "zap",
      title: 'Will Not Charge / "Liquid Detected" Alert',
      desc: "iOS blocks charging when it senses moisture in the port. If that warning appears, stop charging entirely — forcing it is the most common way people finish off a recoverable phone.",
    },
    {
      icon: "search",
      title: "Ghost Touch & Random Behaviour",
      desc: "The screen taps itself, apps open at random, Face ID fails intermittently. Liquid is bridging digitizer traces and the corrosion is already spreading.",
    },
  ],
  processHeading: "Our Water Damage Recovery Protocol",
  processIntro: "Rice does nothing. Hair dryers make it worse. Here is what an actual board-level recovery looks like.",
  process: [
    {
      title: "Immediate Power Isolation",
      desc: "The battery is disconnected the moment the device reaches us. Every minute a corroded board stays powered is a minute of active electrolysis eating the copper traces.",
    },
    {
      title: "Full Teardown & Corrosion Mapping",
      desc: "The device is stripped to the bare logic board and inspected under a stereomicroscope. We photograph the corrosion map so you can see exactly what the liquid reached.",
    },
    {
      title: "Ultrasonic Chemical Bath",
      desc: "The board goes into an ultrasonic cleaner with a specialist de-oxidising solution that lifts salt, sugar and mineral residue out from beneath shields and BGA components.",
    },
    {
      title: "Controlled Board Dehydration",
      desc: "The board is dried in a temperature-controlled chamber, not with a hair dryer. Uneven heat cracks solder joints and warps the board — the exact damage we are trying to avoid.",
    },
    {
      title: "Micro-Soldering & Trace Repair",
      desc: "Corroded pads, blown fuses, damaged filters and lifted traces are repaired under magnification with copper jumper wire and lead-free reflow.",
    },
    {
      title: "Rail-by-Rail Power Testing",
      desc: "Using a DC power supply and thermal camera, we bring the board up rail by rail, watching current draw for shorts before the battery is ever reconnected.",
    },
    {
      title: "Component Replacement & Reassembly",
      desc: "Any unrecoverable parts — usually the battery, speakers or a camera module — are replaced, and the device is reassembled with a fresh IP68 gasket.",
    },
    {
      title: "Data Priority Verification",
      desc: "If the board comes alive we get you to a backup immediately. On the worst cases, data recovery is the goal even when the handset itself is beyond economical repair.",
    },
  ],
  scope: {
    canDo: [
      "Fresh water, pool, jacuzzi, sea water and beverage spills",
      "Board-level micro-soldering, trace repair and component replacement",
      "Data-priority recovery when the handset itself is unrecoverable",
      "Post-recovery replacement of corroded batteries, speakers and cameras",
      "Emergency same-day collection anywhere in Dubai",
    ],
    cannotDo: [
      "Guarantee recovery — liquid damage is the one repair nobody can promise",
      "Undo damage caused by repeated charging attempts after submersion",
      "Restore boards where the CPU or NAND has been physically destroyed by corrosion",
    ],
    note: "We will not take your money for a hopeless case. If the board is beyond recovery after the diagnostic, we tell you straight and focus on getting your data out instead.",
  },
  seoHeading: "iPhone Water Damage Repair Dubai — Ultrasonic Board Recovery",
  seoIntro: [
    "If you searched iphone water damage repair dubai after a pool or sea accident, the next hour matters more than anything else you do. Water itself does not kill an iPhone — corrosion does, and it accelerates the moment current flows through a wet board. Power the device off, leave it off, skip the rice, and get it to us the same day.",
    "Dubai adds a particular problem: salt water. Sea water off JBR, the Palm or Kite Beach is aggressively conductive and starts etching copper within hours, far faster than pool water or a spilled drink. Our recovery protocol — ultrasonic de-oxidation, controlled dehydration, micro-soldering and rail-by-rail power testing — is built precisely for those cases. The sooner a device reaches us, the better its chances.",
  ],
  seoCards: [
    {
      title: "1. Emergency iPhone Water Damage Repair in Dubai",
      body: "Our **iphone water damage repair dubai** service starts with emergency collection, usually within the hour. The board is isolated, stripped and ultrasonically cleaned before **corrosion becomes permanent** — speed is the single biggest factor in recovery.",
    },
    {
      title: "2. Sea & Salt Water iPhone Recovery",
      body: "Dropped it at the beach? **salt water iphone repair dubai** is a different job to a pool drop. Salt is far more corrosive and demands a specific de-oxidising chemistry, which we run in an ultrasonic bath the same day.",
    },
    {
      title: "3. iPhone Not Turning On After Water",
      body: "If your **iphone will not turn on after water damage**, do not keep trying. We test rail by rail on a DC supply with a thermal camera to find the short, then micro-solder the damaged traces back to life.",
    },
    {
      title: "4. Water Damage Data Recovery",
      body: "Sometimes the phone is gone but the photos are not. Our **iphone data recovery dubai** work focuses on reviving the board just long enough to pull a full backup, even when the handset is beyond economical repair.",
    },
  ],
  faqs: [
    {
      q: "What should I do right now, before you arrive?",
      a: "Power the iPhone off and leave it off. Do not charge it, do not plug in headphones, do not shake it, and do not use rice or a hair dryer. Stand it upright on a towel and call us. Every charging attempt pushes current through corroded traces and reduces the chance of recovery.",
    },
    {
      q: "Does rice actually work?",
      a: "No. Rice absorbs a little ambient humidity but cannot reach liquid trapped under shields and BGA chips, and starch dust gets into the ports. Meanwhile corrosion carries on unchecked. It is the single most damaging myth in phone repair.",
    },
    {
      q: "My iPhone is IP68 rated. How did water get in?",
      a: "IP68 is a factory rating tested in fresh water at controlled pressure, and it degrades with every drop, temperature cycle and screen repair. Sea water, pool chemicals, hot tubs and impact-loosened seals all defeat it routinely.",
    },
    {
      q: "What is the realistic success rate?",
      a: "Chances are best when we receive the device the same day and it has not been charged since the incident. They fall sharply after 24–48 hours, and fall furthest when someone has repeatedly tried to power it up.",
    },
    {
      q: "How much does water damage repair cost in Dubai?",
      a: "The diagnostic and ultrasonic clean are quoted upfront, and any board-level work is quoted separately once we can see the corrosion map. You approve the number before we touch the board — and if it is unrecoverable, you pay nothing for the attempt.",
    },
    {
      q: "Can you recover my photos if the iPhone cannot be saved?",
      a: "Often, yes. Even when a handset is beyond economical repair, we can frequently bring the board up long enough to extract a full backup. Tell us at booking if data is the priority so we sequence the work accordingly.",
    },
  ],
  ctaHeading: "Water Damage? Every Hour Counts",
  ctaSubtext:
    "Power it off and call us now. Emergency collection anywhere in Dubai, free diagnostic, and no charge at all if the board turns out to be unrecoverable.",
};

const diagnostics: Specialist = {
  id: "diagnostics",
  heroBadge: "Free 34-Point Diagnostic",
  h1: "iPhone Not Working?",
  h1Highlight: "Free Diagnostics in Dubai",
  heroSubtext:
    "Won't turn on, stuck on the Apple logo, boot-looping or dead after a charge? We run a free 34-point diagnostic covering power rails, charging IC, logic-board shorts and thermal signatures — then give you a written quote before anything is opened.",
  bookingName: "iPhone Diagnostics & Repair",
  stats: [
    { label: "Diagnostic cost", value: "AED 0" },
    { label: "Checkpoints", value: "34" },
    { label: "Typical time", value: "15 min" },
    { label: "Written quote", value: "Always" },
  ],
  symptomsHeading: "Symptoms We Diagnose Every Day",
  symptomsIntro:
    "A dead iPhone is rarely a dead iPhone. Most of these symptoms trace back to one failed component, and finding which one is the whole job.",
  symptoms: [
    {
      icon: "power",
      title: "Will Not Turn On",
      desc: "Black screen, no vibration, no Apple logo. Could be a collapsed power rail, a failed PMIC, a dead battery or something as simple as a broken power button flex.",
    },
    {
      icon: "search",
      title: "Stuck on the Apple Logo",
      desc: "The logo appears and stays, or the phone reboots in a loop. Usually a NAND fault, a corrupted iOS install or a failing baseband — three very different repairs.",
    },
    {
      icon: "zap",
      title: "Not Charging",
      desc: "No response on the cable, or charging only at a certain angle. Compacted lint, a worn port flex, a blown fuse or a failed tristar IC — we measure current draw to tell them apart.",
    },
    {
      icon: "thermometer",
      title: "Overheating at Idle",
      desc: "The phone is hot in your pocket doing nothing. That is abnormal current draw, and a thermal camera shows us instantly which IC is the culprit.",
    },
    {
      icon: "cpu",
      title: "No Service / No Signal",
      desc: "Searching, no SIM detected, or Wi-Fi greyed out. Baseband and antenna faults are common after drops and after cheap third-party screen repairs.",
    },
    {
      icon: "battery",
      title: "Random Shutdowns",
      desc: "Dies at 30–40%, or shuts down when the camera opens. Usually a worn cell, but sometimes a power-management fault that a battery swap alone will not fix.",
    },
    {
      icon: "gauge",
      title: "Severe Slowdown & Throttling",
      desc: "iOS reduces peak performance when a battery degrades or the board runs hot. We confirm whether it is throttling or genuine hardware failure before recommending anything.",
    },
    {
      icon: "microscope",
      title: "Damage After Another Repair",
      desc: 'Face ID gone, TrueTone missing, "Unknown Part" warnings, missing screws or torn flexes after a cheap repair. We audit the work and tell you exactly what was done to it.',
    },
  ],
  processHeading: "What the 34-Point Diagnostic Actually Covers",
  processIntro:
    "This is not a guess and a quote. It is a structured inspection with instruments, and you get the findings in writing.",
  process: [
    {
      title: "Visual & Structural Inspection",
      desc: "Frame straightness, screw presence, seal integrity, evidence of previous repairs and the liquid-contact indicators are all checked and photographed first.",
    },
    {
      title: "Battery Health & Cycle Audit",
      desc: "True maximum capacity, cycle count, peak performance state and charging behaviour — including whether the cell has been swapped before and pairs correctly.",
    },
    {
      title: "DC Power Supply Rail Test",
      desc: "The board is fed from a bench supply so we can watch exact current draw. A short, a leaky rail or a dead PMIC shows up here in seconds instead of guesswork.",
    },
    {
      title: "Thermal Imaging Scan",
      desc: "A thermal camera over the powered board pinpoints the exact IC that is heating abnormally — the fastest way to locate a short without disassembling anything further.",
    },
    {
      title: "Charging Chain Verification",
      desc: "Port, flex, fuses and the tristar/charging IC are tested in sequence so we can tell you whether it is a five-minute clean or a board-level repair.",
    },
    {
      title: "Sensor & Biometric Test Suite",
      desc: "Face ID dot projector, flood illuminator, proximity, ambient light, accelerometer, gyroscope, barometer and haptics are each exercised individually.",
    },
    {
      title: "Radio & Connectivity Sweep",
      desc: "Cellular, Wi-Fi, Bluetooth, GPS, NFC and both SIM paths are checked for signal strength and dropouts against a known-good reference.",
    },
    {
      title: "Written Quote & Honest Recommendation",
      desc: "You get a plain-English report of what is wrong, what it costs to fix, and — when the repair costs more than the device is worth — a straight recommendation not to bother.",
    },
  ],
  scope: {
    canDo: [
      "Free 34-point diagnostic with a written report, no obligation",
      "Board-level fault isolation with DC supply and thermal imaging",
      "Audit of previous third-party repairs and what was damaged",
      "Micro-soldering repairs: PMIC, tristar, audio IC, backlight, trace work",
      'Honest "not worth repairing" verdicts with data recovery instead',
    ],
    cannotDo: [
      "Bypass Activation Lock or iCloud — we will not touch a locked device without proof of ownership",
      "Unlock, jailbreak or remove passcodes",
      "Guarantee a repair on a board with catastrophic CPU or NAND failure",
    ],
    note: "Proof of ownership is required for any device with Activation Lock. This is a hard rule, and there are no exceptions.",
  },
  seoHeading: "iPhone Diagnostics Dubai — Find the Fault Before You Pay",
  seoIntro: [
    'Searched iphone not turning on dubai or iphone repair diagnostics near me? Most shops will quote a fix by symptom and hope. We measure instead: a bench DC supply shows the exact current the board is drawing, and a thermal camera shows which component is heating up. That is the difference between "probably the battery" and knowing.',
    "The diagnostic is genuinely free and genuinely no-obligation. You get a written report of what is wrong and what it would cost, and if the honest answer is that the repair is not economical, we say so. We would rather lose one job than sell you a repair your iPhone does not need.",
  ],
  seoCards: [
    {
      title: "1. iPhone Not Turning On — Dubai Diagnostics",
      body: "If your **iphone will not turn on in dubai**, we trace it rail by rail on a DC supply. Dead PMIC, collapsed rail, blown fuse or simply a failed battery — we identify which, then quote **only the repair you actually need**.",
    },
    {
      title: "2. Boot Loop & Apple Logo Repair",
      body: "**iphone stuck on apple logo dubai** is usually NAND, a corrupted iOS install or a failing baseband. Each has a completely different fix and cost, so the diagnostic pays for itself before a single screw comes out.",
    },
    {
      title: "3. Charging Fault Diagnosis",
      body: "For an **iphone not charging dubai**, we measure current draw before recommending anything. Most cases are compacted lint cleaned free of charge — not the port replacement other shops quote by default.",
    },
    {
      title: "4. Second Opinion on a Previous Repair",
      body: "Lost Face ID or TrueTone after a cheap fix? Our **iphone repair second opinion dubai** audit documents exactly what was done to your device and what it takes to put right.",
    },
  ],
  faqs: [
    {
      q: "Is the diagnostic really free?",
      a: "Yes — completely free, with no obligation to proceed. We run the full 34-point check, hand you a written report and a quote, and if you decide against the repair you owe nothing and we hand the device straight back.",
    },
    {
      q: "How long does a full diagnostic take?",
      a: "Around 15 minutes for the standard suite. Board-level fault isolation on a device that will not power on can take up to an hour, and we tell you upfront if a case falls into that category.",
    },
    {
      q: "My iPhone will not turn on at all. Is it dead?",
      a: "Usually not. The most common causes are a completely flat or failed battery, a charging IC fault or a single shorted rail — all repairable. Genuine CPU or NAND death is comparatively rare, and the diagnostic tells us which within minutes.",
    },
    {
      q: "Can you tell me if a previous repair damaged my phone?",
      a: "Yes, and we do it often. We document missing screws, torn flexes, unpaired parts, missing gaskets and heat damage, then explain plainly what was done and what it will take to restore the device properly.",
    },
    {
      q: "Do you repair the logic board itself, or only swap parts?",
      a: "We repair boards. Our engineers are trained in Level-4 micro-soldering and handle PMIC and tristar replacement, BGA reballing, copper trace jumping and audio/backlight IC work — repairs that swap-only shops turn away.",
    },
    {
      q: "Can you remove iCloud Activation Lock?",
      a: "No. We do not bypass Activation Lock, remove passcodes or unlock devices under any circumstances. If a device is Activation Locked we need proof of ownership before we will work on it at all.",
    },
  ],
  ctaHeading: "Find Out What Is Actually Wrong — Free",
  ctaSubtext:
    "A 34-point diagnostic with instruments, a written report and an honest quote. No obligation, no pressure, and no charge whether you proceed or not.",
};

export const specialists: Record<SpecialistId, Specialist> = {
  "back-glass": backGlass,
  "water-damage": waterDamage,
  diagnostics,
};
