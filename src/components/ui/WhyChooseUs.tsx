import { Cpu, MapPin, Scale, ShieldCheck, UserCheck, Zap } from "lucide-react";
import { CardCarousel } from "./CardCarousel";

const reasons = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
    title: "High Quality Parts",
    description:
      "Every iPhone screen replacement or battery we install uses premium high quality parts. Genuine OEM and genuine-grade components for the best performance and reliability.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-indigo-600" />,
    title: "Premium Grade / Original Parts",
    description:
      "We source premium OEM parts that match original Retina displays, TrueTone functionality, and peak battery cell performance perfectly.",
  },
  {
    icon: <UserCheck className="w-6 h-6 text-emerald-600" />,
    title: "Specialist Technicians",
    description:
      "All our specialists have years of deep training on Apple products. They adhere to cleanroom standards and ESD protection guidelines.",
  },
  {
    icon: <Zap className="w-6 h-6 text-amber-500" />,
    title: "30-Minute Rapid Repair",
    description:
      "Most repairs like cracked screens, battery degradation, and camera replacements are completed on-site within 30 minutes in Dubai.",
  },
  {
    icon: <Scale className="w-6 h-6 text-purple-600" />,
    title: "No-Fix, No-Fee Guarantee",
    description:
      "Our initial diagnosis is completely free. If we inspect your phone and determine it is unfixable, you do not pay a single Dirham.",
  },
  {
    icon: <MapPin className="w-6 h-6 text-rose-500" />,
    title: "Service at Your Door",
    description:
      "We come to you across Dubai Marina, Palm Jumeirah, Jumeirah, and Downtown Dubai with a premium mobile workshop.",
  },
];

type Props = { title?: string; subtitle?: string; badge?: string };

export function WhyChooseUs({
  title = "Why Dubai Chooses Us for iPhone Repairs",
  subtitle = "We operate on professional engineering principles, guaranteeing that every Apple device is restored with surgical precision and transparent, upfront pricing.",
  badge = "Uncompromising Quality",
}: Props) {
  return (
    <section id="why-choose-us" className="py-16 bg-[#f8f9fa] border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CardCarousel
          label={title}
          count={reasons.length}
          heading={
            <div className="text-left max-w-2xl space-y-2">
              <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">{badge}</span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{subtitle}</p>
            </div>
          }
        >
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="p-6 rounded-lg bg-white border border-gray-200/85 hover:border-gray-300 shadow-xs transition-all duration-300 group flex flex-col items-start text-left snap-start shrink-0 w-[85%] sm:w-[320px] md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >
              <div className="p-2.5 bg-gray-50 rounded-lg group-hover:bg-blue-50/50 transition-colors duration-300 mb-4 border border-gray-100">
                {reason.icon}
              </div>
              <h3 className="text-sm font-black text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{reason.description}</p>
            </article>
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
