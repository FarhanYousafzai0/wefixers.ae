import { CalendarCheck, PhoneCall, ShieldCheck } from "@/components/ui/icons";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { site, telHref } from "@/config/site";
import { bookingHref } from "@/lib/routes";
import { DesktopNav } from "./DesktopNav";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu, type MobileNavEntry } from "./MobileMenu";
import { navigation } from "./nav-data";

const mobileEntries: MobileNavEntry[] = navigation.map((entry) => {
  const { name, href } = entry;
  if (entry.menu === "models") return { name, href, items: [{ ...entry.lead, name: entry.leadMobile }, ...entry.items] };
  if (entry.menu === "more") return { name, href, items: [...entry.specialist, ...entry.areas] };
  return { name, href };
});

export function Header() {
  return (
    <HeaderShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label={`${site.name} home`}>
              <Logo id="logo-header" />
            </Link>
            <span className="hidden sm:inline-flex md:hidden xl:inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-md uppercase font-black tracking-wider">
              <ShieldCheck className="w-3 h-3" />
              Quality Standard
            </span>
          </div>
          <DesktopNav />
          <div className="hidden lg:flex items-center gap-4">
            <a href={telHref} className="flex flex-col items-end text-right">
              <span className="text-[9px] uppercase text-gray-400 font-black leading-none tracking-wider">Emergency Hotline</span>
              <span className="text-xs font-extrabold text-blue-600 leading-normal">{site.phone.display}</span>
            </a>
            <ButtonLink href={bookingHref()} size="sm" icon={CalendarCheck} className="text-[11px]!">
              Book Now
            </ButtonLink>
          </div>
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={telHref}
              aria-label={`Call ${site.phone.display}`}
              className="p-2.5 bg-slate-50 text-slate-700 rounded-xl hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <PhoneCall className="w-4.5 h-4.5" />
            </a>
            <MobileMenu entries={mobileEntries} />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}
