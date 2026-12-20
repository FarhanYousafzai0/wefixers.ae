import { Aperture, Camera, CameraOff, Focus, ShieldAlert, Sparkles, Video, ZoomIn } from "lucide-react";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import { cameraModels, type CameraVariant } from "@/content/camera-models";
import type { ModelId } from "@/lib/routes";
import { CameraServices } from "./CameraServices";
import { ClosingSections } from "./ClosingSections";
import { CommunitiesSection } from "./CommunitiesSection";
import { HeroCardHeader, HeroChecklist, ModelHero } from "./ModelHero";
import { PriceCard, type PriceTier } from "./PriceCard";
import { SeoSection } from "./SeoSection";
import { ServiceOptions } from "./ServiceOptions";
import { SymptomsSection, type IconCard } from "./SymptomsSection";
import { VariantProfile } from "./VariantProfile";
import { VariantSection } from "./VariantSection";

const symptoms: IconCard[] = [
  {
    icon: CameraOff,
    title: "Black Camera Screen",
    description: "The camera app opens to a black or frozen preview — usually a failed module or a disconnected flex cable.",
  },
  {
    icon: Aperture,
    title: "Blurry, Hazy Photos",
    description: "Every shot looks soft or foggy even when clean — the lens element or sensor has been damaged internally.",
  },
  {
    icon: Video,
    title: "Shaking / Vibrating Camera",
    description: "You hear a rattle and the preview vibrates — the optical image stabilisation (OIS) coil has broken loose.",
  },
  {
    icon: Focus,
    title: "Camera Won't Focus",
    description: "The lens hunts back and forth and never locks focus — a worn autofocus motor that needs a module swap.",
  },
  {
    icon: ShieldAlert,
    title: "Cracked Rear Lens Glass",
    description: "The protective camera lens glass is shattered, letting in dust and ruining photos — a quick lens-only fix.",
  },
  {
    icon: Sparkles,
    title: "Spots, Flares or Green Dots",
    description: "Strange light flares, purple haze or dust specks appear in photos — a sign of internal contamination or damage.",
  },
];

const priceTiers: PriceTier[] = [
  { name: "Camera Lens Glass Only", detail: "Cracked lens cover swap, camera still works", accent: "blue" },
  { name: "Front / Selfie Camera", detail: "TrueDepth module, Face ID preserved", accent: "indigo" },
  {
    name: "Genuine Rear Camera Module",
    detail: "Full OIS, Night mode & autofocus restored",
    accent: "emerald",
    recommended: "Recommended",
  },
];

function LensGrid() {
  return (
    <div className="bg-slate-950/60 border border-slate-700/60 rounded-2xl p-4 grid grid-cols-2 gap-3">
      {[Camera, ZoomIn, Aperture, Focus].map((Icon, index) => (
        <div
          key={index}
          className="aspect-square rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center relative"
        >
          <div className="absolute inset-2 rounded-full bg-slate-900 border border-slate-700" />
          <Icon className="w-5 h-5 text-blue-400 relative z-10" />
        </div>
      ))}
    </div>
  );
}

function CameraVariantPanel({ variant, series }: { variant: CameraVariant; series: string }) {
  return (
    <>
      <VariantProfile
        icon={Camera}
        title={`${variant.name} Profile`}
        tagline="Genuine module match guaranteed"
        specs={[
          { label: "Rear Camera System", value: variant.rear, wide: true },
          { label: "Front Camera", value: variant.front },
          { label: "After Repair", value: "Face ID & OIS Preserved", highlight: true },
        ]}
        issueLabel="Common Camera Failure"
        issue={variant.commonIssue}
      />
      <PriceCard
        title="Camera Price on Request"
        intro={`Request an instant personalized quote for your ${variant.name}. All-inclusive with free doorstep service.`}
        tiers={priceTiers}
        feesLabel="Call-out & On-site Fees:"
        leadTimeLabel="Camera Repair Lead Time:"
        leadTime={variant.estimatedTime}
        bookLabel={`Book ${variant.name}`}
        bookingService={`${series} Series - ${variant.name}`}
      />
    </>
  );
}

export function CameraModelPage({ model }: { model: ModelId }) {
  const content = cameraModels[model];
  const series = content.seriesName;

  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <ModelHero
        content={content}
        service="Camera Replacement"
        turnaround="30-Minute Doorstep Fix"
        assurance="1-Year Guarantee"
      >
        <HeroCardHeader title="Camera Module" status="Genuine" />
        <LensGrid />
        <HeroChecklist items={content.qualityCheckpoints} divided />
      </ModelHero>
      <CameraServices series={series} />
      <VariantSection
        flushTop
        eyebrow="Interactive Camera Selector"
        title={`Select Your ${series} Model`}
        description={content.selectorSub}
        defaultKey={content.defaultVariantKey}
        tabs={content.variants.map((variant) => ({
          key: variant.key,
          caption: variant.systemLabel,
          label: variant.tabLabel,
          panel: <CameraVariantPanel variant={variant} series={series} />,
        }))}
      />
      <SymptomsSection
        badge="Does Your Camera Need Repair?"
        title={`6 Signs Your ${series} Camera Needs Replacement`}
        description={content.warningIntro}
        symptoms={symptoms}
      />
      <ServiceOptions
        title={`3 Hassle-Free Ways to Fix Your ${series} Camera`}
        description={`We understand your time is valuable. ${site.name} offers three premium camera repair options to fit your schedule perfectly anywhere in Dubai.`}
        doorstep={{
          body: `Our HEPA-filtered cleanroom van drives to your villa, office or hotel. Our trained technician swaps your ${series} camera module dust-free, right outside your doorstep in just 30 minutes.`,
          tag: "30-Min Doorstep Fix",
        }}
        delivery={{
          eyebrow: "Option 2: Pick & Delivery",
          body: `Short on time? Our courier securely collects your ${series}, our JBR lab fits and calibrates a genuine camera module, and delivers it back to your hands in under 2 hours.`,
        }}
        walkIn={{
          body: `Prefer face-to-face? Visit our central lab at ${site.address.street}. Enjoy a complimentary refreshment and watch our engineers fit your camera while you wait.`,
        }}
      />
      <WhyChooseUs {...content.whyChoose} />
      <SeoSection
        content={content}
        cardsHeading="Camera-Specific Repairs & Local Dubai Info"
        expertise="Our workshop team is trained in micro-soldering and mobile device repair, handling camera flex micro-repair, OIS module transplants, Face ID-safe sensor transfer and IP68 re-sealing to genuine factory standards."
      />
      <CommunitiesSection
        description={`Our bespoke mobile cleanroom vans deliver rapid, high-end ${series} camera replacement on-demand to Dubai's most exclusive residential districts and business hubs.`}
      />
      <ClosingSections content={content} kind="camera" faqTitle="Camera Replacement FAQs" />
    </div>
  );
}
