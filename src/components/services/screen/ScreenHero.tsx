import { Clock, Cpu, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { bookingHref } from "@/lib/routes";
import { PhoneMockup } from "./PhoneMockup";

const highlights = [
  { icon: <Clock className="w-4 h-4 text-blue-600" />, label: "Duration", value: "30 Mins Fix" },
  { icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />, label: "Parts", value: "High Quality Screens" },
  { icon: <Cpu className="w-4 h-4 text-indigo-600" />, label: "Calibration", value: "TrueTone Kept" },
  { icon: <Zap className="w-4 h-4 text-amber-500" />, label: "Doorstep", value: "Mobile Van" },
];

export function ScreenHero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 relative overflow-hidden shadow-xs">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-2xl -z-10" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-left space-y-4">
            <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase bg-blue-50 border border-blue-100 px-3 py-1 rounded-md inline-block">
              Surgical Hardware Engineering
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-none">
              iPhone Screen Replacement Service
            </h1>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
              Restore absolute pristine display quality in under 30 minutes. We provide surgical-grade glass and OLED replacements at your
              location in Dubai or our central laboratory, completely preserving TrueTone calibration, Face ID biometric arrays, and factory
              IP68 liquid seals.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {highlights.map(({ icon, label, value }) => (
                <div key={label} className="bg-slate-50 border border-gray-100 p-2.5 rounded-lg flex items-center gap-2">
                  {icon}
                  <div>
                    <p className="text-[9px] text-gray-400 font-black uppercase">{label}</p>
                    <p className="text-[11px] font-black text-gray-900">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href={bookingHref("Premium Screen Replacement")}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md shadow-xs transition-colors cursor-pointer border border-blue-600"
              >
                Book Screen Replacement
              </Link>
              <a
                href="#pricing-calculator"
                className="px-6 py-3 bg-white hover:bg-slate-50 text-gray-700 font-black text-xs uppercase tracking-wider rounded-md border border-gray-200 transition-colors inline-block text-center"
              >
                View Dubai Price Matrix
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
