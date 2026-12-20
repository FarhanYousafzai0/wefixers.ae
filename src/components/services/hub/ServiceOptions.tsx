import { MapPin, Truck, Zap } from "@/components/ui/icons";
import { BadgeIntro } from "./SectionIntro";

const options = [
  {
    key: "doorstep",
    icon: Zap,
    eyebrow: "Option 1: Ultimate Speed",
    title: "On-Site Doorstep Mobile Lab",
    tag: "FREE TRAVEL",
    iconTone: "bg-blue-50 text-blue-600 border-blue-100",
    textTone: "text-blue-600",
    footerTone: "text-blue-600 bg-blue-50 border-blue-100/50",
    tagTone: "bg-blue-600",
  },
  {
    key: "pickup",
    icon: Truck,
    eyebrow: "Option 2: Pick & Delivery",
    title: "Free Pickup, Repair & Delivery",
    tag: "2-HOUR RETURN",
    iconTone: "bg-indigo-50 text-indigo-600 border-indigo-100",
    textTone: "text-indigo-600",
    footerTone: "text-indigo-600 bg-indigo-50 border-indigo-100/50",
    tagTone: "bg-indigo-600",
  },
  {
    key: "walkIn",
    icon: MapPin,
    eyebrow: "Option 3: Direct Lab Visit",
    title: "Walk-In Specialty Lab (JBR)",
    tag: "WALK-IN READY",
    iconTone: "bg-emerald-50 text-emerald-600 border-emerald-100",
    textTone: "text-emerald-600",
    footerTone: "text-emerald-600 bg-emerald-50 border-emerald-100/50",
    tagTone: "bg-emerald-600",
  },
] as const;

type OptionKey = (typeof options)[number]["key"];

type Props = {
  title: string;
  description: string;
  /** e.g. "20-Min Doorstep Swap" */
  doorstepTime: string;
  copy: Record<OptionKey, string>;
};

export function ServiceOptions({ title, description, doorstepTime, copy }: Props) {
  const footers: Record<OptionKey, string> = {
    doorstep: doorstepTime,
    pickup: "Door-to-Door Service",
    walkIn: "JBR Murjan 1 Location",
  };

  return (
    <section className="bg-[#fafbfc] border-b border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BadgeIntro eyebrow="Premium Service Convenience" title={title} description={description} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map(({ key, icon: Icon, ...option }) => (
            <div
              key={key}
              className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 card reveal shadow-2xs flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center border ${option.iconTone}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className={`text-[9px] font-black tracking-wider uppercase ${option.textTone}`}>{option.eyebrow}</span>
                  <h3 className="font-black text-gray-900 text-base tracking-tight font-sans">{option.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{copy[key]}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200/60 mt-auto">
                <div
                  className={`text-[10px] font-bold border p-2 rounded flex items-center justify-between ${option.footerTone}`}
                >
                  <span className="flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {footers[key]}
                  </span>
                  <span className={`text-white font-extrabold text-[8px] px-2 py-0.5 rounded ${option.tagTone}`}>
                    {option.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
