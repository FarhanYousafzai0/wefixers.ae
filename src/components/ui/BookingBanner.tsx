import { CalendarCheck, CircleCheck, Zap } from "@/components/ui/icons";
import { whatsappHref } from "@/config/site";
import { ButtonLink } from "./ButtonLink";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  title: string;
  description: string;
  bookHref: string;
  badge?: string;
  bookLabel?: string;
  promises?: readonly string[];
  /** Spacing around the banner. */
  className?: string;
};

/** Blue call-to-action that closes every landing page. */
export function BookingBanner({
  title,
  description,
  bookHref,
  badge = "Immediate Response Guaranteed",
  bookLabel = "Book Doorstep Appointment",
  promises,
  className = "pb-16",
}: Props) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="reveal relative isolate overflow-hidden rounded-2xl bg-linear-to-br from-blue-600 to-blue-700 px-5 py-10 sm:p-12 text-center text-white shadow-lg">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl -z-10" />
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider bg-white/10 px-3 py-1 rounded-md">
            <Zap className="w-3 h-3" />
            {badge}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight text-balance">{title}</h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">{description}</p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-4">
            <ButtonLink href={bookHref} variant="light" icon={CalendarCheck} arrow>
              {bookLabel}
            </ButtonLink>
            <ButtonLink href={whatsappHref()} variant="whatsapp" icon={WhatsAppIcon} newTab>
              Chat on WhatsApp
            </ButtonLink>
          </div>
          {promises && (
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-3 text-[11px] text-blue-100 font-bold">
              {promises.map((promise) => (
                <li key={promise} className="flex items-center gap-1">
                  <CircleCheck className="w-3.5 h-3.5" /> {promise}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
