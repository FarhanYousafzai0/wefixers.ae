import { CalendarCheck, PhoneCall, ShieldCheck } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site, telHref } from "@/config/site";
import { bookingHref } from "@/lib/routes";

export function CallToAction() {
  return (
    <section id="cta" className="py-12 bg-gray-900 text-white relative overflow-hidden scroll-mt-16">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-2xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-slate-800 rounded-full blur-2xl -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white/10 rounded-md text-[10px] font-black tracking-wider text-blue-400 uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Dubai&apos;s Premium Standard</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white">
            Need Your iPhone Repaired Today? <br className="hidden sm:inline" />
            Let&apos;s Restore It with Specialist Precision.
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Same-day diagnostics and premium repair with trained technicians are just a quick click or call away. No-fix, no-fee
            guarantee applies.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-4">
            <ButtonLink href={telHref} icon={PhoneCall}>
              Call {site.phone.display}
            </ButtonLink>
            <ButtonLink href={bookingHref()} variant="light" icon={CalendarCheck} arrow>
              Book Appointment
            </ButtonLink>
          </div>
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-wider pt-2">
            * Pickup services fully active in Downtown Dubai, Marina, Palm, JLT, Jumeirah.
          </p>
        </div>
      </div>
    </section>
  );
}
