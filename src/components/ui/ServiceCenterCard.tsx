import { MapPinned } from "@/components/ui/icons";
import { mapsEmbedSrc, mapsHref, site } from "@/config/site";

/** Address and map card. `wide` matches the homepage, the default matches the service pages. */
export function ServiceCenterCard({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`bg-white border border-gray-200 space-y-4 shadow-sm ${wide ? "rounded-lg p-5" : "rounded-xl p-6"}`}>
      <div>
        <span className="text-[9px] font-black text-blue-600 tracking-wider uppercase">Physical Specialty Lab</span>
        <h3 className="text-sm font-black text-gray-900">Our JBR Service Center</h3>
        <p className="text-gray-400 text-[10px] mt-0.5">{site.address.short}</p>
      </div>
      <div
        className={`relative w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-50 ${wide ? "aspect-16/9" : "aspect-16/10"}`}
      >
        <iframe
          src={mapsEmbedSrc}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${site.name} JBR laboratory location map`}
        />
      </div>
      <div
        className={`flex items-center justify-between ${wide ? "pt-1" : "flex-col sm:flex-row gap-2 pt-2 border-t border-gray-100"}`}
      >
        <span className="text-[10px] font-bold text-gray-500">{wide ? "Walk-ins & Drop-offs Welcome" : "Walk-ins Welcome"}</span>
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-700 font-black text-xs inline-flex items-center gap-1"
        >
          <MapPinned className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
