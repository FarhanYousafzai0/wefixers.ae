import { BookingBanner } from "@/components/ui/BookingBanner";
import { protocolSteps } from "@/content/guidelines";
import { bookingHref } from "@/lib/routes";
import { GuidelinesHero } from "./guidelines/GuidelinesHero";
import { QualityControlSection } from "./guidelines/QualityControlSection";
import { EquipmentSection, PartGradesSection, StandardsSection } from "./guidelines/StandardsSections";
import { ProcessSection } from "./ProcessSection";

export function GuidelinesPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <GuidelinesHero />
      <StandardsSection />
      <ProcessSection
        heading="Our 8-Step Clinical Repair Standard"
        intro="Every device follows the same documented sequence — no shortcuts, no lazy slap-on repairs. Tap each step to see exactly what happens."
        steps={protocolSteps}
      />
      <EquipmentSection />
      <PartGradesSection />
      <QualityControlSection />
      <BookingBanner
        badge="Held to a Higher Standard"
        title="Experience Lab-Grade iPhone Repair"
        description="Book a trained WeFixers technician and see the difference our standards make — at your doorstep anywhere in Dubai."
        bookHref={bookingHref("WeFixers Lab-Grade Repair")}
      />
    </div>
  );
}
