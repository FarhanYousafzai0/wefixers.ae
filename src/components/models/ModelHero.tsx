import { CircleCheck, Clock, Flame, MapPin, ShieldCheck } from "@/components/ui/icons";
import type { ReactNode } from "react";
import type { ModelContent } from "./types";

type Props = {
  content: ModelContent;
  service: string;
  turnaround: string;
  assurance: string;
  /** Highlights card beside the headline. */
  children: ReactNode;
};

export function ModelHero({ content, service, turnaround, assurance, children }: Props) {
  return (
    <div className="bg-slate-900 text-white pt-24 pb-14 sm:py-32 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-blue-900/40 border border-blue-800/60 rounded text-[10px] text-blue-400 font-black tracking-widest uppercase">
              <Flame className="w-3.5 h-3.5 text-blue-500" />
              {content.heroBadge}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
              {content.seriesName} {service} <br className="hidden sm:inline" />
              <span className="text-blue-500">{content.heroLocations}</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{content.heroSubtext}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-sans font-medium text-slate-300 pt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-500" /> Dubai-Wide Coverage
              </span>
              <span className="hidden sm:inline text-slate-500/40">|</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-500" /> {turnaround}
              </span>
              <span className="hidden sm:inline text-slate-500/40">|</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> {assurance}
              </span>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="hero-in bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 space-y-4 backdrop-blur-xs">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroCardHeader({ title, status }: { title: string; status: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</p>
      <span className="text-[9px] font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
        {status}
      </span>
    </div>
  );
}

export function HeroChecklist({ items, divided = false }: { items: string[]; divided?: boolean }) {
  return (
    <div className={`space-y-2.5 ${divided ? "pt-2 border-t border-slate-700/60" : ""}`}>
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2 text-xs">
          <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-slate-200">{item}</span>
        </div>
      ))}
    </div>
  );
}
