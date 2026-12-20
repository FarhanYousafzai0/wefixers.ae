import { BatteryCharging, Camera, Smartphone } from "@/components/ui/icons";
import { BookingBanner } from "@/components/ui/BookingBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqList } from "@/components/ui/FaqList";
import { site } from "@/config/site";
import { bookingHref, modelPath, type RepairKind } from "@/lib/routes";
import type { ModelContent } from "./types";

type Props = { content: ModelContent; kind: RepairKind };

const repairNames: Record<RepairKind, string> = {
  screen: "Screen Replacement",
  battery: "Battery Replacement",
  camera: "Camera Replacement",
};

const repairIcons = { screen: Smartphone, battery: BatteryCharging, camera: Camera };

const repairKinds: RepairKind[] = ["screen", "battery", "camera"];

/** FAQs, links to the model's other repairs, and the booking banner that end every model page. */
export function ClosingSections({ content, kind, faqTitle }: Props & { faqTitle: string }) {
  return (
    <>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10 space-y-2">
          <Eyebrow>Faq Panel</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            {content.seriesName} {faqTitle}
          </h2>
        </div>
        <FaqList faqs={content.faqs} name={`${content.id}-${kind}-faqs`} indicator="plus" />
      </section>
      <RelatedRepairs content={content} kind={kind} />
      <BookingBanner
        title={content.ctaHeading}
        description={content.ctaSubtext}
        bookHref={bookingHref(`${content.seriesName} Series - ${repairNames[kind]}`)}
      />
    </>
  );
}

function RelatedRepairs({ content, kind }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
        <div className="space-y-1 mb-5">
          <Eyebrow>{`More ${content.seriesName} Repairs`}</Eyebrow>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
            Other {content.seriesName} Services at {site.name}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {repairKinds
            .filter((other) => other !== kind)
            .map((other) => (
              <ButtonLink key={other} href={modelPath(content.id, other)} variant="outline" icon={repairIcons[other]} arrow>
                {content.seriesName} {repairNames[other]}
              </ButtonLink>
            ))}
        </div>
      </div>
    </section>
  );
}
