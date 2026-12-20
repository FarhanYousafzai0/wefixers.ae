import { CircleCheck, CircleX, Info, type IconComponent } from "@/components/ui/icons";
import type { DeviceContent } from "@/content/devices";
import { SectionIntro } from "./SectionIntro";

type ScopeListProps = { title: string; items: string[]; Icon: IconComponent; iconColor: string };

function ScopeList({ title, items, Icon, iconColor }: ScopeListProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
        <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">{title}</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${iconColor}`} />
            <span className="text-xs text-gray-600 font-bold leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DeviceScope({ scope }: Pick<DeviceContent, "scope">) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionIntro
        eyebrow="Radical Transparency"
        heading="What We Can — and Cannot — Do"
        text="Every shop lists what it can fix. Very few tell you where the limits are, so here are ours."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
        <ScopeList title="We Handle" items={scope.canDo} Icon={CircleCheck} iconColor="text-emerald-600" />
        <ScopeList title="We Will Not Pretend" items={scope.cannotDo} Icon={CircleX} iconColor="text-rose-500" />
      </div>
      <div className="mt-5 flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-5">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-700 font-bold leading-relaxed">{scope.note}</p>
      </div>
    </section>
  );
}
