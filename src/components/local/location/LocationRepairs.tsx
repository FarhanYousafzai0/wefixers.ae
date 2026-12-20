import { Battery, Camera, Clock, Droplets, Smartphone, TriangleAlert } from "lucide-react";
import Link from "next/link";
import type { LocationContent } from "@/content/locations";
import { pathFor } from "@/lib/routes";

const services = [
  {
    page: "screen-replacement",
    Icon: Smartphone,
    title: "Screen Replacement",
    desc: "Paired OEM OLED, TrueTone & Face ID kept, IP68 re-sealed.",
    time: "25 – 30 min",
  },
  {
    page: "battery-replacement",
    Icon: Battery,
    title: "Battery Replacement",
    desc: "Genuine 0-cycle cells restoring a true 100% Battery Health.",
    time: "20 min",
  },
  {
    page: "camera-replacement",
    Icon: Camera,
    title: "Camera Repair",
    desc: "Rear, front & lens glass rebuilt with OIS fully restored.",
    time: "30 min",
  },
  {
    page: "water-damage",
    Icon: Droplets,
    title: "Water Damage Rescue",
    desc: "Ultrasonic board de-oxidation and micro-soldering recovery.",
    time: "Same day",
  },
];

export function LocationDamage({ areaName, commonDamage }: Pick<LocationContent, "areaName" | "commonDamage">) {
  return (
    <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-left max-w-3xl mb-10 space-y-2">
          <span className="text-[10px] font-black text-blue-400 tracking-wider uppercase bg-white/10 px-3 py-1 rounded-md inline-block">
            What Breaks Here
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">The Damage We See Most in {areaName}</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            The failure patterns in this area are predictable — and knowing them means our van arrives already carrying the part your
            iPhone needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {commonDamage.map((damage) => (
            <div
              key={damage.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-blue-600/20 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <TriangleAlert className="w-5 h-5" />
              </div>
              <h3 className="font-black text-white text-sm tracking-tight">{damage.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{damage.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationServices({ areaName }: Pick<LocationContent, "areaName">) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-left max-w-3xl mb-8 space-y-2">
        <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Available Here</span>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Repairs We Perform in {areaName}</h2>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          The full mobile laboratory comes to you — every one of these is completed on site, in front of you, with genuine paired parts.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ page, Icon, title, desc, time }) => (
          <Link
            key={page}
            href={pathFor(page)}
            className="block text-left bg-white border border-gray-200 rounded-2xl p-6 space-y-3 hover:border-blue-500/50 hover:shadow-sm transition-all shadow-xs cursor-pointer group"
          >
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-black text-gray-900 text-sm tracking-tight group-hover:text-blue-600 transition-colors">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1 pt-1">
              <Clock className="w-3 h-3" /> {time}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
