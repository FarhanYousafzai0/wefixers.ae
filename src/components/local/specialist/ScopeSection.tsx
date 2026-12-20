import { CircleCheck, CircleX, Info, type LucideIcon } from "lucide-react";
import type { Specialist } from "@/content/specialists";

type ScopeListProps = { title: string; items: string[]; icon: LucideIcon; iconColor: string };

function ScopeList({ title, items, icon: Icon, iconColor }: ScopeListProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 shadow-xs">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${iconColor}`} />
        <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">{title}</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Icon className={`w-4 h-4 ${iconColor} shrink-0 mt-0.5`} />
            <span className="text-xs text-gray-600 font-bold leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScopeSection({ scope }: { scope: Specialist["scope"] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-left max-w-3xl mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Radical Transparency</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">What We Can — and Cannot — Do</h2>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          Every repair shop lists what it can fix. Very few tell you where the limits are, so here are ours in plain
          English.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ScopeList title="We Handle" items={scope.canDo} icon={CircleCheck} iconColor="text-emerald-600" />
        <ScopeList title="We Will Not Pretend" items={scope.cannotDo} icon={CircleX} iconColor="text-rose-500" />
      </div>
      <div className="mt-5 flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-5">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-700 font-bold leading-relaxed">{scope.note}</p>
      </div>
    </section>
  );
}
