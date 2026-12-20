import { locations } from "@/content/locations";
import { bookingHref, type LocationId } from "@/lib/routes";
import { LocationCoverage, LocationStats, NearbyLocations } from "./location/LocationCoverage";
import { LocationCta, LocationExpertise, LocationFaqs } from "./location/LocationDetails";
import { LocationHero } from "./location/LocationHero";
import { LocationDamage, LocationServices } from "./location/LocationRepairs";

export function LocationPage({ id }: { id: LocationId }) {
  const location = locations[id];
  const { areaName, shortName } = location;
  const bookHref = bookingHref(`iPhone Repair — ${areaName}`);

  return (
    <div className="bg-[#fafbfc] min-h-screen relative text-left">
      <LocationHero location={location} bookHref={bookHref} />
      <LocationStats stats={location.stats} />
      <LocationCoverage location={location} bookHref={bookHref} />
      <LocationDamage areaName={areaName} commonDamage={location.commonDamage} />
      <LocationServices areaName={areaName} />
      <LocationExpertise seoHeading={location.seoHeading} seoIntro={location.seoIntro} seoCards={location.seoCards} />
      <LocationFaqs id={id} areaName={areaName} shortName={shortName} faqs={location.faqs} />
      <NearbyLocations nearby={location.nearby} />
      <LocationCta
        areaName={areaName}
        ctaHeading={location.ctaHeading}
        ctaSubtext={location.ctaSubtext}
        bookHref={bookHref}
      />
    </div>
  );
}
