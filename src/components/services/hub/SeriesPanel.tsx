import { ShieldAlert, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { bookingHref } from "@/lib/routes";
import type { PriceTier, SeriesSummary } from "./types";

const PRICE_TONES: Record<PriceTier["tone"], string> = {
  blue: "text-blue-400",
  indigo: "text-indigo-400",
  emerald: "text-emerald-400",
};

type ProfileProps = {
  icon: LucideIcon;
  title: string;
  caption: string;
  spec: { label: string; value: string };
  failure: { label: string; text: string };
  children: ReactNode;
};

function SeriesProfile({ icon: Icon, title, caption, spec, failure, children }: ProfileProps) {
  return (
    <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-gray-900">{title}</h3>
          <p className="text-[10px] text-gray-400 uppercase font-black">{caption}</p>
        </div>
      </div>
      {children}
      <div className="bg-slate-50 p-3 rounded-lg border border-gray-100">
        <p className="text-[10px] font-black text-gray-400 uppercase">{spec.label}</p>
        <p className="text-gray-900 font-bold mt-1 text-xs">{spec.value}</p>
      </div>
      <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-900 flex gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-black uppercase tracking-wide">{failure.label}</p>
          <p className="text-xs text-amber-800 leading-relaxed mt-1">{failure.text}</p>
        </div>
      </div>
    </div>
  );
}

function PriceRow({ name, note, tone, recommended }: PriceTier) {
  return (
    <div
      className={`flex items-center justify-between p-3.5 border rounded-lg ${
        recommended ? "bg-blue-950/40 border-blue-900/40" : "bg-slate-800/50 border-slate-800"
      }`}
    >
      <div>
        {recommended ? (
          <div className="flex items-center gap-1">
            <h4 className="text-xs font-black text-white">{name}</h4>
            <span className="bg-emerald-500/10 text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
              Recommended
            </span>
          </div>
        ) : (
          <h4 className="text-xs font-black text-slate-200">{name}</h4>
        )}
        <p className="text-[9px] text-slate-400">{note}</p>
      </div>
      <p className={`text-[10px] font-extrabold uppercase tracking-normal whitespace-nowrap ${PRICE_TONES[tone]}`}>
        Lowest Price on Demand
      </p>
    </div>
  );
}

type QuoteProps = {
  heading: string;
  intro: string;
  tiers: PriceTier[];
  leadTime: { label: string; value: string };
  booking: { label: string; service: string };
};

function QuoteCard({ heading, intro, tiers, leadTime, booking }: QuoteProps) {
  return (
    <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-6 border border-slate-800 shadow-xl space-y-6">
      <div className="space-y-1">
        <span className="text-[9px] text-blue-400 font-black tracking-widest uppercase">Dubai Honest Pricing</span>
        <h3 className="text-base font-black uppercase text-white">{heading}</h3>
        <p className="text-slate-400 text-xs">{intro}</p>
      </div>
      <div className="space-y-3">
        {tiers.map((tier) => (
          <PriceRow key={tier.name} {...tier} />
        ))}
      </div>
      <div className="pt-2 border-t border-slate-800 space-y-3">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Call-out &amp; On-site Fees:</span>
          <span className="font-bold text-emerald-400">FREE</span>
        </div>
        <div className="flex justify-between text-xs text-slate-300">
          <span>{leadTime.label}</span>
          <span className="font-bold text-blue-400">{leadTime.value}</span>
        </div>
      </div>
      <Link
        href={bookingHref(booking.service)}
        className="block text-center w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer border border-blue-600"
      >
        {booking.label}
      </Link>
    </div>
  );
}

type Props = {
  series: SeriesSummary;
  icon: LucideIcon;
  part: "Battery" | "Camera";
  /** What the customer books, e.g. "Battery Change". */
  job: string;
  caption: string;
  spec: ProfileProps["spec"];
  leadTimeLabel: string;
  tiers: PriceTier[];
  /** Model list, laid out differently per service. */
  children: ReactNode;
};

export function SeriesPanel({ series, icon, part, job, caption, spec, leadTimeLabel, tiers, children }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <SeriesProfile
        icon={icon}
        title={`${series.title} ${part} Profile`}
        caption={caption}
        spec={spec}
        failure={{ label: `Common ${part} Failure`, text: series.commonIssue }}
      >
        {children}
      </SeriesProfile>
      <QuoteCard
        heading={`${part} Price on Request`}
        intro={`Request an instant personalized quote for your ${series.title} ${job.toLowerCase()}. All-inclusive with free doorstep service.`}
        tiers={tiers}
        leadTime={{ label: leadTimeLabel, value: series.estimatedTime }}
        booking={{ label: `Book ${series.title} ${job}`, service: `${series.title} - ${part} Replacement` }}
      />
    </div>
  );
}
