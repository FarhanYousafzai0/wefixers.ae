import { MapPin } from "@/components/ui/icons";
import Link from "next/link";
import { coverageAreaCount, coverageZones } from "@/content/coverage";
import { locationPath } from "@/lib/routes";
import { SectionIntro } from "./SectionIntro";

export function DeviceCoverage() {
  return (
    <section className="bg-white border-y border-gray-200 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Dubai-Wide Coverage"
          heading={`We Collect From ${coverageAreaCount}+ Areas Across Dubai`}
          text="Free collection and return from every community below. Areas shown in blue have their own page with local arrival times — tap one to see it."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {coverageZones.map(({ zone, blurb, areas }) => (
            <div key={zone} className="bg-[#fafbfc] border border-gray-200 rounded-2xl p-5 space-y-3">
              <div className="space-y-1">
                <h3 className="font-black text-gray-900 text-sm tracking-tight flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  {zone}
                </h3>
                <p className="text-[11px] text-gray-500 leading-relaxed">{blurb}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5 pt-1">
                {areas.map(({ name, locationId }) =>
                  locationId ? (
                    <li key={name}>
                      <Link
                        href={locationPath(locationId)}
                        prefetch={false}
                        className="inline-block text-[11px] font-bold px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
                      >
                        {name}
                      </Link>
                    </li>
                  ) : (
                    <li
                      key={name}
                      className="text-[11px] font-bold px-2 py-1 rounded-md bg-white text-gray-600 border border-gray-200"
                    >
                      {name}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
