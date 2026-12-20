import { type IconComponent, MapPin, Truck, Zap } from "@/components/ui/icons";
import { BadgeHeading } from "./SectionHeadings";

type Props = {
  title: string;
  description: string;
  doorstep: { body: string; tag: string };
  delivery: { eyebrow: string; body: string };
  walkIn: { body: string };
  /** White section with grey cards instead of the reverse. */
  inverted?: boolean;
};

type Option = {
  icon: IconComponent;
  accent: keyof typeof accents;
  eyebrow: string;
  title: string;
  body: string;
  tag: string;
  pill: string;
};

const accents = {
  blue: {
    icon: "bg-blue-50 text-blue-600 border-blue-100",
    eyebrow: "text-blue-600",
    tag: "text-blue-600 bg-blue-50 border-blue-100/50",
    pill: "bg-blue-600",
  },
  indigo: {
    icon: "bg-indigo-50 text-indigo-600 border-indigo-100",
    eyebrow: "text-indigo-600",
    tag: "text-indigo-600 bg-indigo-50 border-indigo-100/50",
    pill: "bg-indigo-600",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-600 border-emerald-100",
    eyebrow: "text-emerald-600",
    tag: "text-emerald-600 bg-emerald-50 border-emerald-100/50",
    pill: "bg-emerald-600",
  },
};

export function ServiceOptions({ title, description, doorstep, delivery, walkIn, inverted = false }: Props) {
  const options: Option[] = [
    {
      icon: Zap,
      accent: "blue",
      eyebrow: "Option 1: Ultimate Speed",
      title: "On-Site Doorstep Mobile Lab",
      body: doorstep.body,
      tag: doorstep.tag,
      pill: "FREE TRAVEL",
    },
    {
      icon: Truck,
      accent: "indigo",
      eyebrow: delivery.eyebrow,
      title: "Free Pickup, Repair & Delivery",
      body: delivery.body,
      tag: "Door-to-Door Service",
      pill: "2-HOUR RETURN",
    },
    {
      icon: MapPin,
      accent: "emerald",
      eyebrow: "Option 3: Direct Lab Visit",
      title: "Walk-In Specialty Lab (JBR)",
      body: walkIn.body,
      tag: "JBR Murjan 1 Location",
      pill: "WALK-IN READY",
    },
  ];

  return (
    <section className={`${inverted ? "bg-white" : "bg-[#fafbfc]"} border-b border-gray-200 py-16 text-left`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BadgeHeading badge="Premium Service Convenience" title={title} description={description} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((option) => (
            <OptionCard key={option.title} option={option} inverted={inverted} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OptionCard({ option, inverted }: { option: Option; inverted: boolean }) {
  const accent = accents[option.accent];
  const Icon = option.icon;
  return (
    <div
      className={`${inverted ? "bg-slate-50" : "bg-white"} border border-gray-200 rounded-2xl p-6 space-y-4 card reveal shadow-2xs flex flex-col justify-between`}
    >
      <div className="space-y-4">
        <div className={`card-icon h-12 w-12 rounded-xl flex items-center justify-center border ${accent.icon}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <span className={`text-[9px] font-black tracking-wider uppercase ${accent.eyebrow}`}>{option.eyebrow}</span>
          <h3 className="font-black text-gray-900 text-base tracking-tight font-sans">{option.title}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{option.body}</p>
        </div>
      </div>
      <div className="pt-4 border-t border-gray-200/60 mt-auto">
        <div className={`text-[10px] font-bold border p-2 rounded flex items-center justify-between ${accent.tag}`}>
          <span className="flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {option.tag}
          </span>
          <span className={`text-white font-extrabold text-[8px] px-2 py-0.5 rounded ${accent.pill}`}>{option.pill}</span>
        </div>
      </div>
    </div>
  );
}
