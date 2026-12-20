import { Building2, MapPin } from "lucide-react";
import Link from "next/link";
import { locations, type LocationContent } from "@/content/locations";
import { locationPath } from "@/lib/routes";

export function LocationStats({ stats }: Pick<LocationContent, "stats">) {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{stat.value}</p>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationCoverage({ location, bookHref }: { location: LocationContent; bookHref: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Where We Come</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Every Building &amp; Cluster in {location.areaName}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            Our mobile laboratory van covers the whole of {location.areaName}. If your address is not on this list, it is almost
            certainly still inside our zone — send it over on WhatsApp and we will confirm your arrival window in a minute.
          </p>
          <Link
            href={bookHref}
            className="inline-block px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-[11px] uppercase tracking-wider rounded-md transition-colors cursor-pointer mt-2"
          >
            Check My Address
          </Link>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {location.coverage.map((place) => (
            <div key={place} className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-lg p-3 shadow-2xs">
              <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-xs font-bold text-gray-700">{place}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NearbyLocations({ nearby }: Pick<LocationContent, "nearby">) {
  return (
    <section className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="space-y-2">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Nearby Coverage</span>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">We Also Cover These Areas</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {nearby.map((id) => (
            <Link
              key={id}
              href={locationPath(id)}
              className="block text-left bg-[#fafbfc] border border-gray-200 rounded-xl p-5 hover:border-blue-500/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">
                  iPhone Repair {locations[id].areaName}
                </p>
              </div>
              <p className="text-[11px] text-gray-500 mt-1.5 pl-6">Arrives in {locations[id].responseTime}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
