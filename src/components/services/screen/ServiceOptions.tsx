import { MapPin, Truck, Zap } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/config/site";

const options = [
  {
    icon: <Zap className="w-6 h-6" />,
    iconClass: "bg-blue-50 text-blue-600 border-blue-100",
    eyebrow: "Option 1: Ultimate Speed",
    eyebrowClass: "text-blue-600",
    title: "On-Site Doorstep Mobile Lab",
    description:
      "Our customized HEPA-filtered cleanroom vehicle drives directly to your villa, office, or hotel. Our trained technician completes the cryptographic display pairing right outside your doorstep inside our vehicle in just 25 minutes.",
    note: "25-Min Doorstep Fix",
    noteClass: "text-blue-600 bg-blue-50 border-blue-100/50",
    tag: "FREE TRAVEL",
    tagClass: "bg-blue-600",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    iconClass: "bg-indigo-50 text-indigo-600 border-indigo-100",
    eyebrow: "Option 2: Effortless Pick & Delivery",
    eyebrowClass: "text-indigo-600",
    title: "Free Pickup, Repair & Delivery",
    description:
      "Don't want to wait? Our courier securely collects your device, repairs it with surgical calibration inside our JBR laboratory, and delivers it straight back to your hands in under 2 hours.",
    note: "Door-to-Door Service",
    noteClass: "text-indigo-600 bg-indigo-50 border-indigo-100/50",
    tag: "2-HOUR RETURN",
    tagClass: "bg-indigo-600",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    iconClass: "bg-emerald-50 text-emerald-600 border-emerald-100",
    eyebrow: "Option 3: Direct Lab Visit",
    eyebrowClass: "text-emerald-600",
    title: "Walk-In Specialty Lab (JBR)",
    description: `Come see us face-to-face! Visit our central lab at ${site.address.street}. Sit back, enjoy a complimentary refreshment, and watch our engineers operate behind glass panels while you wait.`,
    note: "JBR Murjan 1 Location",
    noteClass: "text-emerald-600 bg-emerald-50 border-emerald-100/50",
    tag: "WALK-IN READY",
    tagClass: "bg-emerald-600",
  },
];

export function ServiceOptions() {
  return (
    <section className="bg-white border-b border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <Eyebrow pill>Premium Service Convenience</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            3 Hassle-Free Steps to Restore Your iPhone 13 Screen
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-sans font-normal max-w-2xl">
            We understand your time is valuable. WeFixers offers three premium service choices to fit your schedule perfectly
            anywhere in Dubai.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((option) => (
            <div
              key={option.title}
              className="bg-slate-50 border border-gray-200 rounded-2xl p-6 space-y-4 card reveal shadow-2xs flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`card-icon h-12 w-12 rounded-xl flex items-center justify-center border ${option.iconClass}`}>
                  {option.icon}
                </div>
                <div className="space-y-1">
                  <span className={`text-[9px] font-black tracking-wider uppercase ${option.eyebrowClass}`}>
                    {option.eyebrow}
                  </span>
                  <h3 className="font-black text-gray-900 text-base tracking-tight font-sans">{option.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{option.description}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200/60 mt-auto">
                <div className={`text-[10px] font-bold border p-2 rounded flex items-center justify-between ${option.noteClass}`}>
                  <span className="flex items-center gap-1.5 [&_svg]:w-3.5 [&_svg]:h-3.5">
                    {option.icon}
                    {option.note}
                  </span>
                  <span className={`text-white font-extrabold text-[8px] px-2 py-0.5 rounded ${option.tagClass}`}>
                    {option.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
