import { screenFaqs } from "@/content/screen-service";
import { PriceGuide } from "./screen/PriceGuide";
import { QualityTiers } from "./screen/QualityTiers";
import { RepairCta } from "./screen/RepairCta";
import { RepairFaqs } from "./screen/RepairFaqs";
import { RepairProcess } from "./screen/RepairProcess";
import { ScreenHero } from "./screen/ScreenHero";
import { SerializationProcess } from "./screen/SerializationProcess";

export function ScreenPage() {
  return (
    <div id="screen-replacement-landing" className="bg-[#fafbfc] min-h-screen pt-24 pb-16">
      <ScreenHero />
      <QualityTiers />
      <SerializationProcess />
      <PriceGuide />
      <RepairProcess />
      <RepairFaqs title="Screen Repair Queries & Expert Answers" faqs={screenFaqs} name="screen-faqs" className="mb-16" />
      <RepairCta
        title="Ready to restore your original display?"
        description="Book your screen replacement in under 60 seconds. Our custom-fitted mobile workshop vehicles dispatch immediately across Jumeirah, Dubai Marina, Downtown, Palm Jumeirah, and JLT."
        service="Premium Screen Replacement"
      />
    </div>
  );
}
