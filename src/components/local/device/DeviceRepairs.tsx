import { Clock } from "lucide-react";
import type { DeviceContent } from "@/content/devices";
import { DeviceIcon } from "./DeviceIcon";
import { SectionIntro } from "./SectionIntro";

const tableHeadClass = "px-5 py-3 text-[10px] font-black text-gray-400 uppercase tracking-wider";

export function DeviceServices({ device }: { device: DeviceContent }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
      <SectionIntro eyebrow="Full Service List" heading={device.servicesHeading} text={device.servicesIntro} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {device.services.map((service) => (
          <div
            key={service.title}
            className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-3 hover:border-blue-500/40 transition-colors shadow-xs flex flex-col"
          >
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0">
              <DeviceIcon name={service.icon} />
            </div>
            <h3 className="font-black text-gray-900 text-sm tracking-tight">{service.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed grow">{service.desc}</p>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1 pt-1 border-t border-gray-100 mt-auto">
              <Clock className="w-3 h-3" /> {service.time}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Cards on small screens, a table from `md` up. */
export function DeviceModels({ device }: { device: DeviceContent }) {
  return (
    <section className="bg-white border-y border-gray-200 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Model Coverage" heading={device.modelsHeading} text={device.modelsIntro} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {device.models.map((model) => (
            <div key={model.family} className="bg-[#fafbfc] border border-gray-200 rounded-xl p-5 space-y-2">
              <h3 className="font-black text-gray-900 text-sm tracking-tight">{model.family}</h3>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-wider">{model.years}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{model.notes}</p>
            </div>
          ))}
        </div>
        <div className="hidden md:block overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[44rem] text-left border-collapse">
            <thead>
              <tr className="bg-[#fafbfc] border-b border-gray-200">
                <th scope="col" className={tableHeadClass}>
                  Model family
                </th>
                <th scope="col" className={`${tableHeadClass} whitespace-nowrap`}>
                  Years
                </th>
                <th scope="col" className={tableHeadClass}>
                  What we typically fix
                </th>
              </tr>
            </thead>
            <tbody>
              {device.models.map((model) => (
                <tr key={model.family} className="border-b border-gray-100 last:border-0 align-top">
                  <td className="px-5 py-4 text-xs font-black text-gray-900">{model.family}</td>
                  <td className="px-5 py-4 text-xs font-bold text-blue-600 whitespace-nowrap">{model.years}</td>
                  <td className="px-5 py-4 text-xs text-gray-500 leading-relaxed">{model.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function DeviceFaults({ device }: { device: DeviceContent }) {
  return (
    <section className="bg-slate-900 text-white py-12 sm:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-left max-w-3xl mb-8 sm:mb-10 space-y-2">
          <span className="text-[10px] font-black text-blue-400 tracking-wider uppercase bg-white/10 px-3 py-1 rounded-md inline-block">
            Diagnose It Yourself
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">{device.faultsHeading}</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{device.faultsIntro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {device.faults.map((fault) => (
            <div
              key={fault.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3 hover:border-blue-500/40 transition-colors"
            >
              <div className="h-10 w-10 rounded-xl bg-blue-600/20 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <DeviceIcon name={fault.icon} />
              </div>
              <h3 className="font-black text-white text-sm tracking-tight">{fault.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{fault.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
