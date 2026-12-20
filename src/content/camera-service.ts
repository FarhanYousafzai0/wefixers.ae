import { Aperture, Camera, CameraOff, Focus, ShieldAlert, Sparkles, Video, ZoomIn } from "@/components/ui/icons";
import type { IconCard, LocalTopic, PriceTier, SeriesSummary } from "@/components/services/hub/types";
import type { Faq } from "@/components/ui/FaqList";

export interface CameraSeries extends SeriesSummary {
  system: string;
  models: { name: string; rear: string; front: string }[];
}

export const cameraSeries: CameraSeries[] = [
  {
    id: "iphone17",
    title: "iPhone 17 Series",
    system: "Pro Fusion 48MP system with up to 8x telephoto and an 18MP front camera",
    commonIssue: "Telephoto rattle/shake, black camera preview, or blurry ultra-wide shots after a drop.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 17 Pro Max", rear: "48MP Fusion + 48MP Ultra-Wide + 48MP Telephoto", front: "18MP Center Stage" },
      { name: "iPhone 17 Pro", rear: "48MP Fusion + 48MP Ultra-Wide + 48MP Telephoto", front: "18MP Center Stage" },
      { name: "iPhone 17 Air", rear: "48MP Fusion (single)", front: "18MP Center Stage" },
      { name: "iPhone 17", rear: "48MP Fusion + 48MP Ultra-Wide", front: "18MP Center Stage" },
    ],
  },
  {
    id: "iphone16",
    title: "iPhone 16 Series",
    system: "48MP Fusion main camera, 5x tetraprism telephoto on Pro, 12MP front",
    commonIssue: 'Camera Control faults, foggy lens, telephoto failure, or "Unknown Part" camera message.',
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 16 Pro Max", rear: "48MP Fusion + 48MP Ultra-Wide + 12MP 5x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 16 Pro", rear: "48MP Fusion + 48MP Ultra-Wide + 12MP 5x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 16 Plus", rear: "48MP Fusion + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone 16", rear: "48MP Fusion + 12MP Ultra-Wide", front: "12MP TrueDepth" },
    ],
  },
  {
    id: "iphone15",
    title: "iPhone 15 Series",
    system: "48MP main sensor, 5x tetraprism on Pro Max, 12MP TrueDepth front",
    commonIssue: "Blurry or shaking photos (broken OIS), black preview, or cracked rear lens glass.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 15 Pro Max", rear: "48MP Main + 12MP Ultra-Wide + 12MP 5x Tetraprism", front: "12MP TrueDepth" },
      { name: "iPhone 15 Pro", rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 15 Plus", rear: "48MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone 15", rear: "48MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
    ],
  },
  {
    id: "iphone14",
    title: "iPhone 14 Series",
    system: "48MP Pro main sensor / 12MP dual on standard, 12MP TrueDepth front",
    commonIssue: "Vibrating/blurry camera (OIS failure), black screen, or autofocus that hunts.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 14 Pro Max", rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 14 Pro", rear: "48MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 14 Plus", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone 14", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
    ],
  },
  {
    id: "iphone13",
    title: "iPhone 13 Series",
    system: "12MP dual / triple Pro system with sensor-shift OIS, 12MP front",
    commonIssue: "Cracked rear lens glass, shaking camera, or no focus after a drop.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 13 Pro Max", rear: "12MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 13 Pro", rear: "12MP Main + 12MP Ultra-Wide + 12MP 3x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 13", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone 13 Mini", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
    ],
  },
  {
    id: "iphone12",
    title: "iPhone 12 Series",
    system: "12MP dual / triple Pro system, LiDAR on Pro, 12MP front",
    commonIssue: "Foggy lens, dust on the sensor, black camera, or failed ultra-wide.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 12 Pro Max", rear: "12MP Main + 12MP Ultra-Wide + 12MP 2.5x Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 12 Pro", rear: "12MP Main + 12MP Ultra-Wide + 12MP Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 12", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone 12 Mini", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
    ],
  },
  {
    id: "iphone11",
    title: "iPhone 11 Series",
    system: "12MP dual / triple system, 12MP (Pro) or 7MP (XR) front",
    commonIssue: "Cracked lens glass, blurry shots, black preview, or unresponsive front camera.",
    estimatedTime: "30 Minutes",
    models: [
      { name: "iPhone 11 Pro Max", rear: "12MP Main + 12MP Ultra-Wide + 12MP Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 11 Pro", rear: "12MP Main + 12MP Ultra-Wide + 12MP Telephoto", front: "12MP TrueDepth" },
      { name: "iPhone 11", rear: "12MP Main + 12MP Ultra-Wide", front: "12MP TrueDepth" },
      { name: "iPhone XR / XS", rear: "12MP (XR) / 12MP dual (XS)", front: "7MP TrueDepth" },
    ],
  },
];

export const cameraSymptoms: IconCard[] = [
  {
    icon: CameraOff,
    title: "Black Camera Screen",
    desc: "The camera app opens to a black or frozen preview — usually a failed camera module or a disconnected flex cable.",
  },
  {
    icon: Aperture,
    title: "Blurry, Hazy Photos",
    desc: "Every shot looks soft or foggy even when clean — the lens element or sensor has been damaged internally.",
  },
  {
    icon: Video,
    title: "Shaking / Vibrating Camera",
    desc: "You hear a rattle and the preview vibrates — the optical image stabilisation (OIS) coil has broken loose.",
  },
  {
    icon: Focus,
    title: "Camera Won't Focus",
    desc: "The lens hunts back and forth and never locks focus — a worn autofocus motor that needs a module swap.",
  },
  {
    icon: ShieldAlert,
    title: "Cracked Rear Lens Glass",
    desc: "The protective camera lens glass is shattered, letting in dust and ruining photos — a quick lens-only fix.",
  },
  {
    icon: Sparkles,
    title: "Spots, Flares or Green Dots",
    desc: "Strange light flares, purple haze or dust specks appear in photos — a sign of internal contamination or damage.",
  },
];

export const cameraRepairs: IconCard[] = [
  {
    icon: Camera,
    title: "Rear / Back Camera Replacement",
    desc: "Full main, ultra-wide and telephoto module swap with genuine-grade parts, restoring autofocus, OIS and Night mode.",
  },
  {
    icon: Aperture,
    title: "Camera Lens Glass Replacement",
    desc: "Cracked rear lens glass only? We replace the protective sapphire lens cover without changing the whole module — fast and affordable.",
  },
  {
    icon: Focus,
    title: "Front / Selfie Camera Repair",
    desc: "TrueDepth front camera replacement that keeps Face ID intact, fixing black selfies and FaceTime focus faults.",
  },
  {
    icon: ZoomIn,
    title: "Telephoto & OIS Repair",
    desc: "Specialist repair for shaking, rattling or dead telephoto zoom lenses and broken optical image stabilisation.",
  },
];

export const cameraFaqs: Faq[] = [
  {
    q: "How much does an iPhone camera replacement cost in Dubai, and how long does it take?",
    a: "It depends on your exact model and whether you need the rear camera module, the front (selfie) camera, or just the cracked lens glass. Most camera repairs are completed in about 30 minutes at your doorstep. Request an instant quote and our technician confirms the all-inclusive price up-front — free call-out anywhere in Dubai.",
  },
  {
    q: "My rear camera lens glass is cracked but photos still work — can you replace just the glass?",
    a: "Yes. If the camera still functions, we perform a lens-only repair: we remove the shattered sapphire lens cover and fit a new one without replacing the entire module. This stops dust ingress and lens flare, and costs far less than a full camera change.",
  },
  {
    q: "Will Face ID still work after a front camera replacement?",
    a: "Yes. The front TrueDepth camera shares the Face ID sensor array. Our trained technicians carefully transfer and re-seat the original biometric components under microscopes, so Face ID continues to work flawlessly after a front camera repair.",
  },
  {
    q: "Do you offer iPhone camera repair near me — at home or office?",
    a: 'Absolutely. Our HEPA-filtered mobile labs bring the full camera replacement to your doorstep in Dubai Marina, JLT, Palm Jumeirah, Jumeirah, Downtown Dubai, Business Bay, Al Barsha and Arabian Ranches. Search "iphone camera repair near me" and we come to you — same-day, with no call-out fee.',
  },
  {
    q: "My camera is shaking and making a rattling noise — what causes that?",
    a: "That is a failed Optical Image Stabilisation (OIS) module, usually after a drop. The magnetic coils that steady the lens have come loose, blurring photos and videos. We replace the camera module with a genuine-grade part and the rattle and blur disappear completely.",
  },
  {
    q: "Do you use genuine cameras and what warranty do I get?",
    a: "We fit genuine and genuine-grade OEM camera modules, never cheap copies that lose Night mode or autofocus. Every camera replacement is backed by a parts-and-labour warranty. If you notice blur, dust or any fault, our technician revisits and replaces the module at no extra cost.",
  },
];

export const cameraChecklist = [
  "Genuine OEM camera modules",
  "Autofocus, OIS & Night mode restored",
  "Face ID-safe front camera transfer",
  "Dust-free clean-bench sensor install",
];

export const cameraPriceTiers: PriceTier[] = [
  { name: "Camera Lens Glass Only", note: "Cracked lens cover swap, camera still works", tone: "blue" },
  { name: "Front / Selfie Camera", note: "TrueDepth module, Face ID preserved", tone: "indigo" },
  { name: "Genuine Rear Camera Module", note: "Full OIS, Night mode & autofocus restored", tone: "emerald", recommended: true },
];

export const cameraGuide = [
  `A modern iPhone camera replacement is delicate, multi-sensor surgery. Today's iPhones pack a 48MP main sensor, ultra-wide and periscope telephoto lenses, all stabilised by magnetic OIS coils. A single drop can crack the lens glass, jam the autofocus motor, or shake the OIS loose — and on iPhone 15 and 16, an unauthorised camera swap can even show an "Unknown Part" message. At WeFixers we fit genuine modules and re-pair them so every feature works.`,
  'Dust is the enemy of a clean camera, so we never do open-air repairs. Every iPhone camera change is performed inside our HEPA-filtered mobile cleanroom and finished with a new IP68 gasket, which is why so many residents searching for an "iphone camera repair near me" choose our doorstep service across Dubai.',
];

export const cameraTopics: LocalTopic[] = [
  {
    title: "1. iPhone Camera Replacement Near Me in Dubai",
    body: [
      "Searched ",
      { strong: "iphone camera replacement near me" },
      "? Our doorstep mobile lab brings a genuine ",
      { strong: "iphone camera repair" },
      " to your home or office across Dubai, finishing the dust-free swap in about 30 minutes with zero call-out fees.",
    ],
  },
  {
    title: "2. iPhone Back / Rear Camera Replacement",
    body: [
      "The main camera takes the hardest hits. Our ",
      { strong: "iphone back camera replacement" },
      " swaps the full rear module with a genuine part, restoring OIS, Night mode and sharp autofocus on every lens.",
    ],
  },
  {
    title: "3. Cracked iPhone Camera Lens Glass Replacement",
    body: [
      "If the camera still works, choose our affordable ",
      { strong: "iphone camera lens replacement" },
      " — we change only the shattered sapphire lens cover to stop dust and flare, saving you the cost of a full module.",
    ],
  },
  {
    title: "4. iPhone Front Camera Repair & Camera Not Focusing",
    body: [
      "From black selfies to a ",
      { strong: "iphone camera not focusing" },
      ", our ",
      { strong: "iphone front camera repair" },
      " replaces the TrueDepth module while preserving Face ID — something most local kiosks cannot guarantee.",
    ],
  },
];
