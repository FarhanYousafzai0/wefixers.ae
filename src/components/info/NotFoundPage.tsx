import { Battery, Camera, Droplets, Laptop, MapPin, Search, Smartphone, Tablet } from "lucide-react";
import Link from "next/link";
import { site, telHref } from "@/config/site";
import { locations } from "@/content/locations";
import { locationPath, pathFor, type LocationId } from "@/lib/routes";
import { PageHero } from "./PageHero";

const popularPages = [
  { id: "screen-replacement", icon: Smartphone, label: "iPhone Screen Replacement" },
  { id: "battery-replacement", icon: Battery, label: "iPhone Battery Replacement" },
  { id: "camera-replacement", icon: Camera, label: "iPhone Camera Repair" },
  { id: "macbook", icon: Laptop, label: "MacBook Repair" },
  { id: "ipad", icon: Tablet, label: "iPad Repair" },
  { id: "water-damage", icon: Droplets, label: "Water Damage Recovery" },
  { id: "diagnostics", icon: Search, label: "Free 34-Point Diagnostic" },
  { id: "faqs-page", icon: Search, label: "Repair FAQs" },
];

const areas: LocationId[] = [
  "marina",
  "downtown",
  "palm",
  "jumeirah",
  "jlt",
  "business-bay",
  "dubai-hills",
  "silicon-oasis",
];

export function NotFoundPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen text-left">
      <PageHero>
        <div className="space-y-4">
          <span className="text-[10px] font-black text-blue-400 tracking-widest uppercase bg-blue-900/40 border border-blue-800/60 rounded px-2.5 py-1 inline-block">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
            That page does not exist <br className="hidden sm:inline" />
            <span className="text-blue-500">— but your iPhone can still be fixed</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            The link you followed is broken or the page has moved. Pick a service below, or call us and we will send a
            technician to your door anywhere in Dubai.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              href={pathFor("home")}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              Back to Home
            </Link>
            <a
              href={telHref}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors inline-block"
            >
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </PageHero>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Popular Pages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularPages.map(({ id, icon: Icon, label }) => (
              <Link
                key={id}
                href={pathFor(id)}
                prefetch={false}
                className="flex items-center gap-3 text-left bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-500/50 transition-colors cursor-pointer group shadow-2xs"
              >
                <span className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <span className="text-xs font-black text-gray-900 group-hover:text-blue-600 transition-colors">{label}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Areas We Cover</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {areas.map((id) => (
              <Link
                key={id}
                href={locationPath(id)}
                prefetch={false}
                className="flex items-center gap-2.5 text-left bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-500/50 transition-colors cursor-pointer group shadow-2xs"
              >
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-xs font-black text-gray-900 group-hover:text-blue-600 transition-colors">
                  {locations[id].areaName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
