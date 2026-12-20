import { Clock, MapPin } from "@/components/ui/icons";
import { BadgeHeading } from "./SectionHeadings";

type District = { name: string; travelTime: string; areas: { name: string; landmark: string }[] };

const districts: District[] = [
  {
    name: "Waterfront & Marina District",
    travelTime: "20–25 Minutes",
    areas: [
      { name: "Palm Jumeirah", landmark: "Signature Villas & Oceana" },
      { name: "Dubai Marina", landmark: "Penthouses & Promenade" },
      { name: "Jumeirah Beach Residence (JBR)", landmark: "Sadaf & Murjan" },
      { name: "Bluewaters Island", landmark: "Caesars Palace Area" },
    ],
  },
  {
    name: "Prestigious Golf Estates & Villas",
    travelTime: "25–30 Minutes",
    areas: [
      { name: "Emirates Hills", landmark: "Elite Mansion Rows" },
      { name: "Arabian Ranches 1, 2 & 3", landmark: "Avenue & Polo Homes" },
      { name: "Jumeirah Golf Estates", landmark: "Whispering Pines" },
      { name: "Al Barari", landmark: "The Nest & Seventh Heaven" },
    ],
  },
  {
    name: "Downtown & Coastal Belts",
    travelTime: "20–25 Minutes",
    areas: [
      { name: "Downtown Dubai", landmark: "Burj Khalifa & Boulevard" },
      { name: "Jumeirah 1, 2 & 3", landmark: "La Mer & Canal Mansions" },
      { name: "Business Bay", landmark: "Executive Towers" },
      { name: "Dubai Hills Estate", landmark: "Club Villas & Parkway" },
    ],
  },
];

type Props = {
  description: string;
  /** Landmark text by area name, where a page words it differently. */
  landmarks?: Record<string, string>;
};

export function CommunitiesSection({ description, landmarks = {} }: Props) {
  return (
    <section className="bg-white border-b border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BadgeHeading
          badge="Premium Doorstep Coverage"
          title="Posh & Elite Communities We Serve In Dubai"
          description={description}
          wide
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {districts.map((district) => (
            <div key={district.name} className="card reveal space-y-4 bg-[#fafbfc] p-6 rounded-xl border border-gray-200/60">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200/60">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{district.name}</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-600 font-sans font-medium">
                {district.areas.map((area) => (
                  <li key={area.name} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>
                      {area.name}{" "}
                      <span className="text-[10px] text-gray-400 font-normal">({landmarks[area.name] ?? area.landmark})</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-1.5 text-[10px] text-blue-600 font-bold bg-blue-50 border border-blue-100/50 p-2 rounded">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                Travel Interval: {district.travelTime}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
