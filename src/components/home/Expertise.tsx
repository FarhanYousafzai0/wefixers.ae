import { ClipboardCheck, Layers, Shield, SlidersVertical, Sparkles, Thermometer, Wrench, Zap } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";

const principles = [
  {
    icon: Thermometer,
    color: "text-blue-600",
    title: "No Heat damage",
    description:
      "We use induction hotplates with precision thermostats to loosen glues without causing OLED discoloration or battery swelling.",
  },
  {
    icon: Zap,
    color: "text-indigo-600",
    title: "ESD Grounding Protection",
    description:
      "Every workbench has electrostatic-discharge grounding pads and our technicians wear continuous monitoring wrist straps.",
  },
  {
    icon: Wrench,
    color: "text-emerald-600",
    title: "True Torque Adherence",
    description:
      "Screws inside iPhones are of different sizes down to the micro-millimeter. We use calibrated screwdrivers to ensure perfect thread torque.",
  },
  {
    icon: ClipboardCheck,
    color: "text-amber-500",
    title: "OEM Double Testing",
    description:
      "We run a full 34-point post-repair automated diagnostic sequence covering mics, sensors, cameras, and antennas.",
  },
];

const techniques = [
  {
    icon: <SlidersVertical className="w-5 h-5 text-blue-600" />,
    title: "TrueTone Screen Restoration",
    description:
      "When replacing screens on modern iPhones, the visual processor serial keys must be synchronized with the new panel. Our technicians use state-of-the-art programmers to read your original chip values and flash them to the premium replacement, fully preserving TrueTone and auto-brightness levels.",
  },
  {
    icon: <Layers className="w-5 h-5 text-indigo-600" />,
    title: "Cleanroom Water-Resistance Re-sealing",
    description:
      "Every time an iPhone is opened, its factory water-resistant seal is irreversibly destroyed. Many generic repair shops skip replacing this adhesive. We meticulously remove all legacy residue and apply a brand-new, pressurized double-sided perimeter gasket to maintain dust and moisture safeguards.",
  },
  {
    icon: <Shield className="w-5 h-5 text-emerald-600" />,
    title: "Intelligent Battery Calibration",
    description:
      "Modern iPhones pair individual battery controllers to the motherboard. We install brand-new, premium cells calibrated to prevent critical performance warnings, ensuring your battery statistics, cell temperatures, and charging cycles report precisely within iOS settings.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-amber-500" />,
    title: "Precision Laser Glass Separation",
    description:
      "Smashing the back glass with a mallet damages internal optical image stabilizers (OIS) and micro-inductors. We utilize a high-precision computer-controlled laser separation machine that evaporates only the epoxy layer under the broken glass, allowing a clean, safe, and stress-free replacement.",
  },
];

export function Expertise() {
  return (
    <section id="content-authority" className="py-16 bg-white text-gray-900 border-b border-gray-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-5 text-left space-y-4">
            <Eyebrow>Expert Engineering</Eyebrow>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
              A Surgical Approach to Premium Hardware Repair
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We understand that an iPhone is not just a device; it holds your personal archives, business correspondence, and
              financial passes. That is why our technicians treat every repair like a medical procedure.
            </p>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              From our static-controlled workbenches to our dust-free diagnostic chambers, we avoid common short-cuts. We ensure
              original features are restored to factory specification.
            </p>
          </div>
          <div className="lg:col-span-7 bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {principles.map(({ icon: Icon, ...principle }, index) => (
                <div key={principle.title} className="card reveal bg-white p-4 rounded-lg border border-gray-200/80 text-left">
                  <div className={`flex items-center justify-between ${principle.color}`}>
                    <span className="text-2xl font-black">{`0${index + 1}`}</span>
                    <Icon className="card-icon w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-xs mt-1 mb-1">{principle.title}</h4>
                  <p className="text-gray-500 text-[11px] leading-relaxed">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-200 text-left">
          {techniques.map((technique) => (
            <div key={technique.title} className="reveal card flex gap-4 p-5 rounded-xl bg-white border border-gray-200/80">
              <div className="card-icon mt-1 p-2 bg-gray-50 rounded-md text-slate-800 border border-gray-200/80 shrink-0 h-9 w-9 flex items-center justify-center">
                {technique.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-gray-900 text-xs">{technique.title}</h3>
                <p className="text-gray-500 text-[11px] leading-relaxed">{technique.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
