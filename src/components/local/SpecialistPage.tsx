import { CircleCheck, Clock } from "lucide-react";
import { CtaBanner } from "@/components/info/CtaBanner";
import { ProcessSection } from "@/components/info/ProcessSection";
import { specialists } from "@/content/specialists";
import type { SpecialistId } from "@/lib/routes";
import { ScopeSection } from "./specialist/ScopeSection";
import { SpecialistFaqs } from "./specialist/SpecialistFaqs";
import { SpecialistHero } from "./specialist/SpecialistHero";
import { SymptomsSection } from "./specialist/SymptomsSection";
import { TechnicalDetail } from "./specialist/TechnicalDetail";

export function SpecialistPage({ id }: { id: SpecialistId }) {
  const specialist = specialists[id];
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <SpecialistHero specialist={specialist} />
      <SymptomsSection
        heading={specialist.symptomsHeading}
        intro={specialist.symptomsIntro}
        symptoms={specialist.symptoms}
      />
      <ProcessSection heading={specialist.processHeading} intro={specialist.processIntro} steps={specialist.process} />
      <ScopeSection scope={specialist.scope} />
      <TechnicalDetail heading={specialist.seoHeading} intro={specialist.seoIntro} cards={specialist.seoCards} />
      <SpecialistFaqs faqs={specialist.faqs} />
      <CtaBanner
        badge="Free Diagnostic First"
        heading={specialist.ctaHeading}
        subtext={specialist.ctaSubtext}
        service={specialist.bookingName}
      >
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-[11px] text-blue-100 font-bold">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Same-day service
          </span>
          <span className="flex items-center gap-1">
            <CircleCheck className="w-3.5 h-3.5" />
            Written quote before we start
          </span>
          <span className="flex items-center gap-1">
            <CircleCheck className="w-3.5 h-3.5" />
            1-year guarantee
          </span>
        </div>
      </CtaBanner>
    </div>
  );
}
