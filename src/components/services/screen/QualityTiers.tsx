import Link from "next/link";
import { screenTiers, type ScreenTier } from "@/content/screen-service";
import { bookingHref } from "@/lib/routes";
import { Tabs } from "./Tabs";

function TierPanel({ tier }: { tier: ScreenTier }) {
  const specs = [
    { label: "Brightness Capacity:", value: tier.brightness, valueClass: "text-gray-900" },
    { label: "Color Fidelity:", value: tier.colorAccuracy, valueClass: "text-gray-900" },
    { label: "Touch Frequency:", value: tier.touchSampling, valueClass: "text-gray-900" },
    { label: "Screen Quality:", value: tier.quality, valueClass: "text-emerald-600" },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider rounded-md border border-blue-100">
            {tier.badge}
          </span>
          <span className="text-xs font-black text-gray-400">/ Quality Analysis</span>
        </div>
        <h3 className="text-lg sm:text-xl font-black text-gray-900">{tier.name}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{tier.description}</p>
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs font-black text-gray-900 uppercase">Recommended For:</p>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{tier.recommendedFor}</p>
        </div>
      </div>
      <div className="lg:col-span-5 bg-slate-50 p-5 rounded-lg border border-gray-100 space-y-4">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Specifications Checklist</h4>
        <div className="space-y-3">
          {specs.map(({ label, value, valueClass }) => (
            <div key={label} className="flex justify-between items-center text-xs">
              <span className="text-gray-500">{label}</span>
              <span className={`font-black ${valueClass}`}>{value}</span>
            </div>
          ))}
          <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-200">
            <span className="text-gray-500">Client Cost:</span>
            <span className="font-black text-blue-600 text-sm">{tier.cost}</span>
          </div>
        </div>
        <Link
          href={bookingHref(`Screen Replacement - ${tier.name}`)}
          prefetch={false}
          className="block text-center w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider rounded-md cursor-pointer border border-blue-600"
        >
          Choose This Screen Option
        </Link>
      </div>
    </div>
  );
}

const tierTabs = screenTiers.map((tier) => ({
  id: tier.id,
  label: (
    <>
      <span className="block text-[9px] font-black uppercase tracking-wider text-gray-400">Tier</span>
      <span className="block text-xs sm:text-sm font-black mt-0.5 whitespace-nowrap">{tier.tabLabel}</span>
    </>
  ),
  panel: <TierPanel tier={tier} />,
}));

export function QualityTiers() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="text-left mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Authenticity Matrix</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Understand Your Screen Quality Tiers</h2>
        <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
          We are completely transparent. We don&apos;t hide cheap copy screens under vague generic names. Compare our available tiers below
          and choose what matches your requirement and budget.
        </p>
      </div>
      <Tabs
        name="screen-tier"
        label="Screen quality tiers"
        tabs={tierTabs}
        defaultTab="oem"
        listClassName="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mb-6"
        tabClassName="p-3 rounded-lg text-center cursor-pointer border transition-all"
        activeClassName="bg-white border-blue-600 shadow-sm text-blue-600"
        inactiveClassName="bg-white border-gray-200 text-gray-500 hover:border-gray-300"
      />
    </section>
  );
}
