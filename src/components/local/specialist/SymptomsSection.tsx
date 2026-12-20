import {
  Battery,
  Cpu,
  Droplets,
  Gauge,
  Microscope,
  Power,
  Search,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Symptom, SymptomIcon } from "@/content/specialists";

const icons: Record<SymptomIcon, LucideIcon> = {
  battery: Battery,
  cpu: Cpu,
  droplets: Droplets,
  gauge: Gauge,
  microscope: Microscope,
  power: Power,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  thermometer: Thermometer,
  waves: Waves,
  wrench: Wrench,
  zap: Zap,
};

type Props = { heading: string; intro: string; symptoms: Symptom[] };

export function SymptomsSection({ heading, intro, symptoms }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-left max-w-3xl mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Do You Need This Repair?</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{heading}</h2>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{intro}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {symptoms.map(({ icon, title, desc }) => {
          const Icon = icons[icon];
          return (
            <div
              key={title}
              className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs"
            >
              <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-black text-gray-900 text-sm tracking-tight">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
