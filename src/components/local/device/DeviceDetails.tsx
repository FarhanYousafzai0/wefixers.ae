import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { BookingBanner } from "@/components/ui/BookingBanner";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqList } from "@/components/ui/FaqList";
import { TopicCard } from "@/components/ui/TopicCard";
import type { DeviceContent } from "@/content/devices";
import { bookingHref, pathFor } from "@/lib/routes";
import { BoldText } from "../location/BoldText";

const promises = ["Free diagnostic", "Written quote first", "1-year guarantee"];

export function DeviceTechnicalDetail({ device }: { device: DeviceContent }) {
  return (
    <section className="bg-white border-y border-gray-200 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-4">
          <Eyebrow>Technical Detail</Eyebrow>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">{device.seoHeading}</h2>
          {device.seoIntro.map((paragraph) => (
            <p key={paragraph} className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {device.seoCards.map((card) => (
            <TopicCard key={card.title} title={card.title}>
              <BoldText text={card.body} />
            </TopicCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DeviceFaqs({ device }: { device: DeviceContent }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <Eyebrow>Straight Answers</Eyebrow>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Frequently Asked</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            The questions our engineers actually get asked about this repair, answered without spin.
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
          <FaqList faqs={device.faqs} name={`${device.id}-faqs`} openFirst />
        </div>
      </div>
    </section>
  );
}

export function DeviceCta({ device }: { device: DeviceContent }) {
  return (
    <BookingBanner
      badge="Free Collection Across Dubai"
      title={device.ctaHeading}
      description={device.ctaSubtext}
      bookHref={bookingHref(device.bookingName)}
      bookLabel="Book Free Collection"
      promises={promises}
    />
  );
}
