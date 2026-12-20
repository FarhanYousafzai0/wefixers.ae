import { Activity, BookmarkCheck, CircleCheck, Cpu, Glasses, ShieldCheck, Zap } from "lucide-react";
import { GuidelineTabs } from "./GuidelineTabs";

const chapters = [
  {
    title: "Anti-Static Grounding (ESD)",
    subtitle: "Guideline 1.1 — Safe Workstations",
    icon: <Cpu className="w-5 h-5 text-blue-600" />,
    tagline: "Prevent invisible silicon chip degradation",
    procedures: [
      "Wear constant-grounding ESD wristbands connected to earth-terminals.",
      "Ensure induction workspace mats measure between 10^6 and 10^9 ohms.",
      "Use specialized ceramic-tipped, non-conductive tweezers for flexible cable disconnects.",
      "Always isolate the battery connector immediately upon panel separation.",
    ],
  },
  {
    title: "Microscope & Solder Calibration",
    subtitle: "Guideline 1.2 — High Resolution Inspect",
    icon: <Glasses className="w-5 h-5 text-indigo-600" />,
    tagline: "0.1mm micro-soldering precision under trinocular scope",
    procedures: [
      "Calibrate soldering iron tips to exactly 330°C to prevent motherboard delamination.",
      "Utilize digital trinocular scopes with 40x magnification for trace diagnostics.",
      "Clean logic boards using high-purity (99.9%) electronic grade isopropyl alcohol.",
      "Conduct post-solder x-ray or micro-meter impedance tests on all power IC lines.",
    ],
  },
  {
    title: "Torque-Calibrated Threading",
    subtitle: "Guideline 1.3 — Mechanical Safeguards",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    tagline: "Stop long-screw damage and component crushing",
    procedures: [
      "Map and organize every micro-screw precisely inside magnetic grid plates.",
      "Apply specialized micro-torque drivers to prevent screw thread stripping.",
      "Do not over-torque internal shields to avoid battery puncture or camera alignment shifts.",
      "Re-apply original-grade locking compounds to screws exposed to structural vibration.",
    ],
  },
  {
    title: "Dual Gasket Re-sealing",
    subtitle: "Guideline 1.4 — Moisture Integrity",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    tagline: "Restore premium liquid and particulate protection",
    procedures: [
      "Remove 100% of preexisting factory glue residues using non-destructive solvents.",
      "Apply laser-cut pressurized polyurethane perimeter adhesive gaskets.",
      "Cure adhesive bonds under double-roller pressure rigs at 12psi.",
      "Conduct air-pressure drop tests to verify absolute enclosure seal integrity.",
    ],
  },
  {
    title: "34-Point Post-Repair Audit",
    subtitle: "Guideline 1.5 — Quality Assurance",
    icon: <Activity className="w-5 h-5 text-purple-600" />,
    tagline: "Comprehensive diagnostic inspection before customer delivery",
    procedures: [
      "Audit 10-point multi-touch mesh response, ensuring zero localized dead-zones.",
      "Validate TrueTone color calibration and auto-brightness sensor compliance.",
      "Test dual microphone phase-cancellation and proximity sensor operations.",
      "Run full baseband power diagnostics verifying Wi-Fi, Bluetooth, and 5G decibel gains.",
    ],
  },
];

type Chapter = (typeof chapters)[number];

export function Guidelines() {
  return (
    <section id="guidelines" className="py-16 bg-[#f8f9fa] border-b border-gray-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Cleanroom Protocols</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Technician Guidelines &amp; Protocol</h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Uncompromising technical precision. Our repair specialists follow strict laboratory standards to guarantee your iPhone meets
            original performance profiles.
          </p>
        </div>
        <GuidelineTabs
          tabs={chapters.map((chapter) => ({
            title: chapter.title,
            subtitle: chapter.subtitle,
            icon: chapter.icon,
            panel: <ChapterPanel chapter={chapter} />,
          }))}
        />
      </div>
    </section>
  );
}

function ChapterPanel({ chapter }: { chapter: Chapter }) {
  return (
    <div className="bg-white rounded-lg p-5 sm:p-6 border border-gray-200 shadow-xs h-full flex flex-col justify-between text-left">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <span className="text-[9px] font-black text-blue-600 uppercase tracking-wider">{chapter.subtitle}</span>
            <h4 className="text-base font-black text-gray-900 mt-1">{chapter.title}</h4>
            <p className="text-[11px] font-bold text-gray-400 italic mt-1 flex items-center gap-1.5">
              <BookmarkCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>{chapter.tagline}</span>
            </p>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">{chapter.icon}</div>
        </div>
        <div className="space-y-3">
          <p className="text-[9px] font-black text-gray-400 tracking-wider uppercase">Mandatory Operational Procedures</p>
          <ul className="space-y-2.5">
            {chapter.procedures.map((procedure) => (
              <li key={procedure} className="flex items-start gap-3">
                <div className="p-0.5 bg-emerald-50 rounded-full border border-emerald-100 mt-0.5 shrink-0">
                  <CircleCheck className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span className="text-gray-600 text-xs leading-relaxed font-bold">{procedure}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pt-4 border-t border-gray-100 mt-6 text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center justify-between">
        <span>Authorized Personnel Only</span>
        <span>Rev. 2026.4.2</span>
      </div>
    </div>
  );
}
