import { ProcessSection } from "@/components/info/ProcessSection";
import { BookingBanner } from "@/components/ui/BookingBanner";
import { specialists } from "@/content/specialists";
import { bookingHref, SpecialistId } from "@/lib/routes";
import { ScopeSection } from "./specialist/ScopeSection";
import { SpecialistFaqs } from "./specialist/SpecialistFaqs";
import { SpecialistHero } from "./specialist/SpecialistHero";
import { SymptomsSection } from "./specialist/SymptomsSection";
import { TechnicalDetail } from "./specialist/TechnicalDetail";

const promises = ["Same-day service", "Written quote before we start", "1-year guarantee"];

export function SpecialistPage({ id }: { id: SpecialistId }) {
  const specialist = specialists[id];
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <SpecialistHero specialist={specialist} />
      <SymptomsSection heading={specialist.symptomsHeading} intro={specialist.symptomsIntro} symptoms={specialist.symptoms} />
      <ProcessSection heading={specialist.processHeading} intro={specialist.processIntro} steps={specialist.process} />
      <ScopeSection scope={specialist.scope} />
      <TechnicalDetail heading={specialist.seoHeading} intro={specialist.seoIntro} cards={specialist.seoCards} />
      <SpecialistFaqs faqs={specialist.faqs} />
      <BookingBanner
        badge="Free Diagnostic First"
        title={specialist.ctaHeading}
        description={specialist.ctaSubtext}
        bookHref={bookingHref(specialist.bookingName)}
        promises={promises}
      />
    </div>
  );
}
