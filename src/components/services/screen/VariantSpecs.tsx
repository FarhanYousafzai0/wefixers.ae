import { ShieldAlert, Smartphone } from "lucide-react";
import Link from "next/link";
import { iphone13Variants, type Iphone13Variant } from "@/content/iphone13-screen";
import { bookingHref } from "@/lib/routes";
import { Tabs } from "./Tabs";

const priceTiers = [
  {
    name: "Ultra-Premium Soft OLED",
    detail: "Perfect color contrast, Standard 60Hz",
    cardClass: "bg-slate-800/50 border-slate-800",
    priceClass: "text-blue-400",
    recommended: false,
  },
  {
    name: "Refurbished original panel",
    detail: "Genuine Apple OLED matrix + pristine glass",
    cardClass: "bg-slate-800/50 border-slate-800",
    priceClass: "text-indigo-400",
    recommended: false,
  },
  {
    name: "Genuine Original OEM",
    detail: "Original Samsung/LG panel, Full ProMotion",
    cardClass: "bg-blue-950/40 border-blue-900/40",
    priceClass: "text-emerald-400",
    recommended: true,
  },
];

function HardwareProfile({ variant }: { variant: Iphone13Variant }) {
  const specs = [
    { label: "Panel Matrix Type", value: variant.screenType },
    { label: "Diagonal Area", value: variant.size },
    { label: "Display Resolution", value: variant.resolution },
    { label: "Brightness Index", value: variant.brightness },
    { label: "Protection Level", value: variant.protection, wide: true },
  ];

  return (
    <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Smartphone className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-gray-900">{variant.name} Hardware Profile</h3>
          <p className="text-[10px] text-gray-400 uppercase font-black">Guaranteed Factory-spec panel match</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {specs.map(({ label, value, wide }) => (
          <div key={label} className={`bg-slate-50 p-3 rounded-lg border border-gray-100 ${wide ? "sm:col-span-2" : ""}`}>
            <p className="text-[10px] font-black text-gray-400 uppercase">{label}</p>
            <p className="text-gray-900 font-bold mt-1">{value}</p>
          </div>
        ))}
      </div>
      <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-900 flex gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-black uppercase tracking-wide">Common Failure Diagnostic</p>
          <p className="text-xs text-amber-800 leading-relaxed mt-1">{variant.commonIssue}</p>
        </div>
      </div>
    </div>
  );
}

function PriceCard({ variant }: { variant: Iphone13Variant }) {
  return (
    <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-6 border border-slate-800 shadow-xl space-y-6">
      <div className="space-y-1">
        <span className="text-[9px] text-blue-400 font-black tracking-widest uppercase">Dubai Honest Pricing</span>
        <h3 className="text-base font-black uppercase text-white">Repair Price on Request</h3>
        <p className="text-slate-400 text-xs">
          Request an instant personalized quote for the premium iPhone 13 series display. All-inclusive with free on-site service.
        </p>
      </div>
      <div className="space-y-3">
        {priceTiers.map(({ name, detail, cardClass, priceClass, recommended }) => (
          <div key={name} className={`flex items-center justify-between p-3.5 border rounded-lg ${cardClass}`}>
            <div>
              {recommended ? (
                <div className="flex items-center gap-1">
                  <h4 className="text-xs font-black text-white">{name}</h4>
                  <span className="bg-emerald-500/10 text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
                    Highly Recommended
                  </span>
                </div>
              ) : (
                <h4 className="text-xs font-black text-slate-200">{name}</h4>
              )}
              <p className="text-[9px] text-slate-400">{detail}</p>
            </div>
            <div className="text-right">
              <p className={`text-[10px] font-extrabold uppercase tracking-normal whitespace-nowrap ${priceClass}`}>
                Lowest Price on Demand
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-2 border-t border-slate-800 space-y-3">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Call-out &amp; On-site Repair Fees:</span>
          <span className="font-bold text-emerald-400">FREE</span>
        </div>
        <div className="flex justify-between text-xs text-slate-300">
          <span>Repair Lead Time:</span>
          <span className="font-bold text-blue-400">{variant.estimatedTime}</span>
        </div>
      </div>
      <Link
        href={bookingHref(`iPhone 13 Series - ${variant.name}`)}
        prefetch={false}
        className="block text-center w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer border border-blue-600"
      >
        Book {variant.name}
      </Link>
    </div>
  );
}

const variantTabs = iphone13Variants.map((variant) => ({
  id: variant.id,
  label: (
    <>
      <span className="text-[9px] block font-black uppercase text-gray-400">{variant.tabCaption}</span>
      <span className="text-xs sm:text-sm font-black block mt-0.5 whitespace-nowrap">{variant.tabLabel}</span>
    </>
  ),
  panel: (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <HardwareProfile variant={variant} />
      <PriceCard variant={variant} />
    </div>
  ),
}));

export function VariantSpecs() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-left mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Interactive Specs Calculator</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Select Your iPhone 13 Variant</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
          Choose your specific model to see individual hardware display specifications, factory glass properties, and localized honest
          transparent pricing with WeFixers.
        </p>
      </div>
      <Tabs
        name="iphone13-variant"
        label="iPhone 13 variants"
        tabs={variantTabs}
        defaultTab="pro"
        listClassName="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-8"
        tabClassName="p-3.5 rounded-xl border text-center transition-all cursor-pointer"
        activeClassName="bg-blue-600 border-blue-600 text-white shadow-md"
        inactiveClassName="bg-white border-gray-200 text-gray-600 hover:border-gray-300"
      />
    </section>
  );
}
