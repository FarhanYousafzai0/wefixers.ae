import { ArrowLeft, Flame, MapPin, PhoneCall, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { telHref } from "@/config/site";
import { coverageAreaCount } from "@/content/coverage";
import type { DeviceContent } from "@/content/devices";
import { bookingHref, pathFor } from "@/lib/routes";

export function DeviceHero({ device }: { device: DeviceContent }) {
  return (
    <div className="bg-slate-900 text-white pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-40 md:pb-24 relative overflow-hidden">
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
              {device.heroBadge}
            </div>
            <h1 className="text-[1.75rem] leading-tight sm:text-4xl lg:text-5xl font-black text-white tracking-tight sm:leading-none">
              {device.h1} <br className="hidden sm:inline" />
              <span className="text-blue-500">{device.h1Highlight}</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{device.heroSubtext}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans font-medium text-slate-300 pt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-500" /> {coverageAreaCount}+ Dubai areas
              </span>
              <span className="text-slate-500/40 hidden sm:inline">|</span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-blue-500" /> Free collection &amp; return
              </span>
              <span className="text-slate-500/40 hidden sm:inline">|</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 1-year guarantee
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-4">
              <Link
                href={bookingHref(device.bookingName)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer text-center"
              >
                Book a Free Diagnostic
              </Link>
              <a
                href={telHref}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call Now
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 sm:p-6 space-y-4 backdrop-blur-xs">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">At a Glance</p>
            <div className="grid grid-cols-2 gap-4">
              {device.stats.map((stat) => (
                <div key={stat.label} className="space-y-0.5 min-w-0">
                  <p className="text-base sm:text-lg font-black text-white leading-tight break-words">{stat.value}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
