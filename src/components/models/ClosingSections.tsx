import Link from "next/link";
import { FaqList } from "@/components/ui/FaqList";
import { site, whatsappHref } from "@/config/site";
import { bookingHref, modelPath, type RepairKind } from "@/lib/routes";
import type { ModelContent } from "./types";

type Props = { content: ModelContent; kind: RepairKind };

const repairNames: Record<RepairKind, string> = {
  screen: "Screen Replacement",
  battery: "Battery Replacement",
  camera: "Camera Replacement",
};

const repairKinds: RepairKind[] = ["screen", "battery", "camera"];

/** FAQs, links to the model's other repairs, and the booking banner that end every model page. */
export function ClosingSections({ content, kind, faqTitle }: Props & { faqTitle: string }) {
  return (
    <>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10 space-y-2">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Faq Panel</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            {content.seriesName} {faqTitle}
          </h2>
        </div>
        <FaqList faqs={content.faqs} name={`${content.id}-${kind}-faqs`} indicator="plus" />
      </section>
      <RelatedRepairs content={content} kind={kind} />
      <BookingBanner content={content} kind={kind} />
    </>
  );
}

function RelatedRepairs({ content, kind }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
        <div className="space-y-1 mb-5">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">More {content.seriesName} Repairs</span>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
            Other {content.seriesName} Services at {site.name}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {repairKinds
            .filter((other) => other !== kind)
            .map((other) => (
              <Link
                key={other}
                href={modelPath(content.id, other)}
                className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs font-black text-gray-700 hover:border-blue-600 hover:text-blue-600 transition-colors cursor-pointer shadow-2xs"
              >
                {content.seriesName} {repairNames[other]} →
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}

function BookingBanner({ content, kind }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="bg-blue-600 rounded-2xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-lg border border-blue-600">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute -bottom-10 -left-10 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-2xl -z-10" />
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-wider bg-white/10 px-3 py-1 rounded-md inline-block">
            Immediate Response Guaranteed
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">{content.ctaHeading}</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">{content.ctaSubtext}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href={bookingHref(`${content.seriesName} Series - ${repairNames[kind]}`)}
              className="px-6 py-3 bg-white hover:bg-slate-50 text-blue-600 font-black text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              Book Doorstep Appointment
            </Link>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider rounded-md transition-colors inline-block"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
