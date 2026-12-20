import { Eyebrow } from "@/components/ui/Eyebrow";
import { repairSteps } from "@/content/screen-service";

export function RepairProcess() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 text-left relative overflow-hidden shadow-xs">
        <div className="text-left mb-10 space-y-2">
          <Eyebrow>Clinical Standards</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Our 6-Step Cleanroom Screen Repair Process
          </h2>
          <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
            We never perform lazy slap-on repairs. Every single screen replacement goes through our high-performance clinical
            bench sequence to match factory-level integration.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repairSteps.map(({ step, title, description }) => (
            <div key={step} className="space-y-2.5 border-l-2 border-slate-100 pl-4 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-blue-600" />
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-blue-600 font-mono tracking-widest">{step}</span>
                <h4 className="text-sm font-black text-gray-900 leading-tight">{title}</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
