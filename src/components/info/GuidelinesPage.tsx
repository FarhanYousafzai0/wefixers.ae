import { protocolSteps } from "@/content/guidelines";
import { CtaBanner } from "./CtaBanner";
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
      <CtaBanner
        badge="Held to a Higher Standard"
        heading="Experience Lab-Grade iPhone Repair"
        subtext="Book a trained WeFixers technician and see the difference our standards make — at your doorstep anywhere in Dubai."
        service="WeFixers Lab-Grade Repair"
      />
    </div>
  );
}
