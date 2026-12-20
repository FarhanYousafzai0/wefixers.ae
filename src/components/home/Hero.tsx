import { Award, Clock, MapPin, Search, Shield, Truck } from "@/components/ui/icons";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { bookingHref } from "@/lib/routes";
import { HeroSearch } from "./HeroSearch";
import { commonSearches, enquiryHref } from "./repair-enquiry";

const assurances = [
  { icon: Shield, label: "High Quality Parts" },
  { icon: Clock, label: "30-Min Fix Guaranteed" },
  { icon: Award, label: "Trained Techs" },
];

export function Hero() {
  return (
    <section
      id="hero-banner"
      className="relative pt-24 pb-12 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 bg-[#f8f9fa] overflow-hidden border-b border-gray-200"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-100 text-blue-700 font-black text-[10px] tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>iPhone Specialist Diagnostic Center — Dubai</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 leading-[1.12]">
              Premium iPhone Repair <br />
              <span className="text-blue-600">In Dubai</span>
            </h1>
            <div className="space-y-3 max-w-xl">
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Cracked screen, dead battery or water damage? Get same-day{" "}
                <strong className="text-gray-700">iPhone repair in Dubai</strong> at your doorstep in under 30 minutes — high
                quality screens, genuine parts, TrueTone &amp; Face ID preserved.
              </p>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                From the iPhone 11 to the brand-new iPhone 17, our trained engineers replace screens, batteries and cameras inside
                a HEPA-filtered mobile lab van that comes to you — across Dubai Marina, Downtown, Palm Jumeirah, Business Bay, JBR
                and JLT.
              </p>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Just tell us what&apos;s wrong below and we&apos;ll send you an instant, transparent quote — with free call-out
                and no hidden fees, anywhere in Dubai.
              </p>
            </div>
            <HeroSearch />
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Quick Tags:</span>
              {commonSearches.slice(0, 3).map((search) => (
                <a
                  key={search}
                  href={enquiryHref(search)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] bg-white hover:bg-blue-50 hover:text-blue-600 text-gray-600 font-black px-2.5 py-1 rounded-md border border-gray-200/80 transition-all inline-flex items-center gap-1"
                >
                  <Search className="w-3 h-3 text-blue-600" />
                  {search}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3.5 border-t border-gray-200/85 mt-1">
              {assurances.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-[10px] font-black text-gray-600 uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden shadow-xs bg-white p-1.5 border border-gray-200">
              {/* object-cover scales by height here, so `sizes` is the covered width, not the box width. */}
              <Image
                src="/hero-iphone-repair-dubai.webp"
                alt="Dubai premium iPhone repair laboratory workbench with high-tech tools"
                className="w-full h-[280px] sm:h-[340px] object-cover rounded-lg"
                width={1376}
                height={768}
                sizes="(min-width: 1024px) 610px, (min-width: 640px) max(100vw, 610px), max(100vw, 502px)"
                preload
                fetchPriority="high"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 p-3.5 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black text-blue-600 tracking-wider uppercase leading-none mb-1">
                    Dubai Coverage Area
                  </p>
                  <p className="text-xs font-extrabold text-gray-900 leading-snug">
                    Marina, Downtown, Palm &amp; JLT and all areas of Dubai
                  </p>
                </div>
                <ButtonLink href={bookingHref()} size="sm" icon={Truck} className="shrink-0">
                  Book Pickup
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
