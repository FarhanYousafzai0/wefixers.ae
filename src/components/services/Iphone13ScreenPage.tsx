import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import { iphone13Faqs } from "@/content/iphone13-screen";
import { CalibrationStandards } from "./screen/CalibrationStandards";
import { CoverageAreas } from "./screen/CoverageAreas";
import { Iphone13Hero } from "./screen/Iphone13Hero";
import { RepairCta } from "./screen/RepairCta";
import { RepairFaqs } from "./screen/RepairFaqs";
import { ServiceOptions } from "./screen/ServiceOptions";
import { VariantSpecs } from "./screen/VariantSpecs";

export function Iphone13ScreenPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <Iphone13Hero />
      <VariantSpecs />
      <ServiceOptions />
      <WhyChooseUs
        title={`Why Dubai Chooses ${site.name} for iPhone 13 Screen Replacement`}
        subtitle="Our level-4 trained technicians and mobile laboratory vans fully restore your original Super Retina XDR color space, TrueTone calibration, and factory-standard water resistant seals."
        badge="iPhone 13 Specialty Laboratory"
      />
      <CalibrationStandards />
      <CoverageAreas />
      <RepairFaqs title="iPhone 13 Screen Repair FAQs" faqs={iphone13Faqs} name="iphone13-screen-faqs" className="py-16" />
      <RepairCta
        title="Get Your iPhone 13 Screen Restored Today"
        description={`Book your trained technician service instantly. Get on-site repair at your absolute convenience with Dubai's specialty repair brand: ${site.name}.`}
        service="iPhone 13 Series - Screen Replacement"
        className="pb-16"
        cardRadius="rounded-2xl"
      />
    </div>
  );
}
