import { Smartphone } from "@/components/ui/icons";
import { notFound } from "next/navigation";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import { screenModels, type ScreenVariant } from "@/content/screen-models";
import type { ModelId } from "@/lib/routes";
import { ClosingSections } from "./ClosingSections";
import { CommunitiesSection } from "./CommunitiesSection";
import { HeroChecklist, ModelHero } from "./ModelHero";
import { PriceCard, type PriceTier } from "./PriceCard";
import { SeoSection } from "./SeoSection";
import { ServiceOptions } from "./ServiceOptions";
import { VariantProfile } from "./VariantProfile";
import { VariantSection } from "./VariantSection";

const priceTiers: PriceTier[] = [
  { name: "Ultra-Premium Soft OLED", detail: "Perfect color contrast, Standard 60Hz", accent: "blue" },
  { name: "Refurbished original panel", detail: "Genuine Apple OLED matrix + pristine glass", accent: "indigo" },
  {
    name: "Genuine Original OEM",
    detail: "Original Samsung/LG panel, Full ProMotion",
    accent: "emerald",
    recommended: "Highly Recommended",
  },
];

const landmarks = {
  "Dubai Marina": "Penthouses & Marina Promenade",
  "Downtown Dubai": "Burj Khalifa District & Boulevard",
  "Dubai Hills Estate": "Club Villas & Parkway Vistas",
};

function ScreenVariantPanel({ variant, series }: { variant: ScreenVariant; series: string }) {
  return (
    <>
      <VariantProfile
        icon={Smartphone}
        title={`${variant.name} Hardware Profile`}
        tagline="Guaranteed Factory-spec panel match"
        specs={[
          { label: "Panel Matrix Type", value: variant.screenType },
          { label: "Diagonal Area", value: variant.size },
          { label: "Display Resolution", value: variant.resolution },
          { label: "Brightness Index", value: variant.brightness },
          { label: "Protection Level", value: variant.protection, wide: true },
        ]}
        issueLabel="Common Failure Diagnostic"
        issue={variant.commonIssue}
      />
      <PriceCard
        title="Repair Price on Request"
        intro={`Request an instant personalized quote for the premium ${series} series display. All-inclusive with free on-site service.`}
        tiers={priceTiers}
        feesLabel="Call-out & On-site Repair Fees:"
        leadTimeLabel="Repair Lead Time:"
        leadTime={variant.estimatedTime}
        bookLabel={`Book ${variant.name}`}
        bookingService={`${series} Series - ${variant.name}`}
      />
    </>
  );
}

export function ScreenModelPage({ model }: { model: ModelId }) {
  const content = screenModels[model];
  if (!content) notFound();
  const series = content.seriesName;

  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <ModelHero
        content={content}
        service="Screen Replacement"
        turnaround="25-Minute Rapid Doorstep Fix"
        assurance="High Quality Screens"
      >
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Premium Quality Checkpoints</p>
        <HeroChecklist items={content.qualityCheckpoints} />
      </ModelHero>
      <VariantSection
        eyebrow="Interactive Specs Calculator"
        title={`Select Your ${series} Variant`}
        description={content.variantSelectorSub}
        defaultKey={content.defaultVariantKey}
        tabs={content.variants.map((variant) => ({
          key: variant.key,
          caption: variant.tabSizeLabel,
          label: variant.tabModelLabel,
          panel: <ScreenVariantPanel variant={variant} series={series} />,
        }))}
      />
      <ServiceOptions
        inverted
        title={`3 Hassle-Free Steps to Restore Your ${series} Screen`}
        description={`We understand your time is valuable. ${site.name} offers three premium service choices to fit your schedule perfectly anywhere in Dubai.`}
        doorstep={{
          body: "Our customized HEPA-filtered cleanroom vehicle drives directly to your villa, office, or hotel. Our trained technician completes the cryptographic display pairing right outside your doorstep inside our vehicle in just 25 minutes.",
          tag: "25-Min Doorstep Fix",
        }}
        delivery={{
          eyebrow: "Option 2: Effortless Pick & Delivery",
          body: "Don't want to wait? Our courier securely collects your device, repairs it with surgical calibration inside our JBR laboratory, and delivers it straight back to your hands in under 2 hours.",
        }}
        walkIn={{
          body: `Come see us face-to-face! Visit our central lab at ${site.address.street}. Sit back, enjoy a complimentary refreshment, and watch our engineers operate behind glass panels while you wait.`,
        }}
      />
      <WhyChooseUs {...content.whyChoose} />
      <SeoSection
        content={content}
        cardsHeading="Model-Specific Calibration & Local Dubai Repair Info"
        expertise="Our workshop team is trained in micro-soldering and mobile device repair to handle delicate display glass delamination, micro-chip transplanting, and copper trace jumping safely."
      />
      <CommunitiesSection
        description={`Our bespoke mobile cleanroom vans deliver rapid, high-end ${series} screen replacement services on-demand to Dubai's most exclusive residential districts and business hubs.`}
        landmarks={landmarks}
      />
      <ClosingSections content={content} kind="screen" faqTitle="Screen Repair FAQs" />
    </div>
  );
}
