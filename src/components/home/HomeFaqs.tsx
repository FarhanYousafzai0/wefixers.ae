import { ChevronDown } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/config/site";
import { homeFaqs } from "@/content/home-faqs";

export function HomeFaqs() {
  return (
    <section id="faqs" className="py-16 bg-[#f8f9fa] border-b border-gray-200 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-left mb-10 space-y-2">
          <Eyebrow>Customer Queries</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Transparent answers to all your concerns about parts, locations, safety, and warranties.
          </p>
        </div>
        <div className="space-y-3 text-left">
          {homeFaqs.map((faq, index) => (
            <details
              key={faq.q}
              name="home-faqs"
              open={index === 0}
              className="group bg-white rounded-lg border border-gray-200 open:border-blue-600 shadow-xs transition-all duration-300 overflow-hidden"
            >
              <summary className="w-full flex items-center justify-between p-4 text-left font-black text-gray-900 hover:text-blue-600 transition-colors cursor-pointer select-none">
                <span className="text-xs sm:text-sm pr-4 leading-snug">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:text-blue-600" />
              </summary>
              <p className="px-4 pb-4 pt-1 text-gray-500 text-xs leading-relaxed border-t border-gray-100">{faq.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-left border-t border-gray-200/80 pt-6">
          <p className="text-gray-400 text-[11px] font-black uppercase tracking-wider">
            Still have questions? Our WhatsApp technician lines are open 24/7.
          </p>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-2 text-blue-600 hover:text-blue-800 font-black text-xs transition-colors uppercase tracking-wider"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Ask Technician on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
