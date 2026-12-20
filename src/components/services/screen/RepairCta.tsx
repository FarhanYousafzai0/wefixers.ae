import Link from "next/link";
import { whatsappHref } from "@/config/site";
import { bookingHref } from "@/lib/routes";

type Props = {
  title: string;
  description: string;
  service: string;
  className?: string;
  cardRadius?: "rounded-xl" | "rounded-2xl";
};

export function RepairCta({ title, description, service, className = "", cardRadius = "rounded-xl" }: Props) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div
        className={`bg-blue-600 ${cardRadius} p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-lg border border-blue-600`}
      >
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute -bottom-10 -left-10 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-2xl -z-10" />
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-wider bg-white/10 px-3 py-1 rounded-md inline-block">
            Immediate Response Guaranteed
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">{title}</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">{description}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href={bookingHref(service)}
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
