import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { BookingBanner } from "@/components/ui/BookingBanner";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqList } from "@/components/ui/FaqList";
import { TopicCard } from "@/components/ui/TopicCard";
import type { LocationContent } from "@/content/locations";
import { pathFor } from "@/lib/routes";
import { BoldText } from "./BoldText";

const promises = ["Free 34-point diagnostic", "Repaired in front of you", "1-year guarantee"];

export function LocationExpertise({
  seoHeading,
  seoIntro,
  seoCards,
}: Pick<LocationContent, "seoHeading" | "seoIntro" | "seoCards">) {
  return (
    <section className="bg-white border-y border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 space-y-4">
          <Eyebrow>Local Expertise</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{seoHeading}</h2>
          {seoIntro.map((paragraph) => (
            <p key={paragraph} className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seoCards.map((card) => (
            <TopicCard key={card.title} title={card.title}>
              <BoldText text={card.body} />
            </TopicCard>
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
          <Eyebrow>{`${shortName} Questions`}</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{areaName} FAQs</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            The questions {areaName} customers actually ask us — answered honestly by the technicians who do the work.
          </p>
          <Link
            href={pathFor("faqs-page")}
            className="group/link inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            See all repair FAQs
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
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
    <BookingBanner
      badge={`${areaName} · No Call-Out Fee`}
      title={ctaHeading}
      description={ctaSubtext}
      bookHref={bookHref}
      promises={promises}
      className="py-16"
    />
  );
}
