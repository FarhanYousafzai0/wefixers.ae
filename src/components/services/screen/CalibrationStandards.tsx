import type { ReactNode } from "react";
import { ServiceCenterCard } from "@/components/ui/ServiceCenterCard";

const modelNotes: { title: string; body: ReactNode }[] = [
  {
    title: "1. Standard iPhone 13 Screen Repair Service in Dubai",
    body: (
      <>
        Whether you need to repair a <strong>cracked iphone 13 screen</strong> or replace a fully unresponsive OLED panel, our team performs
        precise cryptographic recalibrations. A <strong>cracked iphone 13 screen</strong> is typically stripped of broken glass layers,
        keeping your original high-brightness OLED intact to maintain beautiful color rendering.
      </>
    ),
  },
  {
    title: "2. iPhone 13 Pro Max Screen Replacement Service in Dubai",
    body: (
      <>
        Looking for the premier <strong>iphone 13 pro max screen replacement service in dubai</strong>? The massive 6.7-inch Super Retina XDR
        screen requires specialist machinery. Our mobile workshops are equipped to swap, program, and laminate your display on-demand,
        protecting the 120Hz ProMotion fluid scroll rates perfectly.
      </>
    ),
  },
  {
    title: "3. iPhone 13 Pro Screen Repair Dubai (Green/White Screen Bypass)",
    body: (
      <>
        For expert <strong>iphone 13 pro screen repair dubai</strong>, our level-4 lab technicians bypass the typical motherboard signal
        flaws that trigger sudden green or yellow display screens. We utilize micro-soldering jumpers under stereomicroscopes to fix display
        flex cables without requiring a complete hardware swap.
      </>
    ),
  },
  {
    title: "4. Compact iPhone 13 Mini Screen Replacement Cost",
    body: (
      <>
        Keep your <strong>iphone 13 mini screen replacement cost</strong> optimized by choosing WeFixers. We utilize premium glass-only
        refusion techniques to save you money while maintaining your original display panel and TrueTone handshakes.
      </>
    ),
  },
];

export function CalibrationStandards() {
  return (
    <section className="bg-slate-50 border-y border-gray-200 py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">
                Premium iPhone 13 Screen Replacement Standards &amp; Calibration
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed mt-2">
                Replacing an iPhone 13 series panel is no longer a simple modular swap. Ever since the iOS 15 updates, Apple has established
                cryptographic handshakes between your display IC and your logical CPU array. If your technician lacks advanced EPROM recoding
                interfaces, dynamic TrueTone warmth arrays get disabled, causing color profiles to look distorted.
              </p>
              <p className="text-xs text-gray-600 leading-relaxed mt-2">
                Moreover, the iPhone 13 Pro and iPhone 13 Pro Max use LTPO display backplanes which support ProMotion adaptive dynamic
                refresh rates between 10Hz and 120Hz. Low-grade aftermarket replica panels cannot synchronize with Apple&apos;s graphic
                processor, resulting in severe layout frame skips, ghost scrolling, and excess power drain.
              </p>
            </div>
            <div className="space-y-4 pt-2 border-t border-gray-200/60">
              <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                Model-Specific Calibration &amp; Local Dubai Repair Info
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {modelNotes.map(({ title, body }) => (
                  <div key={title} className="bg-white p-4 rounded-lg border border-gray-200/80 space-y-1.5 shadow-2xs">
                    <h4 className="text-xs font-black text-blue-600 font-sans">{title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans font-normal">{body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
              <strong>Why WeFixers?</strong> Our workshop team has undergone rigorous level-4 micro-soldering and mobile device repair
              training to handle delicate display glass delamination, micro-chip transplanting, and copper trace jumping safely.
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <ServiceCenterCard />
          </div>
        </div>
      </div>
    </section>
  );
}
