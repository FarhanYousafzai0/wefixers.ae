import { Battery, BatteryCharging, BatteryWarning, Gauge, Percent, Power, Thermometer, TrendingDown } from "@/components/ui/icons";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import { batteryModels, type BatteryVariant } from "@/content/battery-models";
import type { ModelId } from "@/lib/routes";
import { ClosingSections } from "./ClosingSections";
import { CommunitiesSection } from "./CommunitiesSection";
import { HeroCardHeader, HeroChecklist, ModelHero } from "./ModelHero";
import { PriceCard, type PriceTier } from "./PriceCard";
import { SeoSection } from "./SeoSection";
import { ServiceOptions } from "./ServiceOptions";
import { type IconCard, SymptomsSection } from "./SymptomsSection";
import { VariantProfile } from "./VariantProfile";
import { VariantSection } from "./VariantSection";

const symptoms: IconCard[] = [
  {
    icon: Percent,
    title: "Battery Health Below 80%",
    description:
      'Settings → Battery shows "Service" or maximum capacity has dropped under 80% — the cell can no longer hold a full charge.',
  },
  {
    icon: Power,
    title: "Unexpected Shutdowns",
    description:
      "Your iPhone dies at 30–40% or shuts off the instant you open the camera — a classic worn-battery voltage collapse.",
  },
  {
    icon: Thermometer,
    title: "Overheating While Charging",
    description:
      "The phone gets uncomfortably hot on the charger — common and risky in Dubai's climate, and a sign the cell is failing.",
  },
  {
    icon: TrendingDown,
    title: "Drains Far Too Fast",
    description: "You're reaching for a charger by midday, or the percentage plummets in big jumps from 60% to 20%.",
  },
  {
    icon: BatteryWarning,
    title: "Swelling / Lifted Screen",
    description:
      "A swollen battery pushes the display or back glass outward — stop using it and book an urgent battery replacement.",
  },
  {
    icon: Gauge,
    title: "Performance Throttling",
    description: "iOS has reduced peak performance to prevent shutdowns, so apps stutter and the phone feels sluggish.",
  },
];

const priceTiers: PriceTier[] = [
  { name: "Premium High-Capacity Cell", detail: "Up to +10% capacity, fast warranty swap", accent: "blue" },
  {
    name: "Genuine Original 0-Cycle",
    detail: '100% Battery Health, no "Service" warning',
    accent: "emerald",
    recommended: "Recommended",
  },
];

function BatteryGauge() {
  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between">
        <span className="text-4xl font-black text-white leading-none">
          100<span className="text-xl text-emerald-400">%</span>
        </span>
        <BatteryCharging className="w-8 h-8 text-emerald-400" />
      </div>
      <div className="h-2.5 w-full bg-slate-700/60 rounded-full overflow-hidden">
        <div className="h-full w-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full" />
      </div>
      <p className="text-[10px] text-slate-400">Maximum capacity reset with genuine 0-cycle cell</p>
    </div>
  );
}

function BatteryVariantPanel({ variant, series }: { variant: BatteryVariant; series: string }) {
  return (
    <>
      <VariantProfile
        icon={Battery}
        title={`${variant.name} Profile`}
        tagline="Original factory capacity restored"
        specs={[
          { label: "Original Capacity", value: variant.capacity },
          { label: "Rated Endurance", value: variant.talk },
          { label: "Cell Type", value: "Genuine 0-cycle Li-ion" },
          { label: "Battery Health After", value: "100% Maximum Capacity", highlight: true },
        ]}
        issueLabel="Common Battery Failure"
        issue={variant.commonIssue}
      />
      <PriceCard
        title="Battery Price on Request"
        intro={`Request an instant personalized quote for your ${variant.name}. All-inclusive with free doorstep service.`}
        tiers={priceTiers}
        feesLabel="Call-out & On-site Fees:"
        leadTimeLabel="Battery Swap Lead Time:"
        leadTime={variant.estimatedTime}
        bookLabel={`Book ${variant.name}`}
        bookingService={`${series} Series - ${variant.name}`}
      />
    </>
  );
}

export function BatteryModelPage({ model }: { model: ModelId }) {
  const content = batteryModels[model];
  const series = content.seriesName;

  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <ModelHero
        content={content}
        service="Battery Replacement"
        turnaround="20-Minute Doorstep Swap"
        assurance="1-Year Guarantee"
      >
        <HeroCardHeader title="Battery Health" status="Restored" />
        <BatteryGauge />
        <HeroChecklist items={content.qualityCheckpoints} divided />
      </ModelHero>
      <VariantSection
        eyebrow="Interactive Battery Selector"
        title={`Select Your ${series} Model`}
        description={content.selectorSub}
        defaultKey={content.defaultVariantKey}
        tabs={content.variants.map((variant) => ({
          key: variant.key,
          caption: variant.capacityLabel,
          label: variant.tabLabel,
          panel: <BatteryVariantPanel variant={variant} series={series} />,
        }))}
      />
      <SymptomsSection
        badge="Do You Need a New Battery?"
        title={`6 Signs Your ${series} Needs a Battery Replacement`}
        description={content.warningIntro}
        symptoms={symptoms}
      />
      <ServiceOptions
        title={`3 Hassle-Free Ways to Change Your ${series} Battery`}
        description={`We understand your time is valuable. ${site.name} offers three premium battery replacement options to fit your schedule perfectly anywhere in Dubai.`}
        doorstep={{
          body: `Our HEPA-filtered cleanroom van drives to your villa, office or hotel. Our trained technician swaps your ${series} battery and re-codes the data chip right outside your doorstep in just 20 minutes.`,
          tag: "20-Min Doorstep Swap",
        }}
        delivery={{
          eyebrow: "Option 2: Pick & Delivery",
          body: `Short on time? Our courier securely collects your ${series}, our JBR lab fits and calibrates a fresh genuine cell, and delivers it back to your hands in under 2 hours.`,
        }}
        walkIn={{
          body: `Prefer face-to-face? Visit our central lab at ${site.address.street}. Enjoy a complimentary refreshment and watch our engineers fit your battery while you wait.`,
        }}
      />
      <WhyChooseUs {...content.whyChoose} />
      <SeoSection
        content={content}
        cardsHeading="Model-Specific Battery Change & Local Dubai Repair Info"
        expertise="Our workshop team is trained in micro-soldering and mobile device repair, handling battery management IC re-coding, swollen-cell safety removal and IP68 re-sealing to genuine factory standards."
      />
      <CommunitiesSection
        description={`Our bespoke mobile cleanroom vans deliver rapid, high-end ${series} battery replacement on-demand to Dubai's most exclusive residential districts and business hubs.`}
      />
      <ClosingSections content={content} kind="battery" faqTitle="Battery Replacement FAQs" />
    </div>
  );
}
