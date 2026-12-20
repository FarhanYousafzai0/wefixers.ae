import { Battery, Camera, CircleCheck, CircleQuestionMark, Clock, FlameKindling, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { bookingHref, pathFor } from "@/lib/routes";

const services = [
  {
    id: "screen-replacement",
    title: "Premium Screen Replacement",
    searchTerm: "Iphone screen replacement",
    description:
      "Get pristine Apple-grade displays with precise color accuracy, full 3D touch capabilities, and complete TrueTone restoration.",
    duration: "30 Mins",
    icon: <Smartphone className="w-6 h-6 text-blue-600" />,
    bullets: ["Retina Display Grade", "TrueTone Transferred", "Precision Adhesive Gaskets"],
  },
  {
    id: "camera-replacement",
    title: "Premium Camera Replacement",
    searchTerm: "Iphone camera replacement",
    description:
      "Blurry photos, broken focus, or black screen? We replace front and rear iPhone camera modules with precision OIS calibration and sensor alignment.",
    duration: "30 Mins",
    icon: <Camera className="w-6 h-6 text-indigo-600" />,
    bullets: ["OEM Camera Modules", "Autofocus & OIS Restored", "Dust-Free Laser Gaskets"],
  },
  {
    id: "battery-replacement",
    title: "Premium Battery Replacement",
    searchTerm: "Iphone battery replacement",
    description:
      "Is your battery health dropping? Restore peak performance and stop unexpected shutdowns with brand-new, high-capacity cells.",
    duration: "20 Mins",
    icon: <Battery className="w-6 h-6 text-emerald-600" />,
    bullets: ["Zero-Cycle Brand New Cells", "Peak Performance State", "Secure Battery Glue Applied"],
  },
  {
    id: "back-glass",
    title: "Laser Back Glass Replacement",
    searchTerm: "Iphone back glass replacement",
    description:
      "Using medical-grade laser separation machines, we cleanly remove cracked rear glass panels and install OEM-quality replacements.",
    duration: "1 Hour",
    icon: <Sparkles className="w-6 h-6 text-amber-500" />,
    bullets: ["Safe Laser Demolition", "No Frame Deformation", "Original Color Match"],
  },
  {
    id: "water-damage",
    title: "Advanced Water Damage Restoration",
    searchTerm: "Iphone water damage",
    description:
      "Accidentally dropped in salt water or pool? We execute ultrasonic chemical baths, board dehydration, and micro-soldering.",
    duration: "Same Day",
    icon: <FlameKindling className="w-6 h-6 text-rose-500" />,
    bullets: ["Ultrasonic De-oxidation", "Micro-soldering Board Repair", "Full Board Dehydration"],
  },
  {
    id: "diagnostics",
    title: "Comprehensive Diagnoses",
    searchTerm: "Iphone not working",
    description:
      "Device won't turn on, stuck on Apple logo, or in bootloop? We analyze charge ports, logic board rails, and power IC components.",
    duration: "15 Mins",
    icon: <CircleQuestionMark className="w-6 h-6 text-purple-600" />,
    bullets: ["Free Diagnosis Guarantee", "Thermal Camera Inspection", "Instant Digital Quotes"],
  },
];

type Service = (typeof services)[number];

export function Services() {
  return (
    <section id="services" className="py-16 bg-white border-b border-gray-200 relative overflow-hidden scroll-mt-16">
      <Watermark />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Expert Diagnostics</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">iPhone Specialist Repair Solutions</h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Select one of our specialized diagnostic pathways below. We use state-of-the-art tools, dust-free workstations, and premium
            tested components.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="reveal p-5 rounded-lg bg-white border border-gray-200/80 shadow-xs hover:border-gray-300 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 rounded-lg border bg-gray-50 border-gray-100">{service.icon}</div>
          <div className="text-right">
            <p className="text-[9px] font-black text-gray-400 tracking-wider uppercase">Pricing</p>
            <p className="text-sm font-black text-gray-900">On Request</p>
          </div>
        </div>
        <p className="text-[9px] font-black text-gray-400 tracking-wider uppercase mb-1.5 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 inline-block" />
          {service.searchTerm}
        </p>
        <h3 className="text-sm font-black text-gray-900 mb-2">{service.title}</h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-4">{service.description}</p>
        <ul className="space-y-1.5 mb-5">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600">
              <CircleCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2.5 mt-auto">
        <div className="flex items-center gap-1 text-[10px] text-gray-500 font-black uppercase tracking-wider shrink-0">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span>{service.duration}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            href={pathFor(service.id)}
            prefetch={false}
            className="px-2.5 py-2 text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors border border-blue-50/50"
          >
            Specs &amp; Pricing
            <span className="sr-only"> for {service.title}</span>
          </Link>
          <Link
            href={bookingHref(service.title)}
            prefetch={false}
            className="px-3 py-2 text-[10px] sm:text-[11px] font-black uppercase tracking-wider rounded-md transition-all shadow-xs bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 hover:border-blue-700"
          >
            Book
            <span className="sr-only"> {service.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function Watermark() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden flex flex-col items-center justify-center z-0"
    >
      <div className="text-[10vw] font-black tracking-widest leading-none text-transparent uppercase text-center">
        <div className="[-webkit-text-stroke:2px_rgba(15,23,42,0.05)]">WE FIXERS</div>
        <div className="mt-[-4vw] [-webkit-text-stroke:1.5px_rgba(37,99,235,0.04)]">WE FIXERS</div>
      </div>
    </div>
  );
}
