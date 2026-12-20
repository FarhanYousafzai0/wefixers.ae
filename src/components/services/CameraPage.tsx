import { Aperture, Camera, Focus, ZoomIn } from "lucide-react";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import {
  cameraChecklist,
  cameraFaqs,
  cameraGuide,
  cameraPriceTiers,
  cameraRepairs,
  cameraSeries,
  cameraSymptoms,
  cameraTopics,
  type CameraSeries,
} from "@/content/camera-service";
import { CoverageAreas } from "./hub/CoverageAreas";
import { HubCta } from "./hub/HubCta";
import { HubFaq } from "./hub/HubFaq";
import { HeroCard, HubHero } from "./hub/HubHero";
import { LocalGuide } from "./hub/LocalGuide";
import { ModelLinks } from "./hub/ModelLinks";
import { PlainIntro } from "./hub/SectionIntro";
import { SeriesPanel } from "./hub/SeriesPanel";
import { SeriesTabs } from "./hub/SeriesTabs";
import { ServiceOptions } from "./hub/ServiceOptions";
import { SymptomGrid } from "./hub/SymptomGrid";

const LENS_ICONS = [
  { id: "main", Icon: Camera },
  { id: "telephoto", Icon: ZoomIn },
  { id: "aperture", Icon: Aperture },
  { id: "focus", Icon: Focus },
];

function LensArray() {
  return (
    <div className="bg-slate-950/60 border border-slate-700/60 rounded-2xl p-4 grid grid-cols-2 gap-3">
      {LENS_ICONS.map(({ id, Icon }) => (
        <div
          key={id}
          className="aspect-square rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center relative"
        >
          <div className="absolute inset-2 rounded-full bg-slate-900 border border-slate-700" />
          <Icon className="w-5 h-5 text-blue-400 relative z-10" />
        </div>
      ))}
    </div>
  );
}

function RepairMenu() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PlainIntro
        eyebrow="Complete Camera Repair Menu"
        title="Every iPhone Camera Repair, Done Right"
        description="From a full rear camera replacement to a quick cracked lens glass swap, our level-4 technicians cover every iPhone camera fault with genuine parts and dust-free precision."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cameraRepairs.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs"
          >
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CameraPanel({ series }: { series: CameraSeries }) {
  return (
    <SeriesPanel
      series={series}
      icon={Camera}
      part="Camera"
      job="Camera Repair"
      caption="Genuine module match guaranteed"
      spec={{ label: "Camera System", value: series.system }}
      leadTimeLabel="Camera Repair Lead Time:"
      tiers={cameraPriceTiers}
    >
      <div className="space-y-3">
        {series.models.map((model) => (
          <div key={model.name} className="bg-slate-50 p-3.5 rounded-lg border border-gray-100">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-black text-gray-900">{model.name}</p>
              <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase whitespace-nowrap">
                Front {model.front}
              </span>
            </div>
            <p className="text-[11px] text-gray-500 font-bold mt-1">{model.rear}</p>
          </div>
        ))}
      </div>
    </SeriesPanel>
  );
}

export function CameraPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <HubHero
        badge="iPhone Camera Repair Experts"
        title="iPhone Camera Replacement"
        intro="Doorstep iPhone camera replacement & repair across Dubai in 30 minutes — back camera, front selfie camera & cracked lens glass. We fit genuine modules, restore autofocus, OIS & Night mode, and keep Face ID intact — backed by a 1-year guarantee."
        turnaround="30-Minute Doorstep Fix"
      >
        <HeroCard title="Camera Module" status="Genuine" checklist={cameraChecklist}>
          <LensArray />
        </HeroCard>
      </HubHero>

      <RepairMenu />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <PlainIntro
          eyebrow="Interactive Camera Selector"
          title="Select Your iPhone for an Instant Camera Quote"
          description="Choose your series to see the original camera system, the most common failure for that lineup, and honest, transparent Dubai pricing on a genuine camera replacement with WeFixers."
        />
        <SeriesTabs
          label="iPhone series"
          defaultId="iphone15"
          tabs={cameraSeries.map((series) => ({
            id: series.id,
            title: series.title,
            panel: <CameraPanel series={series} />,
          }))}
        />
      </section>

      <ModelLinks
        kind="camera"
        title="Dedicated iPhone Camera Repair Pages"
        description="Open your exact model for tailored camera specs, common faults and pricing."
      />
      <SymptomGrid
        eyebrow="Does Your Camera Need Repair?"
        title="6 Signs Your iPhone Camera Needs Replacement"
        description="If you recognise any of these symptoms, it's time for a camera repair. Book a free doorstep diagnostic anywhere in Dubai and we'll confirm the exact fault on the spot."
        symptoms={cameraSymptoms}
      />
      <ServiceOptions
        title="3 Hassle-Free Ways to Fix Your iPhone Camera"
        description="We understand your time is valuable. WeFixers offers three premium camera repair options to fit your schedule perfectly anywhere in Dubai."
        doorstepTime="30-Min Doorstep Fix"
        copy={{
          doorstep:
            "Our HEPA-filtered cleanroom van drives to your villa, office or hotel. Our trained technician swaps your camera module dust-free, right outside your doorstep in just 30 minutes.",
          pickup:
            "Short on time? Our courier securely collects your iPhone, our JBR lab fits and calibrates a genuine camera module, and delivers it back to your hands in under 2 hours.",
          walkIn: `Prefer face-to-face? Visit our central lab at ${site.address.street}. Enjoy a complimentary refreshment and watch our engineers fit your camera while you wait.`,
        }}
      />
      <WhyChooseUs
        title="Why Dubai Chooses WeFixers for iPhone Camera Replacement"
        subtitle="Our level-4 trained technicians and mobile laboratory vans fit genuine camera modules, restore autofocus, OIS and Night mode, keep Face ID intact and re-seal your iPhone to factory IP68 on every camera repair."
        badge="iPhone Camera Specialty Laboratory"
      />
      <LocalGuide
        title="iPhone Camera Repair Near Me — Dubai Standards & Calibration"
        paragraphs={cameraGuide}
        topicsTitle="Camera-Specific Repairs & Local Dubai Info"
        topics={cameraTopics}
        whyUs="Our workshop team is trained in micro-soldering and mobile device repair, handling camera flex micro-repair, OIS module transplants, Face ID-safe sensor transfer and IP68 re-sealing to genuine factory standards."
      />
      <CoverageAreas service="iPhone camera replacement" />
      <HubFaq title="iPhone Camera Replacement FAQs" name="camera-faqs" faqs={cameraFaqs} />
      <HubCta
        title="Capture Crystal-Clear Photos Again Today"
        description="Book your trained technician instantly. Genuine iPhone camera replacement at your doorstep with Dubai's specialty repair team: WeFixers."
        service="iPhone Camera Replacement"
      />
    </div>
  );
}
