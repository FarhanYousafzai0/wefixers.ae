import { Clock, MapPin } from "@/components/ui/icons";
import { BadgeIntro } from "./SectionIntro";

const districts = [
  {
    title: "Waterfront & Marina District",
    travel: "20–25 Minutes",
    areas: [
      { name: "Palm Jumeirah", detail: "Signature Villas & Oceana" },
      { name: "Dubai Marina", detail: "Penthouses & Promenade" },
      { name: "Jumeirah Beach Residence (JBR)", detail: "Sadaf & Murjan" },
      { name: "Bluewaters Island", detail: "Caesars Palace Area" },
    ],
  },
  {
    title: "Prestigious Golf Estates & Villas",
    travel: "25–30 Minutes",
    areas: [
      { name: "Emirates Hills", detail: "Elite Mansion Rows" },
      { name: "Arabian Ranches 1, 2 & 3", detail: "Avenue & Polo Homes" },
      { name: "Jumeirah Golf Estates", detail: "Whispering Pines" },
      { name: "Al Barari", detail: "The Nest & Seventh Heaven" },
    ],
  },
  {
    title: "Downtown & Coastal Belts",
    travel: "20–25 Minutes",
    areas: [
      { name: "Downtown Dubai", detail: "Burj Khalifa & Boulevard" },
      { name: "Jumeirah 1, 2 & 3", detail: "La Mer & Canal Mansions" },
      { name: "Business Bay", detail: "Executive Towers" },
      { name: "Dubai Hills Estate", detail: "Club Villas & Parkway" },
    ],
  },
];

/** `service` completes the sentence, e.g. "iPhone battery replacement". */
export function CoverageAreas({ service }: { service: string }) {
  return (
    <section className="bg-white border-b border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BadgeIntro
          narrow={false}
          eyebrow="Premium Doorstep Coverage"
          title="Posh & Elite Communities We Serve In Dubai"
          description={`Our bespoke mobile cleanroom vans deliver rapid, high-end ${service} on-demand to Dubai's most exclusive residential districts and business hubs.`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {districts.map((district) => (
            <div key={district.title} className="card reveal space-y-4 bg-[#fafbfc] p-6 rounded-xl border border-gray-200/60">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200/60">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{district.title}</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-600 font-sans font-medium">
                {district.areas.map((area) => (
                  <li key={area.name} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>
                      {area.name} <span className="text-[10px] text-gray-400 font-normal">({area.detail})</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-1.5 text-[10px] text-blue-600 font-bold bg-blue-50 border border-blue-100/50 p-2 rounded">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                Travel Interval: {district.travel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
