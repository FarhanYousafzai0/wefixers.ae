import { Aperture, Camera, Focus, ZoomIn } from "lucide-react";
import { PlainHeading } from "./SectionHeadings";
import type { IconCard } from "./SymptomsSection";

const services: IconCard[] = [
  {
    icon: Camera,
    title: "Rear / Back Camera Replacement",
    description:
      "Full main, ultra-wide and telephoto module swap with genuine-grade parts, restoring autofocus, OIS and Night mode.",
  },
  {
    icon: Aperture,
    title: "Camera Lens Glass Replacement",
    description: "Cracked rear lens glass only? We replace the protective sapphire lens cover without changing the whole module.",
  },
  {
    icon: Focus,
    title: "Front / Selfie Camera Repair",
    description: "TrueDepth front camera replacement that keeps Face ID intact, fixing black selfies and FaceTime focus faults.",
  },
  {
    icon: ZoomIn,
    title: "Telephoto & OIS Repair",
    description: "Specialist repair for shaking, rattling or dead telephoto zoom lenses and broken optical image stabilisation.",
  },
];

export function CameraServices({ series }: { series: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PlainHeading
        eyebrow="Complete Camera Repair Menu"
        title={`Every ${series} Camera Repair, Done Right`}
        description={`From a full rear camera replacement to a quick cracked lens glass swap, our trained technicians cover every ${series} camera fault with genuine parts and dust-free precision.`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs"
          >
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
