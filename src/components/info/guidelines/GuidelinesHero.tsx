import { Award, CircleCheck, ShieldCheck, Wind } from "@/components/ui/icons";
import { nonNegotiables } from "@/content/guidelines";
import { BackHomeLink, HeroBadge, PageHero } from "../PageHero";

export function GuidelinesHero() {
  return (
    <PageHero>
      <BackHomeLink />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <HeroBadge>Engineering Standards &amp; Training</HeroBadge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
            iPhone Repair Standards <br className="hidden sm:inline" />
            <span className="text-blue-500">&amp; Technician Guidelines</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Inside WeFixers&apos; clinical repair methodology — the training, board-level micro-soldering, genuine-parts grading
            and 34-point quality control behind every repair in our iPhone specialty laboratory.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-sans font-medium text-slate-300 pt-2">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-blue-500" />
              Level-4 trained Engineers
            </span>
            <span className="hidden sm:inline text-slate-500/40">|</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              High Quality Screens
            </span>
            <span className="hidden sm:inline text-slate-500/40">|</span>
            <span className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-blue-500" />
              HEPA Cleanroom Vans
            </span>
          </div>
        </div>
        <div className="lg:col-span-4 hero-in bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 space-y-4 backdrop-blur-xs">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Our Non-Negotiables</p>
          <div className="space-y-2.5">
            {nonNegotiables.map((promise) => (
              <div key={promise} className="flex items-center gap-2 text-xs">
                <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-200">{promise}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageHero>
  );
}
