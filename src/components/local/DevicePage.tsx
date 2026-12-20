import { devices } from "@/content/devices";
import type { DeviceId } from "@/lib/routes";
import { DeviceCoverage } from "./device/DeviceCoverage";
import { DeviceCta, DeviceFaqs, DeviceTechnicalDetail } from "./device/DeviceDetails";
import { DeviceHero } from "./device/DeviceHero";
import { DeviceFaults, DeviceModels, DeviceServices } from "./device/DeviceRepairs";
import { DeviceScope } from "./device/DeviceScope";
import { ProcessStepper } from "./device/ProcessStepper";
import { SectionIntro } from "./device/SectionIntro";

export function DevicePage({ id }: { id: DeviceId }) {
  const device = devices[id];

  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <DeviceHero device={device} />
      <DeviceServices device={device} />
      <DeviceModels device={device} />
      <DeviceFaults device={device} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <SectionIntro eyebrow="The WeFixers Protocol" heading={device.processHeading} text={device.processIntro} />
        <ProcessStepper label={device.processHeading} steps={device.process} />
      </section>
      <DeviceCoverage />
      <DeviceScope scope={device.scope} />
      <DeviceTechnicalDetail device={device} />
      <DeviceFaqs device={device} />
      <DeviceCta device={device} />
    </div>
  );
}
