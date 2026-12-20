import { Mail, MapPin, Phone } from "@/components/ui/icons";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { mailHref, site, telHref, whatsappHref } from "@/config/site";
import { bookingHref, pathFor } from "@/lib/routes";
import { areas } from "./nav-data";

type FooterLink = readonly [name: string, href: string];

const repairs: FooterLink[] = [
  ["iPhone Screen Replacement", pathFor("screen-replacement")],
  ["iPhone Battery Replacement", pathFor("battery-replacement")],
  ["iPhone Camera Replacement", pathFor("camera-replacement")],
  ["Back Glass Replacement", pathFor("back-glass")],
  ["Water Damage Repair", pathFor("water-damage")],
  ["Free Diagnostics", pathFor("diagnostics")],
  ["MacBook Repair", pathFor("macbook")],
  ["iPad Repair", pathFor("ipad")],
  ["Book a Repair", bookingHref()],
];

const help: FooterLink[] = [
  ["Repair Guidelines", pathFor("guidelines-page")],
  ["FAQs", pathFor("faqs-page")],
];

const HEADING = "text-[10px] font-black text-gray-900 uppercase tracking-wider";

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="space-y-3">
      <h2 className={HEADING}>{title}</h2>
      <ul className="space-y-2 text-xs">
        {links.map(([name, href]) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className="hover:text-blue-600 transition-colors text-gray-500 font-bold inline-block"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-28 md:pb-10 text-left text-gray-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-gray-200">
          <div className="lg:col-span-4 space-y-4">
            <Logo id="logo-footer" />
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Dubai&apos;s premium mobile hardware laboratory. Specialist technicians restoring TrueTone, premium OLED, OEM back
              glass, and original battery health profiles under medical cleanroom standards.
            </p>
            <div className="space-y-2 text-xs text-gray-500">
              <a
                href={telHref}
                className="flex items-center gap-2 font-black text-gray-900 hover:text-blue-600 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                {site.phone.display}
              </a>
              <a href={mailHref} className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                {site.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {site.address.full}
              </p>
            </div>
          </div>
          <div className="lg:col-span-3 space-y-5">
            <LinkColumn title="Repairs & Devices" links={repairs} />
            <LinkColumn title="Helpful Info" links={help} />
          </div>
          <div className="lg:col-span-3 space-y-3">
            <h2 className={HEADING}>Dubai Sectors Covered</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {areas.map((area) => (
                <Link
                  key={area.href}
                  href={area.href}
                  prefetch={false}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                  <span className="font-bold">{area.name}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 space-y-3">
            <h2 className={HEADING}>Hours &amp; Standards</h2>
            <div className="space-y-3 text-xs text-gray-500">
              <div className="space-y-0.5">
                <p className="font-black text-gray-900">Operating Hours</p>
                <p>{site.hours.display}</p>
                <p className="text-[10px] text-gray-400 font-bold">{site.hours.days}</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-black text-gray-900">Compliance</p>
                <p>ESD-Safe cleanroom</p>
                <p>Experienced Technicians</p>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 font-black tracking-wider uppercase gap-4">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href={pathFor("guidelines-page")} prefetch={false} className="hover:text-blue-600">
              Repair Guidelines
            </Link>
            <Link href={pathFor("faqs-page")} prefetch={false} className="hover:text-blue-600">
              FAQs
            </Link>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
