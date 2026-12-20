import { CalendarCheck, PhoneCall } from "@/components/ui/icons";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, telHref, whatsappHref } from "@/config/site";
import { bookingHref } from "@/lib/routes";

const CIRCLE = "btn flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg hover:scale-105";
const TAB = "btn flex flex-col items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-black uppercase tracking-wider";

/** Quick contact: a bottom bar on phones, so it never covers content, and floating buttons on larger screens. */
export function FloatingContact() {
  const whatsapp = whatsappHref(DEFAULT_WHATSAPP_MESSAGE);
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
      >
        <a href={telHref} className={`${TAB} bg-blue-50 text-blue-700`}>
          <PhoneCall className="w-5 h-5" />
          Call
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${TAB} bg-emerald-50 text-emerald-700`}>
          <WhatsAppIcon className="w-5 h-5" />
          WhatsApp
        </a>
        <Link href={bookingHref()} className={`${TAB} bg-blue-600 text-white`}>
          <CalendarCheck className="w-5 h-5" />
          Book
        </Link>
      </nav>
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-3">
        <a href={telHref} aria-label="Call us" className={`${CIRCLE} bg-blue-600 shadow-blue-600/40 hover:bg-blue-700`}>
          <PhoneCall className="w-6 h-6" />
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`${CIRCLE} bg-[#25D366] shadow-[#25D366]/40 hover:bg-[#1ebe57]`}
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>
    </>
  );
}
