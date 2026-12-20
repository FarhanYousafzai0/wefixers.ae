import { MapPin, PhoneCall, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BackHomeLink, HeroBadge, PageHero } from "@/components/info/PageHero";
import { telHref } from "@/config/site";
import type { Specialist } from "@/content/specialists";
import { bookingHref } from "@/lib/routes";

export function SpecialistHero({ specialist }: { specialist: Specialist }) {
  return (
    <PageHero>
      <BackHomeLink />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <HeroBadge>{specialist.heroBadge}</HeroBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
            {specialist.h1} <br className="hidden sm:inline" />
            <span className="text-blue-500">{specialist.h1Highlight}</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{specialist.heroSubtext}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-sans font-medium text-slate-300 pt-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-500" />
              Dubai-Wide Coverage
            </span>
            <span className="text-slate-500/40">|</span>
            <span className="flex items-center gap-1">
              <Search className="w-3.5 h-3.5 text-blue-500" />
              Free 34-Point Diagnostic
            </span>
            <span className="text-slate-500/40">|</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              1-Year Guarantee
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              href={bookingHref(specialist.bookingName)}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              Book This Repair
            </Link>
            <a
              href={telHref}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>
        </div>
        <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 space-y-4 backdrop-blur-xs">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">At a Glance</p>
          <div className="grid grid-cols-2 gap-4">
            {specialist.stats.map(({ label, value }) => (
              <div key={label} className="space-y-0.5">
                <p className="text-lg font-black text-white leading-tight">{value}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageHero>
  );
}
