import { BatteryWarning, ClipboardCheck, Lock } from "lucide-react";
import { verificationChecks } from "@/content/guidelines";

export function QualityControlSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Quality Control</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">The 34-Point Verification</h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              No device leaves our hands until it passes a full functional re-test. Here are the core checks every repair
              must clear.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {verificationChecks.map((check) => (
              <div
                key={check}
                className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-lg p-3 shadow-2xs"
              >
                <ClipboardCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-gray-700">{check}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4">
            <div className="h-11 w-11 rounded-xl bg-blue-600/20 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-black text-base">Your Data Stays Yours</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We never ask for your passcode unless a functional test strictly requires it, we never browse or copy personal
              data, and repairs are done in front of you whenever possible. We strongly recommend an iCloud backup before
              any repair — and we will guide you through it.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="h-11 w-11 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center">
              <BatteryWarning className="w-5 h-5" />
            </div>
            <h3 className="font-black text-base text-gray-900">Battery &amp; Fire-Safety Standard</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Swollen or damaged cells are handled with fire-safe tools, discharged safely and disposed of responsibly. We
              never puncture, bend or reuse a compromised battery — your safety is non-negotiable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
