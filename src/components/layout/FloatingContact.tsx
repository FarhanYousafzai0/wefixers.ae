import { PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE, telHref, whatsappHref } from "@/config/site";

const BUTTON =
  "flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-200";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      <a href={telHref} aria-label="Call us" className={`${BUTTON} bg-blue-600 shadow-blue-600/40 hover:bg-blue-700`}>
        <PhoneCall className="w-6 h-6" />
      </a>
      <a
        href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${BUTTON} bg-[#25D366] shadow-[#25D366]/40 hover:bg-[#1ebe57]`}
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
