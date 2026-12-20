import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { type Faq, FaqList } from "@/components/ui/FaqList";
import { pathFor } from "@/lib/routes";

export function SpecialistFaqs({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <Eyebrow>Straight Answers</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Frequently Asked</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            The questions our technicians hear most about this repair, answered without sales spin.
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
          <FaqList faqs={faqs} name="specialist-faqs" openFirst />
        </div>
      </div>
    </section>
  );
}
