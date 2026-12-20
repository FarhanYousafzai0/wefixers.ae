import { Clock, MapPin } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { coverageAreas } from "@/content/iphone13-screen";

export function CoverageAreas() {
  return (
    <section className="bg-white border-b border-gray-200 py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <Eyebrow pill>Premium Doorstep Coverage</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Posh &amp; Elite Communities We Serve In Dubai
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-sans font-normal">
            Our bespoke mobile cleanroom vans deliver rapid, high-end screen replacement services on-demand to Dubai&apos;s most
            exclusive residential districts and business hubs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coverageAreas.map((area) => (
            <div key={area.title} className="card reveal space-y-4 bg-[#fafbfc] p-6 rounded-xl border border-gray-200/60">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-200/60">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <h3 className="font-black text-gray-900 text-sm tracking-tight font-sans">{area.title}</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-600 font-sans font-medium">
                {area.places.map(({ name, detail }) => (
                  <li key={name} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>
                      {name} <span className="text-[10px] text-gray-400 font-normal">{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-1.5 text-[10px] text-blue-600 font-bold bg-blue-50 border border-blue-100/50 p-2 rounded">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                Travel Interval: {area.travelTime}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
