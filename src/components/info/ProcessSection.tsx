import { type ProcessStep, ProcessStepper } from "./ProcessStepper";

type Props = { heading: string; intro: string; steps: ProcessStep[] };

export function ProcessSection({ heading, intro, steps }: Props) {
  return (
    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-left max-w-3xl mb-10 space-y-2">
          <span className="text-[10px] font-black text-blue-400 tracking-wider uppercase bg-white/10 px-3 py-1 rounded-md inline-block">
            The WeFixers Protocol
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{heading}</h2>
          <p className="text-sm text-slate-400 leading-relaxed">{intro}</p>
        </div>
        <ProcessStepper steps={steps} label={heading} />
      </div>
    </section>
  );
}
