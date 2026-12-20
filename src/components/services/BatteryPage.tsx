import { Battery, BatteryCharging } from "@/components/ui/icons";
import { WhyChooseUs } from "@/components/ui/WhyChooseUs";
import { site } from "@/config/site";
import {
  batteryChecklist,
  batteryFaqs,
  batteryGuide,
  batteryPriceTiers,
  batterySeries,
  type BatterySeries,
  batterySymptoms,
  batteryTopics,
} from "@/content/battery-service";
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

function BatteryHealthMeter() {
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

function BatteryPanel({ series }: { series: BatterySeries }) {
  return (
    <SeriesPanel
      series={series}
      icon={Battery}
      part="Battery"
      job="Battery Change"
      caption="Original factory capacity restored"
      spec={{ label: "Cell Chemistry", value: series.chemistry }}
      leadTimeLabel="Battery Swap Lead Time:"
      tiers={batteryPriceTiers}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {series.models.map((model) => (
          <div
            key={model.name}
            className="bg-slate-50 p-3.5 rounded-lg border border-gray-100 flex items-center justify-between gap-3"
          >
            <div>
              <p className="text-xs font-black text-gray-900">{model.name}</p>
              <p className="text-[10px] text-gray-400 font-bold mt-0.5">{model.talk}</p>
            </div>
            <span className="text-[11px] font-black text-blue-600 whitespace-nowrap">{model.capacity}</span>
          </div>
        ))}
      </div>
    </SeriesPanel>
  );
}

export function BatteryPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <HubHero
        badge="iPhone Battery Replacement Experts"
        title="iPhone Battery Replacement"
        intro={`Doorstep iPhone battery change & repair across Dubai in just 20 minutes. We fit genuine 0-cycle cells, reset Battery Health to 100%, kill the "Service" warning, and restore all-day life — backed by a 1-year guarantee.`}
        turnaround="20-Minute Doorstep Swap"
      >
        <HeroCard title="Battery Health" status="Restored" checklist={batteryChecklist}>
          <BatteryHealthMeter />
        </HeroCard>
      </HubHero>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PlainIntro
          eyebrow="Interactive Battery Selector"
          title="Select Your iPhone for an Instant Battery Quote"
          description="Choose your series to see original factory battery capacity, the most common failure for that lineup, and honest, transparent Dubai pricing on a genuine battery change with WeFixers."
        />
        <SeriesTabs
          label="iPhone series"
          defaultId="iphone15"
          tabs={batterySeries.map((series) => ({
            id: series.id,
            title: series.title,
            panel: <BatteryPanel series={series} />,
          }))}
        />
      </section>

      <ModelLinks
        kind="battery"
        title="Dedicated iPhone Battery Replacement Pages"
        description="Open your exact model for tailored battery capacity, common faults and pricing."
      />
      <SymptomGrid
        eyebrow="Do You Need a New Battery?"
        title="6 Signs Your iPhone Needs a Battery Replacement"
        description="If you recognise any of these symptoms, it's time for a battery change. Book a free doorstep diagnostic anywhere in Dubai and we'll confirm your exact Battery Health on the spot."
        symptoms={batterySymptoms}
      />
      <ServiceOptions
        title="3 Hassle-Free Ways to Change Your iPhone Battery"
        description="We understand your time is valuable. WeFixers offers three premium battery replacement options to fit your schedule perfectly anywhere in Dubai."
        doorstepTime="20-Min Doorstep Swap"
        copy={{
          doorstep:
            "Our HEPA-filtered cleanroom van drives to your villa, office or hotel. Our trained technician swaps your battery and re-codes the data chip right outside your doorstep in just 20 minutes.",
          pickup:
            "Short on time? Our courier securely collects your iPhone, our JBR lab fits and calibrates a fresh genuine cell, and delivers it back to your hands in under 2 hours.",
          walkIn: `Prefer face-to-face? Visit our central lab at ${site.address.street}. Enjoy a complimentary refreshment and watch our engineers fit your battery while you wait.`,
        }}
      />
      <WhyChooseUs
        title="Why Dubai Chooses WeFixers for iPhone Battery Replacement"
        subtitle="Our level-4 trained technicians and mobile laboratory vans fit genuine 0-cycle cells, reset your Battery Health to 100%, re-code the data chip and restore factory IP68 sealing on every battery change."
        badge="iPhone Battery Specialty Laboratory"
      />
      <LocalGuide
        title="iPhone Battery Replacement Near Me — Dubai Standards & Calibration"
        paragraphs={batteryGuide}
        topicsTitle="Model-Specific Battery Change & Local Dubai Repair Info"
        topics={batteryTopics}
        whyUs="Our workshop team is trained in micro-soldering and mobile device repair, handling battery management IC re-coding, swollen-cell safety removal and IP68 re-sealing to genuine factory standards."
      />
      <CoverageAreas service="iPhone battery replacement" />
      <HubFaq title="iPhone Battery Replacement FAQs" name="battery-faqs" faqs={batteryFaqs} />
      <HubCta
        title="Restore All-Day Battery Life Today"
        description="Book your trained technician instantly. Genuine iPhone battery replacement at your doorstep with Dubai's specialty repair team: WeFixers."
        service="iPhone Battery Replacement"
      />
    </div>
  );
}
