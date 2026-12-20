import { CalendarCheck, ShieldCheck, Sparkles } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/config/site";
import { faqCategories } from "@/content/faqs";
import { bookingHref } from "@/lib/routes";
import { FaqExplorer } from "./FaqExplorer";
import { BackHomeLink, HeroBadge } from "./PageHero";

export function FaqsPage() {
  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <FaqExplorer
        categories={faqCategories}
        backLink={<BackHomeLink />}
        intro={
          <>
            <HeroBadge>Every Answer, In One Place</HeroBadge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
              iPhone Repair FAQs <span className="text-blue-500">Dubai</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Clear, expert answers to the questions Dubai customers actually ask about iPhone screen, battery and camera repair —
              pricing, doorstep service, TrueTone, Face ID, Battery Health, warranty, data safety and more.
            </p>
          </>
        }
        sidebar={<FaqSidebar />}
      />
    </div>
  );
}

function FaqSidebar() {
  return (
    <div className="lg:col-span-4 space-y-4">
      <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
        <div className="card-icon h-11 w-11 rounded-xl bg-blue-600/20 border border-blue-500/20 text-blue-400 flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
        <h3 className="font-black text-base">Still have a question?</h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Our team replies in minutes. Tell us your iPhone model and the issue and we will give you a clear answer and an instant
          quote.
        </p>
        <div className="flex flex-col gap-2 pt-1">
          <ButtonLink href={bookingHref("FAQ Enquiry")} icon={CalendarCheck} arrow>
            Book a Free Diagnostic
          </ButtonLink>
          <ButtonLink href={whatsappHref()} variant="whatsapp" icon={WhatsAppIcon} newTab>
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-2 shadow-xs">
        <ShieldCheck className="w-6 h-6 text-emerald-600" />
        <h3 className="font-black text-sm text-gray-900">Trusted across Dubai</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          High quality screens, genuine-grade parts, TrueTone &amp; Face ID preserved, and free doorstep service on every repair.
        </p>
      </div>
    </div>
  );
}
