import { CalendarCheck } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookingHref } from "@/lib/routes";

export type PriceTier = {
  name: string;
  detail: string;
  accent: "blue" | "indigo" | "emerald";
  /** Badge text. Setting it also highlights the row. */
  recommended?: string;
};

type Props = {
  title: string;
  intro: string;
  tiers: PriceTier[];
  feesLabel: string;
  leadTimeLabel: string;
  leadTime: string;
  bookLabel: string;
  bookingService: string;
};

const accentText: Record<PriceTier["accent"], string> = {
  blue: "text-blue-400",
  indigo: "text-indigo-400",
  emerald: "text-emerald-400",
};

export function PriceCard({ title, intro, tiers, feesLabel, leadTimeLabel, leadTime, bookLabel, bookingService }: Props) {
  return (
    <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-6 border border-slate-800 shadow-xl space-y-6">
      <div className="space-y-1">
        <span className="text-[9px] text-blue-400 font-black tracking-widest uppercase">Dubai Honest Pricing</span>
        <h3 className="text-base font-black uppercase text-white">{title}</h3>
        <p className="text-slate-400 text-xs">{intro}</p>
      </div>
      <div className="space-y-3">
        {tiers.map((tier) => (
          <TierRow key={tier.name} tier={tier} />
        ))}
      </div>
      <div className="pt-2 border-t border-slate-800 space-y-3">
        <div className="flex justify-between text-xs text-slate-300">
          <span>{feesLabel}</span>
          <span className="font-bold text-emerald-400">FREE</span>
        </div>
        <div className="flex justify-between text-xs text-slate-300">
          <span>{leadTimeLabel}</span>
          <span className="font-bold text-blue-400">{leadTime}</span>
        </div>
      </div>
      <ButtonLink href={bookingHref(bookingService)} prefetch={false} icon={CalendarCheck} arrow className="w-full">
        {bookLabel}
      </ButtonLink>
    </div>
  );
}

function TierRow({ tier }: { tier: PriceTier }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 p-3.5 border rounded-lg ${
        tier.recommended ? "bg-blue-950/40 border-blue-900/40" : "bg-slate-800/50 border-slate-800"
      }`}
    >
      <div>
        {tier.recommended ? (
          <div className="flex items-center flex-wrap gap-x-1.5 gap-y-1">
            <h4 className="text-xs font-black text-white">{tier.name}</h4>
            <span className="bg-emerald-500/10 text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
              {tier.recommended}
            </span>
          </div>
        ) : (
          <h4 className="text-xs font-black text-slate-200">{tier.name}</h4>
        )}
        <p className="text-[9px] text-slate-400">{tier.detail}</p>
      </div>
      <p className={`text-[10px] font-extrabold uppercase tracking-normal text-right min-w-18 ${accentText[tier.accent]}`}>
        Lowest Price on Demand
      </p>
    </div>
  );
}
