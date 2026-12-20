import { BadgeIntro } from "./SectionIntro";
import type { IconCard } from "./types";

type Props = { eyebrow: string; title: string; description: string; symptoms: IconCard[] };

export function SymptomGrid({ eyebrow, title, description, symptoms }: Props) {
  return (
    <section className="bg-white border-y border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BadgeIntro eyebrow={eyebrow} title={title} description={description} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {symptoms.map(({ icon: Icon, title: symptom, desc }) => (
            <div
              key={symptom}
              className="bg-slate-50 border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-2xs"
            >
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-black text-gray-900 text-base tracking-tight font-sans">{symptom}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
