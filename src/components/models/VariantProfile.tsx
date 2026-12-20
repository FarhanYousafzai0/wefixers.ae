import { type IconComponent, ShieldAlert } from "@/components/ui/icons";

type Spec = { label: string; value: string; wide?: boolean; highlight?: boolean };

type Props = {
  icon: IconComponent;
  title: string;
  tagline: string;
  specs: Spec[];
  issueLabel: string;
  issue: string;
};

export function VariantProfile({ icon: Icon, title, tagline, specs, issueLabel, issue }: Props) {
  return (
    <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-black text-gray-900">{title}</h3>
          <p className="text-[10px] text-gray-400 uppercase font-black">{tagline}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className={`bg-slate-50 p-3 rounded-lg border border-gray-100 ${spec.wide ? "sm:col-span-2" : ""}`}
          >
            <p className="text-[10px] font-black text-gray-400 uppercase">{spec.label}</p>
            <p className={`font-bold mt-1 ${spec.highlight ? "text-emerald-600" : "text-gray-900"}`}>{spec.value}</p>
          </div>
        ))}
      </div>
      <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-900 flex gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-black uppercase tracking-wide">{issueLabel}</p>
          <p className="text-xs text-amber-800 leading-relaxed mt-1">{issue}</p>
        </div>
      </div>
    </div>
  );
}
