import { CalendarDays, Clock, Mail, MapPin, MessageSquare, PhoneCall } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ServiceCenterCard } from "@/components/ui/ServiceCenterCard";
import { site, telHref, whatsappHref } from "@/config/site";
import { BookingDesk } from "./BookingDesk";

export function BookingForm() {
  return (
    <section id="booking-form" className="py-16 bg-[#f8f9fa] border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-10 space-y-2">
          <Eyebrow>Immediate Response</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Schedule Diagnostic &amp; Courier Pickup
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Fill out our express dispatch form below. Our team will coordinate with you via call or WhatsApp within 10-15 minutes
            of booking submission.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          <div className="lg:col-span-7 bg-white rounded-lg p-5 sm:p-6 border border-gray-200">
            <h3 className="text-sm font-black text-gray-900 mb-4 flex items-center gap-1.5">
              <CalendarDays className="w-4.5 h-4.5 text-blue-600" />
              <span>Diagnostic Booking Desk</span>
            </h3>
            <BookingDesk />
          </div>
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <ContactCard />
            <ServiceCenterCard wide />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard() {
  return (
    <div className="bg-gray-900 text-white rounded-lg p-5 space-y-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-600/10 rounded-full blur-2xl -z-10" />
      <div>
        <p className="text-[9px] font-black text-blue-400 tracking-wider uppercase mb-0.5">VIP Priority Concierge</p>
        <h4 className="text-base font-black">Need Immediate Assistance?</h4>
      </div>
      <div className="space-y-2">
        <a
          href={telHref}
          className="flex items-center gap-3.5 p-3 rounded-md bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
        >
          <div className="p-2.5 bg-blue-600 rounded-md text-white shrink-0">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-[9px] font-black text-gray-400 uppercase">Immediate Repair Line</p>
            <p className="text-sm font-black text-white">{site.phone.display}</p>
          </div>
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 p-3 rounded-md bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
        >
          <div className="p-2.5 bg-emerald-600 rounded-md text-white shrink-0">
            <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
          </div>
          <div className="text-left">
            <p className="text-[9px] font-black text-gray-400 uppercase">24/7 WhatsApp Hotline</p>
            <p className="text-sm font-black text-white">Chat on WhatsApp</p>
          </div>
        </a>
      </div>
      <div className="space-y-2 text-[11px] text-gray-300 border-t border-white/10 pt-4">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <p>{site.address.full}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-blue-400 shrink-0" />
          <p>{site.email}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-blue-400 shrink-0" />
          <p>{site.hours.display} (Everyday)</p>
        </div>
      </div>
    </div>
  );
}
