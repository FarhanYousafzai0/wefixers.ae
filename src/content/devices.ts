import type { Faq } from "@/components/ui/FaqList";
import type { DeviceId } from "@/lib/routes";

export type DeviceIconName =
  | "monitor"
  | "battery"
  | "keyboard"
  | "droplets"
  | "harddrive"
  | "cpu"
  | "fan"
  | "plug"
  | "zap"
  | "shield"
  | "wrench"
  | "camera"
  | "tablet"
  | "pencil"
  | "volume"
  | "search"
  | "power";

export type ProcessStep = { title: string; desc: string };

export interface DeviceContent {
  id: DeviceId;
  heroBadge: string;
  h1: string;
  h1Highlight: string;
  heroSubtext: string;
  /** Preselected service in the booking form. */
  bookingName: string;
  stats: { label: string; value: string }[];
  servicesHeading: string;
  servicesIntro: string;
  services: { icon: DeviceIconName; title: string; desc: string; time: string }[];
  modelsHeading: string;
  modelsIntro: string;
  models: { family: string; years: string; notes: string }[];
  faultsHeading: string;
  faultsIntro: string;
  faults: { icon: DeviceIconName; title: string; desc: string }[];
  processHeading: string;
  processIntro: string;
  process: ProcessStep[];
  scope: { canDo: string[]; cannotDo: string[]; note: string };
  seoHeading: string;
  seoIntro: string[];
  /** `body` marks bold phrases with **double asterisks**. */
  seoCards: { title: string; body: string }[];
  faqs: Faq[];
  ctaHeading: string;
  ctaSubtext: string;
}

const macbook: DeviceContent = {
  id: "macbook",
  heroBadge: "Board-Level Mac Laboratory",
  h1: "MacBook Repair Dubai",
  h1Highlight: "Board-Level, Not Board-Swap",
  heroSubtext:
    "Screen, battery, keyboard, liquid damage and logic-board repair for every MacBook Air and MacBook Pro — Apple Silicon and Intel. We repair boards at component level instead of quoting you a full replacement, and we collect from and return to your door anywhere in Dubai.",
  bookingName: "MacBook Repair",
  stats: [
    { label: "Diagnostic", value: "Free" },
    { label: "Turnaround", value: "24 – 48 hrs" },
    { label: "Guarantee", value: "1 Year" },
    { label: "Collection", value: "Free" },
  ],
  servicesHeading: "What We Repair on a MacBook",
  servicesIntro:
    "Apple quotes most of these as a full top-case or logic-board replacement. We fix the component that actually failed, which is usually a fraction of the price.",
  services: [
    {
      icon: "monitor",
      title: "Display Assembly Replacement",
      desc: "Cracked Retina panels, backlight failure, stage-light effect and flexgate cable faults. Fitted with the correct panel for your exact model and colour, then colour-profile verified.",
      time: "24 – 48 hrs",
    },
    {
      icon: "battery",
      title: "Battery Replacement",
      desc: "Genuine-spec cells for every Air and Pro. Swollen batteries that lift the trackpad or bulge the base are handled with fire-safe tooling and disposed of properly.",
      time: "3 – 5 hrs",
    },
    {
      icon: "keyboard",
      title: "Keyboard & Top Case",
      desc: "Sticking or repeating keys on butterfly-era models, and full top-case replacement on Apple Silicon where the keyboard is riveted in. Individual key caps repaired where possible.",
      time: "24 – 48 hrs",
    },
    {
      icon: "droplets",
      title: "Liquid Damage Recovery",
      desc: "Coffee, water or juice into the keyboard. Full teardown, ultrasonic board bath, corrosion mapping and micro-soldering of damaged rails, filters and connectors.",
      time: "48 – 72 hrs",
    },
    {
      icon: "cpu",
      title: "Logic Board Micro-Soldering",
      desc: "Component-level work: power rails, charging ICs, backlight circuits, USB-C/Thunderbolt controllers, blown fuses and lifted pads under a stereomicroscope.",
      time: "48 – 72 hrs",
    },
    {
      icon: "harddrive",
      title: "SSD & Data Recovery",
      desc: "Data pulled from boards that will not boot, including soldered-NAND Apple Silicon and T2 machines where recovery has to happen through the board itself.",
      time: "Case by case",
    },
    {
      icon: "fan",
      title: "Thermal Service & Fan Repair",
      desc: "Dubai dust clogs MacBook fans fast. Full strip-down clean, fresh high-grade thermal paste and pad replacement — the fix for constant fan noise and throttling.",
      time: "3 – 5 hrs",
    },
    {
      icon: "plug",
      title: "Ports & Charging Faults",
      desc: "USB-C/Thunderbolt ports that no longer charge or connect, MagSafe boards, and audio jacks. We test each port for power delivery and data before and after.",
      time: "24 – 48 hrs",
    },
  ],
  modelsHeading: "Every MacBook We Service",
  modelsIntro:
    "Apple Silicon and the late Intel machines both come with their own well-known failure patterns. Here is what we see on each.",
  models: [
    {
      family: "MacBook Air (M1, M2, M3, M4)",
      years: "2020 – 2025",
      notes:
        "Fanless, so thermal issues are rare. The common jobs are cracked displays, swollen batteries after three or four years, and liquid spills that reach the board through the keyboard.",
    },
    {
      family: 'MacBook Pro 14" & 16" (M1–M4 Pro / Max)',
      years: "2021 – 2025",
      notes:
        "Expensive mini-LED display assemblies, so we always check whether the fault is the panel or the cable first. Also HDMI and SD-slot faults, and MagSafe 3 charging boards.",
    },
    {
      family: 'MacBook Pro 13" (M1, M2)',
      years: "2020 – 2022",
      notes:
        "Touch Bar models with soldered SSD. Battery swelling and USB-C port wear are the two most frequent jobs, plus board-level charging faults.",
    },
    {
      family: 'MacBook Pro 13" / 15" / 16" Intel',
      years: "2016 – 2020",
      notes:
        'Butterfly keyboards that stick or repeat, flexgate display cable failure causing the stage-light effect, T2 complications and, on the 15/16", GPU and thermal problems.',
    },
    {
      family: "MacBook Air Intel (Retina & pre-Retina)",
      years: "2013 – 2019",
      notes:
        "Still very common in Dubai. Batteries, keyboards, hinge and display cable wear, and SSD upgrades — these are the machines where a repair most clearly beats replacing.",
    },
    {
      family: 'MacBook 12" Retina',
      years: "2015 – 2017",
      notes:
        "Single USB-C port that wears out and butterfly keyboard issues. Delicate to open, so it goes to the bench rather than a doorstep repair.",
    },
  ],
  faultsHeading: "Symptoms We See Every Week",
  faultsIntro:
    "Most MacBook faults announce themselves clearly. If yours is on this list, the diagnosis is usually quick and the repair is usually component-level.",
  faults: [
    {
      icon: "power",
      title: "Will Not Power On",
      desc: "No chime, no fan, no screen. Usually a failed charging IC, a shorted power rail or a dead battery — not, as often quoted, a dead logic board.",
    },
    {
      icon: "zap",
      title: "Not Charging / No Green Light",
      desc: "Charger connects but nothing happens, or it charges only at an angle. We measure current draw at the port to separate a cable fault from a board fault.",
    },
    {
      icon: "monitor",
      title: "Stage Light / Uneven Backlight",
      desc: "A bright band along the bottom of the screen or a display that cuts out when opened past 40°. This is flexgate — a display cable that wears through with use.",
    },
    {
      icon: "battery",
      title: "Trackpad Lifting or Case Bulging",
      desc: "A swollen battery pushing the top case upward. Stop using the machine — a swollen cell is a fire risk and can crack the trackpad glass.",
    },
    {
      icon: "keyboard",
      title: "Sticking or Repeating Keys",
      desc: "A single grain of Dubai dust under a butterfly key is enough. Sometimes cleanable, often a top-case job — we tell you honestly which one yours is.",
    },
    {
      icon: "fan",
      title: "Loud Fans and Throttling",
      desc: "Fans at full speed while the machine crawls. Almost always dust-clogged heatsink fins and dried-out thermal paste rather than a hardware failure.",
    },
    {
      icon: "droplets",
      title: "Liquid Spill",
      desc: "Power it off, do not charge it, and get it to us the same day. Corrosion is what kills a board, and it accelerates the moment current flows through it.",
    },
    {
      icon: "search",
      title: "Kernel Panics & Random Restarts",
      desc: "Repeated crash-and-restart cycles. We separate software from hardware first, then trace failing RAM, power delivery or a bad connector.",
    },
  ],
  processHeading: "How a MacBook Repair Runs",
  processIntro:
    "Every machine follows the same path, and you get a written quote before anything is opened beyond the diagnostic.",
  process: [
    {
      title: "Free Collection From Your Address",
      desc: "We collect from your home or office anywhere in Dubai in an anti-static transit case, or you can drop the machine to us. No charge either way.",
    },
    {
      title: "Full Intake Diagnostic",
      desc: "Power draw on a bench supply, thermal imaging over the board, battery cycle count and health, display and port tests, and a check of every sensor and fan.",
    },
    {
      title: "Written Quote Before Any Work",
      desc: "You get the fault, the fix and the price in writing. If we think the repair is not worth it against the machine's value, we will say so.",
    },
    {
      title: "Data Safety Check",
      desc: "We confirm whether your data is at risk before we start and prioritise a backup or recovery if it is. We never browse personal files.",
    },
    {
      title: "Component-Level Repair",
      desc: "Micro-soldering under a stereomicroscope with hot-air and BGA rework where needed — replacing the failed component rather than the whole board.",
    },
    {
      title: "Thermal & Seal Restoration",
      desc: "Heatsinks cleaned, fresh thermal paste and pads applied, and every gasket and screw returned to spec so the machine runs as cool as it did new.",
    },
    {
      title: "30-Point Verification & Return",
      desc: "Stress tests under load, battery charge cycle, every port, camera, speaker and key checked. Then we deliver it back to your door.",
    },
  ],
  scope: {
    canDo: [
      "Board-level micro-soldering: power rails, charging ICs, backlight, USB-C controllers",
      "Display assembly, battery, keyboard, top case, trackpad and speaker replacement",
      "Liquid damage recovery with ultrasonic cleaning and corrosion repair",
      "Data recovery from boards that will not boot, including soldered-NAND machines",
      "Thermal servicing, fan replacement and SSD/RAM upgrades on models that allow it",
    ],
    cannotDo: [
      "Remove Activation Lock, an EFI/firmware password or an iCloud lock",
      "Recover data when the NAND itself is physically destroyed on a T2 or Apple Silicon board",
      "Replace the glass alone on a Retina display — Apple bonds it to the panel as one assembly",
    ],
    note: "Proof of ownership is required for any Mac with Activation Lock or a firmware password. No exceptions, whatever the story.",
  },
  seoHeading: "MacBook Repair Dubai — Component-Level Mac Service",
  seoIntro: [
    "Searching macbook repair dubai or macbook screen replacement near me usually leads to two kinds of quote: an Apple-authorised price for a whole logic board or top case, or a cheap shop that will only swap parts until something works. We sit between them. Our engineers repair the board itself — the charging IC, the backlight circuit, the power rail — which is why a machine written off elsewhere is often a same-week fix here.",
    "That matters most on Apple Silicon, where the SSD is soldered to the logic board. Replacing the board on an M1 or M2 machine means losing everything not backed up, so board-level repair is not just cheaper, it is frequently the only way to get your data back. We diagnose free of charge, quote in writing, and collect from and return to anywhere in Dubai at no cost.",
  ],
  seoCards: [
    {
      title: "1. MacBook Screen Replacement in Dubai",
      body: "For **macbook screen replacement dubai** we fit the correct display assembly for your exact model and finish. On Intel Pros showing the stage-light effect, the fault is often the **flexgate display cable** rather than the panel — a far cheaper repair that most shops never check for.",
    },
    {
      title: "2. MacBook Battery Replacement & Swelling",
      body: "A **macbook battery replacement dubai** takes a few hours with genuine-spec cells. If your trackpad has lifted or the base is bulging, the cell is swollen — stop using it and call us, because that is a fire risk, not a cosmetic problem.",
    },
    {
      title: "3. MacBook Liquid Damage & Board Repair",
      body: "**macbook water damage repair dubai** is our most technical work: ultrasonic board cleaning, corrosion mapping and micro-soldering. The sooner a board reaches us, the better its chances, and data recovery comes first when the board is beyond saving.",
    },
    {
      title: "4. MacBook Not Turning On in Dubai",
      body: "If your **macbook will not turn on**, we trace it rail by rail on a bench supply with a thermal camera before quoting. It is far more often a failed charging IC or shorted rail than the dead logic board you may have been quoted for.",
    },
  ],
  faqs: [
    {
      q: "How much does MacBook repair cost in Dubai?",
      a: "It depends entirely on the fault, so we quote in writing after a free diagnostic rather than publishing a price list. A battery or thermal service is at the low end, a display assembly or board-level repair higher. You approve the number before we start, and if you decide against it you pay nothing.",
    },
    {
      q: "Do you come to my home or office, or do I bring the MacBook to you?",
      a: "Either. MacBook work needs bench equipment — microscopes, ultrasonic cleaners, BGA rework — so the repair happens at the lab rather than in the van. We collect from and return to any address in Dubai free of charge, in an anti-static transit case.",
    },
    {
      q: "Will I lose my data?",
      a: "Not in a normal repair — we work on the hardware and leave the drive untouched. We always recommend a Time Machine or iCloud backup first, and if the machine will not boot we check whether your data is at risk and prioritise recovery before anything else.",
    },
    {
      q: "My MacBook Air M2 is dead. Can you save the files if the board is beyond repair?",
      a: "Often, yes — but this is exactly why board-level repair matters. On Apple Silicon the SSD is soldered to the logic board, so swapping the board loses everything. We work on the original board specifically to keep your data reachable.",
    },
    {
      q: "How long does a MacBook repair take?",
      a: "Most repairs are 24 to 48 hours. Battery and thermal servicing can be same day. Liquid damage and board-level micro-soldering usually need 48 to 72 hours because the ultrasonic clean and dry cycle cannot be rushed.",
    },
    {
      q: "Do you repair MacBooks bought outside the UAE?",
      a: "Yes. Region of purchase makes no difference to a hardware repair, and it does not affect our own warranty on the work. Bear in mind that a non-UAE machine may not carry local Apple warranty coverage.",
    },
    {
      q: "Is the repair guaranteed?",
      a: "Yes — one year on parts and workmanship. If the same fault returns within that period we handle it at no cost, collection included.",
    },
  ],
  ctaHeading: "Get Your MacBook Diagnosed Free",
  ctaSubtext:
    "Free collection anywhere in Dubai, a written quote before any work, and board-level repair instead of an expensive replacement. Tell us the model and the symptom.",
};

const ipad: DeviceContent = {
  id: "ipad",
  heroBadge: "iPad Specialty Bench",
  h1: "iPad Repair Dubai",
  h1Highlight: "Screens, Batteries & Board Work",
  heroSubtext:
    "Cracked glass, ghost touch, dead battery, broken charging port or a bent chassis — we repair every iPad Pro, Air, mini and standard model. Laminated panels are separated in a vacuum chamber, not prised apart, so the display comes back flat and clear.",
  bookingName: "iPad Repair",
  stats: [
    { label: "Diagnostic", value: "Free" },
    { label: "Screen repair", value: "4 – 24 hrs" },
    { label: "Models covered", value: "Since 2017" },
    { label: "Collection", value: "Free" },
  ],
  servicesHeading: "What We Repair on an iPad",
  servicesIntro:
    "iPads are bonded, sealed and full of glass — which is why a rushed repair comes back with a lifting screen or a dead Touch ID. Here is what we do properly.",
  services: [
    {
      icon: "tablet",
      title: "Screen & Digitizer Replacement",
      desc: "Cracked glass and unresponsive touch. On laminated Pro and Air panels the whole assembly is replaced; on non-laminated models we can often fit glass alone and save you most of the cost.",
      time: "4 – 24 hrs",
    },
    {
      icon: "battery",
      title: "Battery Replacement",
      desc: "Genuine-spec cells fitted after controlled adhesive heating. The fix for an iPad that drains overnight, dies at 30% or has started to swell and lift the screen.",
      time: "24 hrs",
    },
    {
      icon: "plug",
      title: "Charging Port Repair",
      desc: "Lightning and USB-C ports that charge intermittently or not at all. On most iPads the port is soldered to the board, so this is micro-soldering, not a plug-in part swap.",
      time: "24 – 48 hrs",
    },
    {
      icon: "droplets",
      title: "Water Damage Recovery",
      desc: "Pool, sea or spill. Full teardown, ultrasonic board bath, corrosion repair and component replacement, with data recovery prioritised if the board is beyond saving.",
      time: "48 – 72 hrs",
    },
    {
      icon: "wrench",
      title: "Bent Chassis & Housing",
      desc: "A bent iPad will never hold a new screen flat. We straighten the frame on an alignment jig first, or fit a new housing where the bend is too severe.",
      time: "48 hrs",
    },
    {
      icon: "camera",
      title: "Camera & Face ID Service",
      desc: "Rear and front camera modules, cracked lens glass, and careful transplanting of the original TrueDepth array so Face ID keeps working after a screen repair.",
      time: "24 hrs",
    },
    {
      icon: "volume",
      title: "Speakers, Mic & Buttons",
      desc: "Distorted or dead speakers, callers who cannot hear you, unresponsive volume or power buttons, and Smart Connector faults on the Pro range.",
      time: "24 hrs",
    },
    {
      icon: "pencil",
      title: "Apple Pencil & Touch Faults",
      desc: "A Pencil that will not pair or skips, ghost touch, and dead touch strips. These are usually digitizer or board faults rather than a Pencil problem.",
      time: "24 – 48 hrs",
    },
  ],
  modelsHeading: "Every iPad We Service",
  modelsIntro:
    "Construction varies enormously across the range, and that decides both what is repairable and what it costs.",
  models: [
    {
      family: 'iPad Pro 11" & 13" (M4, OLED)',
      years: "2024 – 2025",
      notes:
        "Tandem OLED and the thinnest chassis Apple has made. Extremely bend-sensitive, so alignment matters more here than on any other iPad. Bench work only.",
    },
    {
      family: 'iPad Pro 11" & 12.9" (M1, M2)',
      years: "2021 – 2022",
      notes:
        'Laminated mini-LED on the 12.9". Screen and battery are the usual jobs, along with USB-C port micro-soldering and Face ID array transfers.',
    },
    {
      family: "iPad Pro (A12X / A12Z era)",
      years: "2018 – 2020",
      notes:
        "The first Face ID iPads. Bent chassis from bag pressure is very common, and it has to be corrected before any new screen goes on.",
    },
    {
      family: "iPad Air 4, 5 & 6 (M2)",
      years: "2020 – 2024",
      notes:
        "Laminated display with Touch ID in the power button. That button assembly must be transplanted from the original — a new one can never be paired.",
    },
    {
      family: "iPad (9th & 10th generation)",
      years: "2021 – 2022",
      notes:
        "The 9th gen is non-laminated, so glass-only replacement is possible and much cheaper. The 10th gen is laminated and needs the full assembly.",
    },
    {
      family: "iPad mini 5, 6 & 7",
      years: "2019 – 2024",
      notes:
        "Compact and densely packed. Jelly-scroll complaints on the mini 6 are normal behaviour, not a fault — we will tell you that rather than sell you a screen.",
    },
  ],
  faultsHeading: "Symptoms We See Every Week",
  faultsIntro:
    "Some iPad faults look alarming and are cheap to fix; others look minor and are not. These are the ones we handle most.",
  faults: [
    {
      icon: "tablet",
      title: "Cracked Glass, Display Still Works",
      desc: "The best case. On non-laminated models we replace the glass alone; on laminated ones the assembly goes, but your data and the rest of the device are untouched.",
    },
    {
      icon: "zap",
      title: "Ghost Touch",
      desc: "The screen taps itself or ignores you in patches. Usually a failing digitizer, sometimes a board-level touch IC — the diagnostic separates the two.",
    },
    {
      icon: "battery",
      title: "Swollen Battery Lifting the Screen",
      desc: "A gap opening around the display edge means the cell has swollen. Stop charging it and book urgently — swollen cells are a genuine fire risk.",
    },
    {
      icon: "plug",
      title: "Will Not Charge",
      desc: "Often compacted pocket lint, which we clean out free of charge. When it is not, the port is soldered to the board and needs micro-soldering.",
    },
    {
      icon: "monitor",
      title: "Black Screen but Sounds Work",
      desc: "You can hear notifications but see nothing. Typically a backlight circuit fault on the board rather than a broken panel — a much cheaper repair.",
    },
    {
      icon: "wrench",
      title: "Bent Frame",
      desc: "Pressure in a bag bends the thin chassis. A new screen fitted onto a bent frame will crack again within weeks, so the frame is always straightened first.",
    },
    {
      icon: "shield",
      title: "Touch ID Stopped Working",
      desc: "After a previous repair, Touch ID often stops for good because the original button was not transplanted. We always transfer yours — a new one cannot be paired.",
    },
    {
      icon: "droplets",
      title: "Liquid Damage",
      desc: "iPads have no water resistance rating at all. Power it off, do not charge it, and get it to us the same day before corrosion spreads across the board.",
    },
  ],
  processHeading: "How an iPad Repair Runs",
  processIntro:
    "The order matters. Skipping the frame check or rushing the adhesive cure is why cheap iPad repairs lift within a month.",
  process: [
    {
      title: "Free Collection From Your Address",
      desc: "We collect anywhere in Dubai in a padded transit case, or you can drop it to us. iPad work is bench work, so it is not done at your door.",
    },
    {
      title: "Diagnostic & Frame Inspection",
      desc: "Touch, display, battery health, charging draw, cameras, speakers and buttons — plus a straightness check on the chassis, which decides whether a new screen can even sit flat.",
    },
    {
      title: "Written Quote & Panel Options",
      desc: "We tell you whether your model allows glass-only replacement or needs the full assembly, quote both where the choice exists, and let you decide.",
    },
    {
      title: "Controlled Thermal Separation",
      desc: "The display is released on a heat plate at a controlled temperature and lifted with suction, protecting the digitizer flex cables that a pry tool tears.",
    },
    {
      title: "Frame Straightening",
      desc: "Any bend is corrected on an alignment jig before the new panel goes near the device, so it seats flat and stays sealed.",
    },
    {
      title: "Original Sensor Transfer",
      desc: "Your original Touch ID button or TrueDepth array is transplanted under a microscope. A replacement part can never be paired to your logic board.",
    },
    {
      title: "Vacuum Lamination & Adhesive Cure",
      desc: "For glass-only repairs, glass is bonded to the panel with LOCA in a vacuum chamber. The perimeter adhesive is then clamped and cured, not just pressed by hand.",
    },
    {
      title: "Full Retest & Return",
      desc: "Multi-touch across the whole panel, Apple Pencil tracking, Touch ID or Face ID, cameras, speakers and charging — all verified before it comes back to you.",
    },
  ],
  scope: {
    canDo: [
      "Screen, digitizer and glass-only repair depending on your model",
      "Battery, charging port, camera, speaker and button replacement",
      "Board-level micro-soldering including soldered charging ports and backlight faults",
      "Chassis straightening and full housing replacement",
      "Water damage recovery and data recovery",
    ],
    cannotDo: [
      "Fit a new Touch ID button or Face ID array — Apple pairs them to the board, so only your original can be transplanted",
      "Remove Activation Lock or an iCloud lock",
      "Glass-only repair on laminated Pro and Air panels — Apple bonds them as a single assembly",
    ],
    note: "If Touch ID or Face ID is already dead because a previous shop replaced the original part, no repair can bring it back. We will confirm that during the free diagnostic rather than take your money for a fix that cannot work.",
  },
  seoHeading: "iPad Repair Dubai — Screen, Battery & Board-Level Service",
  seoIntro: [
    "If you searched ipad repair dubai or ipad screen replacement near me, the first thing worth knowing is that iPad repairs are not all equal. A laminated iPad Pro panel and a non-laminated iPad 9th generation are completely different jobs at completely different prices, and a shop that quotes you one flat figure without asking your model is guessing.",
    "The second thing is that iPads bend. Bag pressure warps the thin chassis, and a new screen fitted onto a bent frame will crack again in weeks. We check the frame on every intake and straighten it before fitting anything. Add controlled thermal separation, transplanting your original Touch ID or Face ID hardware, and a proper clamped adhesive cure, and you get a repair that stays sealed instead of lifting at the corner a month later.",
  ],
  seoCards: [
    {
      title: "1. iPad Screen Replacement in Dubai",
      body: "For **ipad screen replacement dubai** we first check whether your model is laminated. On a non-laminated iPad we fit **glass only**, which costs a fraction of a full assembly — a saving most shops will not mention.",
    },
    {
      title: "2. iPad Pro & iPad Air Repair",
      body: "**ipad pro screen replacement dubai** covers every generation up to the M4 OLED. These panels are bonded and bend-sensitive, so they are separated on a heat plate under suction and refitted on an alignment jig.",
    },
    {
      title: "3. iPad Battery Replacement",
      body: "An **ipad battery replacement dubai** with genuine-spec cells fixes overnight drain and sudden shutdowns. If the screen edge has started to lift, the cell is swollen — treat that as urgent, not cosmetic.",
    },
    {
      title: "4. iPad Not Charging or Not Turning On",
      body: "If your **ipad is not charging in dubai**, it is often just compacted lint, which we clean free. When it is not, the port is soldered to the board and needs micro-soldering rather than a part swap.",
    },
  ],
  faqs: [
    {
      q: "How much does iPad screen replacement cost in Dubai?",
      a: "It depends heavily on the model. A non-laminated iPad 9th generation can take a glass-only repair at a fraction of the price, while a laminated iPad Pro needs the full display assembly. Tell us your exact model and we will quote both options where a choice exists.",
    },
    {
      q: "How long does an iPad repair take?",
      a: "Screens are typically 4 to 24 hours depending on whether the adhesive needs a full cure. Batteries are around 24 hours, charging-port micro-soldering 24 to 48, and liquid damage 48 to 72.",
    },
    {
      q: "Will Touch ID or Face ID still work after a screen replacement?",
      a: "Yes, because we transplant your original hardware. Apple cryptographically pairs the Touch ID button and the Face ID array to your logic board, so a brand-new part can never be made to work — any shop that says otherwise is about to break it permanently.",
    },
    {
      q: "My iPad is slightly bent. Can it still be repaired?",
      a: "Usually yes. We straighten the chassis on an alignment jig before fitting the new screen. This step is essential — a panel installed on a bent frame sits under constant stress and cracks again within weeks.",
    },
    {
      q: "Do you repair iPads at my home like you do iPhones?",
      a: "No, and we would rather be honest about why. iPad displays are bonded with strong adhesive and need a heat plate, suction rig, alignment jig and a proper cure cycle. Doing it in a van produces a screen that lifts. We collect and return free of charge across Dubai instead.",
    },
    {
      q: "Will I lose my data during an iPad repair?",
      a: "No. Screen, battery and port repairs do not touch your storage. We still recommend an iCloud backup beforehand as basic insurance, and we will walk you through it if you are unsure.",
    },
    {
      q: "Is my Apple Pencil problem a Pencil fault or an iPad fault?",
      a: "Usually the iPad. If the Pencil skips, disconnects or will not pair, the digitizer or a board-level touch controller is the more common cause. The free diagnostic tells us which, so you do not buy a new Pencil you do not need.",
    },
  ],
  ctaHeading: "Get Your iPad Diagnosed Free",
  ctaSubtext:
    "Free collection and return anywhere in Dubai, a written quote before any work, and your original Touch ID or Face ID hardware kept intact.",
};

export const devices: Record<DeviceId, DeviceContent> = { macbook, ipad };
