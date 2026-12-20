"use client";

import { ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { site } from "@/config/site";
import {
  bookingWhatsappHref,
  createTicketId,
  initialBooking,
  modelForService,
  models,
  services,
  timeSlots,
  todayInDubai,
  validateBooking,
  type BookingErrors,
  type BookingValues,
} from "./booking";
import { BookingConfirmation, type SubmittedBooking } from "./BookingConfirmation";

const labelClass = "text-[9px] font-black text-gray-400 uppercase tracking-wider";
const controlClass =
  "w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-gray-900 focus:outline-hidden focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 aria-invalid:border-red-500 text-xs transition-all";

type TextField = "name" | "phone" | "email" | "date";

export function BookingDesk() {
  const [values, setValues] = useState<BookingValues>(initialBooking);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [minDate, setMinDate] = useState<string>();
  const form = useRef<HTMLFormElement>(null);

  // The page is prerendered, so "today" is only known in the browser.
  useEffect(() => setMinDate(todayInDubai()), []);

  const preselectService = useCallback((service: string) => {
    setValues((prev) => ({ ...prev, service, model: modelForService(service) ?? prev.model }));
  }, []);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateBooking(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const ticketId = createTicketId();
    const href = bookingWhatsappHref(ticketId, values);
    window.open(href, "_blank", "noopener");
    setSubmitted({ ...values, ticketId, href });
    setValues((prev) => ({ ...prev, name: "", phone: "", email: "", notes: "" }));
  };

  const inputProps = (name: TextField) => ({
    id: `booking-${name}`,
    name,
    value: values[name],
    onChange,
    className: controlClass,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `booking-${name}-error` : undefined,
  });

  const serviceOptions = services.includes(values.service) ? services : [values.service, ...services];

  return (
    <>
      {/* Only this reader waits for the browser; the form itself is part of the static HTML. */}
      <Suspense>
        <ServiceParam onService={preselectService} />
      </Suspense>
      <form ref={form} onSubmit={onSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field name="name" label="Full Name *" error={errors.name}>
            <input {...inputProps("name")} type="text" required autoComplete="name" placeholder="Enter your name" />
          </Field>
          <Field name="phone" label="Dubai Mobile *" error={errors.phone}>
            <input {...inputProps("phone")} type="tel" required autoComplete="tel" placeholder={site.phone.display} />
          </Field>
          <Field name="email" label="Email Address">
            <input {...inputProps("email")} type="email" autoComplete="email" placeholder="name@domain.com" />
          </Field>
          <Field name="model" label="iPhone Model *">
            <select id="booking-model" name="model" value={values.model} onChange={onChange} className={controlClass}>
              {models.map((model) => (
                <option key={model}>{model}</option>
              ))}
            </select>
          </Field>
          <Field name="service" label="Service Required *">
            <select id="booking-service" name="service" value={values.service} onChange={onChange} className={controlClass}>
              {serviceOptions.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          </Field>
          <Field name="date" label="Preferred Date *" error={errors.date}>
            <input {...inputProps("date")} type="date" required min={minDate} />
          </Field>
        </div>
        <div className="space-y-1">
          <span id="booking-time-label" className={labelClass}>
            Preferred Arrival Window
          </span>
          <div role="radiogroup" aria-labelledby="booking-time-label" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <label
                key={slot}
                className="relative text-center py-1.5 px-2.5 border rounded-md text-[10px] font-extrabold cursor-pointer transition-colors border-gray-200 bg-white text-gray-600 hover:bg-gray-50 has-checked:border-blue-600 has-checked:bg-blue-600 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500"
              >
                <input
                  type="radio"
                  name="timeSlot"
                  value={slot}
                  checked={values.timeSlot === slot}
                  onChange={onChange}
                  className="sr-only"
                />
                {slot}
              </label>
            ))}
          </div>
        </div>
        <Field name="notes" label="Specific Requests">
          <textarea
            id="booking-notes"
            name="notes"
            rows={2}
            value={values.notes}
            onChange={onChange}
            placeholder="Describe your issue..."
            className={controlClass}
          />
        </Field>
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer border border-blue-600"
        >
          <span>Submit Diagnostic Booking</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </form>
      <div role="status">
        {submitted && <BookingConfirmation booking={submitted} onDismiss={() => setSubmitted(null)} />}
      </div>
    </>
  );
}

type FieldProps = { name: keyof BookingValues; label: string; error?: string; children: ReactNode };

function Field({ name, label, error, children }: FieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={`booking-${name}`} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`booking-${name}-error`} className="text-red-700 text-[10px] font-bold">
          {error}
        </p>
      )}
    </div>
  );
}

/** Applies `?service=`, then drops it from the URL so that following the same link again still preselects. */
function ServiceParam({ onService }: { onService: (service: string) => void }) {
  const service = useSearchParams().get("service")?.trim();

  useEffect(() => {
    if (!service) return;
    onService(service);
    const url = new URL(window.location.href);
    url.searchParams.delete("service");
    window.history.replaceState(null, "", url);
    // The router skips the hash scroll when the same link is followed twice.
    document.getElementById("booking-form")?.scrollIntoView();
  }, [service, onService]);

  return null;
}
