import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { FaqList } from "@/components/ui/FaqList";
import { whatsappHref } from "@/config/site";
import type { LocationContent } from "@/content/locations";
import { pathFor } from "@/lib/routes";
import { BoldText } from "./BoldText";

const promises = ["Free 34-point diagnostic", "Repaired in front of you", "1-year guarantee"];

export function LocationExpertise({ seoHeading, seoIntro, seoCards }: Pick<LocationContent, "seoHeading" | "seoIntro" | "seoCards">) {
  return (
    <section className="bg-white border-y border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 space-y-4">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Local Expertise</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{seoHeading}</h2>
          {seoIntro.map((paragraph) => (
            <p key={paragraph} className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seoCards.map((card) => (
            <div key={card.title} className="bg-[#fafbfc] border border-gray-200 rounded-2xl p-6 space-y-2.5 shadow-2xs">
              <h3 className="font-black text-gray-900 text-sm tracking-tight">{card.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                <BoldText text={card.body} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationFaqs({ id, areaName, shortName, faqs }: Pick<LocationContent, "id" | "areaName" | "shortName" | "faqs">) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">{shortName} Questions</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{areaName} FAQs</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            The questions {areaName} customers actually ask us — answered honestly by the technicians who do the work.
          </p>
          <Link
            href={pathFor("faqs-page")}
            className="inline-block text-[11px] font-black uppercase tracking-wider text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            See all repair FAQs →
          </Link>
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={faqs} name={`${id}-faqs`} openFirst />
        </div>
      </div>
    </section>
  );
}

type CtaProps = Pick<LocationContent, "areaName" | "ctaHeading" | "ctaSubtext"> & { bookHref: string };

export function LocationCta({ areaName, ctaHeading, ctaSubtext, bookHref }: CtaProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-blue-600 rounded-2xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-lg border border-blue-600">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-wider bg-white/10 px-3 py-1 rounded-md inline-block">
            {areaName} · No Call-Out Fee
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">{ctaHeading}</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">{ctaSubtext}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href={bookHref}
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
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-[11px] text-blue-100 font-bold">
            {promises.map((promise) => (
              <span key={promise} className="flex items-center gap-1">
                <CircleCheck className="w-3.5 h-3.5" /> {promise}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
