import { locationIds } from "@/content/locations";

export type LocationId = "marina" | "downtown" | "palm" | "jumeirah" | "jlt" | "business-bay" | "dubai-hills" | "silicon-oasis";
export type ModelId = "iphone13" | "iphone14" | "iphone15" | "iphone16" | "iphone17";
export type RepairKind = "screen" | "battery" | "camera";
export type SpecialistId = "back-glass" | "water-damage" | "diagnostics";
export type DeviceId = "macbook" | "ipad";

export const MODEL_IDS: ModelId[] = ["iphone13", "iphone14", "iphone15", "iphone16", "iphone17"];

/** Stable page ids used by content files, mapped to their public URL. */
const STATIC_PATHS = {
  home: "/",
  "guidelines-page": "/guidelines",
  "faqs-page": "/faqs",
  "screen-replacement": "/iphone-screen-replacement-dubai",
  "battery-replacement": "/iphone-battery-replacement-dubai",
  "camera-replacement": "/iphone-camera-replacement-dubai",
  macbook: "/macbook-repair-dubai",
  ipad: "/ipad-repair-dubai",
  "back-glass": "/iphone-back-glass-replacement-dubai",
  "water-damage": "/iphone-water-damage-repair-dubai",
  diagnostics: "/iphone-diagnostics-dubai",
} as const;

const LOCATION_SLUGS: Record<LocationId, string> = {
  marina: "marina",
  downtown: "downtown",
  palm: "palm",
  jumeirah: "jumeirah",
  jlt: "jlt",
  "business-bay": "business-bay",
  "dubai-hills": "hills",
  "silicon-oasis": "silicon-oasis",
};

export const locationPath = (id: LocationId) => `/iphone-repair-dubai-${LOCATION_SLUGS[id]}`;
export const modelPath = (model: ModelId, kind: RepairKind) =>
  `/iphone-${model.slice("iphone".length)}-${kind}-replacement-dubai`;

/**
 * Resolve any page id to a URL. Accepts `iphone14-screen`, `location-marina`,
 * a static id, or a homepage section id such as `booking-form`.
 */
export function pathFor(id: string): string {
  if (id in STATIC_PATHS) return STATIC_PATHS[id as keyof typeof STATIC_PATHS];
  const model = /^(iphone1[3-7])-(screen|battery|camera)$/.exec(id);
  if (model) return modelPath(model[1] as ModelId, model[2] as RepairKind);
  if (id.startsWith("location-")) return locationPath(id.slice("location-".length) as LocationId);
  return `/#${id}`;
}

/** Link to the booking form, optionally with the service preselected. */
export function bookingHref(service?: string): string {
  return service ? `/?service=${encodeURIComponent(service)}#booking-form` : "/#booking-form";
}

export type PageDef =
  | { slug: string; type: "service"; kind: RepairKind }
  | { slug: string; type: "model"; kind: RepairKind; model: ModelId }
  | { slug: string; type: "specialist"; id: SpecialistId }
  | { slug: string; type: "device"; id: DeviceId }
  | { slug: string; type: "location"; id: LocationId };

const slugOf = (path: string) => path.slice(1);
const KINDS: RepairKind[] = ["screen", "battery", "camera"];

/** Every landing page rendered by app/[slug]. */
export const landingPages: PageDef[] = [
  ...KINDS.map((kind): PageDef => ({ slug: slugOf(pathFor(`${kind}-replacement`)), type: "service", kind })),
  ...(["macbook", "ipad"] as const).map((id): PageDef => ({ slug: slugOf(pathFor(id)), type: "device", id })),
  ...(["back-glass", "water-damage", "diagnostics"] as const).map(
    (id): PageDef => ({ slug: slugOf(pathFor(id)), type: "specialist", id }),
  ),
  ...KINDS.flatMap((kind) =>
    MODEL_IDS.map((model): PageDef => ({ slug: slugOf(modelPath(model, kind)), type: "model", kind, model })),
  ),
  ...(locationIds as LocationId[]).map((id): PageDef => ({ slug: slugOf(locationPath(id)), type: "location", id })),
];

export const findLandingPage = (slug: string) => landingPages.find((page) => page.slug === slug);
