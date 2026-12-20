import { ArrowLeft, Clock, Flame, MapPin, Navigation, PhoneCall, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { telHref } from "@/config/site";
import type { LocationContent } from "@/content/locations";
import { pathFor } from "@/lib/routes";

export function LocationHero({ location, bookHref }: { location: LocationContent; bookHref: string }) {
  return (
    <div className="bg-slate-900 text-white py-28 sm:py-36 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link
          href={pathFor("home")}
          className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-xs font-black uppercase tracking-wider mb-6 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-blue-900/40 border border-blue-800/60 rounded text-[10px] text-blue-400 font-black tracking-widest uppercase">
              <Flame className="w-3.5 h-3.5 text-blue-500" />
              {location.heroBadge}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
              iPhone Repair <br className="hidden sm:inline" />
              <span className="text-blue-500">{location.heroHighlight}</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{location.heroSubtext}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-sans font-medium text-slate-300 pt-2">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-500" /> Arrives in {location.responseTime}
              </span>
              <span className="text-slate-500/40">|</span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-blue-500" /> No Call-Out Fee
              </span>
              <span className="text-slate-500/40">|</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 1-Year Guarantee
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link
                href={bookHref}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
              >
                Book a {location.shortName} Technician
              </Link>
              <a
                href={telHref}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call Now
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 space-y-4 backdrop-blur-xs">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{location.areaName} Coverage</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white leading-none">{location.responseTime}</p>
              <p className="text-[11px] text-slate-400 font-bold mt-1 uppercase tracking-wider">Typical technician arrival</p>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-700/60 pt-4">{location.arrivalNote}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${location.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" /> View area on map
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
