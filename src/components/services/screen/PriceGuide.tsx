import { CircleCheck, Smartphone, Tag } from "@/components/ui/icons";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { iphoneSeries, type IphoneSeries, REPAIR_TIME } from "@/content/screen-service";
import { bookingHref, modelPath } from "@/lib/routes";
import { Tabs } from "./Tabs";

const tierCell = "bg-slate-50 border border-gray-100 p-2.5 rounded-md text-center";

function ModelCard({ model, href }: { model: string; href?: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 card reveal flex flex-col justify-between shadow-xs">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm sm:text-base font-black text-gray-900">
            {href ? (
              <Link href={href} prefetch={false} className="hover:text-blue-600 transition-colors">
                {model}
              </Link>
            ) : (
              model
            )}
          </h3>
          <span className="text-[9px] font-black text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-sm">
            {REPAIR_TIME}
          </span>
        </div>
        <p className="text-[10px] text-gray-400 uppercase font-black tracking-wider mb-4">Available Screen Tiers</p>
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className={tierCell}>
            <p className="text-[8px] text-gray-400 font-black uppercase">Soft OLED</p>
            <p className="text-[10px] font-black text-gray-900 mt-0.5">On Request</p>
          </div>
          <div className={tierCell}>
            <p className="text-[8px] text-gray-400 font-black uppercase">Refurb Glass</p>
            <p className="text-[10px] font-black text-gray-900 mt-0.5">On Request</p>
          </div>
          <div className={tierCell}>
            <p className="text-[8px] text-blue-600 font-black uppercase">Genuine OEM</p>
            <p className="text-[10px] font-black text-blue-700 mt-0.5">On Request</p>
          </div>
        </div>
      </div>
      <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[9px] text-emerald-600 font-black uppercase flex items-center gap-1">
          <CircleCheck className="w-3.5 h-3.5 text-emerald-600" />
          IP68 Seals Restored
        </span>
        <ButtonLink href={bookingHref(`Screen replacement for ${model}`)} prefetch={false} size="sm" icon={Tag}>
          Get a Quote
        </ButtonLink>
      </div>
    </div>
  );
}

function SeriesPanel({ series }: { series: IphoneSeries }) {
  const href = series.id === "iphone13" ? modelPath("iphone13", "screen") : undefined;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
      {series.models.map((model) => (
        <ModelCard key={model} model={model} href={href} />
      ))}
    </div>
  );
}

const seriesTabs = iphoneSeries.map((series) => ({
  id: series.id,
  label: (
    <>
      <Smartphone className="w-3.5 h-3.5" />
      {series.title}
    </>
  ),
  panel: <SeriesPanel series={series} />,
}));

export function PriceGuide() {
  return (
    <section id="pricing-calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="text-left mb-8 space-y-2">
        <Eyebrow>Model &amp; Tier Guide</Eyebrow>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          iPhone Screen Replacement Dubai — Pricing on Request
        </h2>
        <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
          Every quote is tailored to your exact model and chosen tier. Includes diagnostic check, professional TrueTone EPROM
          programming, free premium doorstep mobile lab service or quick courier delivery anywhere in Dubai. No hidden fees — call
          or WhatsApp us for an instant quote.
        </p>
      </div>
      <Tabs
        name="iphone-series"
        label="iPhone series"
        tabs={seriesTabs}
        defaultTab="iphone15"
        listClassName="flex gap-2 mb-8 overflow-x-auto no-scrollbar -mx-4 px-4 py-1 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
        tabClassName="btn inline-flex items-center gap-1.5 shrink-0 px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer border"
        activeClassName="bg-blue-600 border-blue-600 text-white shadow-xs"
        inactiveClassName="bg-white border-gray-200 text-gray-600 hover:border-gray-300"
      />
    </section>
  );
}
