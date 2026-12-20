import { CircleCheckBig } from "@/components/ui/icons";
import type { BookingValues } from "./booking";

export type SubmittedBooking = BookingValues & { ticketId: string; href: string };

type Props = { booking: SubmittedBooking; onDismiss: () => void };

/** The site never receives the booking itself, so this says plainly that WhatsApp still has to be sent. */
export function BookingConfirmation({ booking, onDismiss }: Props) {
  const rows = [
    ["Device:", booking.model],
    ["Service:", booking.service],
    ["Date / Window:", `${booking.date} (${booking.timeSlot})`],
    ["Logistics:", "Doorstep Repair"],
  ];

  return (
    <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-md relative text-left">
      <button
        type="button"
        onClick={onDismiss}
        className="absolute top-3 right-3 text-emerald-600 hover:text-emerald-800 font-black text-[10px] uppercase cursor-pointer"
      >
        Dismiss [x]
      </button>
      <div className="flex items-start gap-3">
        <CircleCheckBig className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-2 flex-1">
          <p className="text-emerald-800 text-xs font-black pr-20">One last step: press send in WhatsApp</p>
          <p className="text-emerald-800 text-[11px] leading-relaxed">
            Your booking details are ready in a WhatsApp message to us. We receive your request once you press send there.
          </p>
          <div className="bg-white rounded-md p-3 border border-emerald-100 shadow-xs text-[10px] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-gray-400 font-black">TICKET ID:</span>
              <strong className="text-gray-900 font-black">{booking.ticketId}</strong>
            </div>
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <span className="text-gray-400 font-extrabold shrink-0">{label}</span>
                <strong className="text-gray-900 text-right">{value}</strong>
              </div>
            ))}
          </div>
          <p className="text-emerald-800 text-[11px]">
            WhatsApp did not open?{" "}
            <a
              href={booking.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-black underline hover:text-emerald-950"
            >
              Open the message again
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
