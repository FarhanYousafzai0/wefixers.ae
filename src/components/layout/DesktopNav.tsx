import { MapPin } from "@/components/ui/icons";
import Link from "next/link";
import { type NavEntry, navigation } from "./nav-data";

const PANEL =
  "absolute top-full z-50 mt-1 bg-white border border-gray-200/80 rounded-xl shadow-xl invisible opacity-0 transition-[opacity,visibility] duration-200 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100 before:absolute before:inset-x-0 before:-top-1.5 before:h-1.5";
const HEADING = "text-[9px] font-black text-gray-400 uppercase tracking-widest px-2 pb-1.5";

function Chevron() {
  return (
    <svg className="w-3 h-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function ModelsPanel({ entry }: { entry: Extract<NavEntry, { menu: "models" }> }) {
  return (
    <div className={`${PANEL} left-1/2 -translate-x-1/2 w-72 py-2.5`}>
      <Link href={entry.lead.href} prefetch={false} className="block px-4 py-1.5 hover:bg-slate-50 transition-colors group/item">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
          <span className="text-xs font-black text-gray-950 group-hover/item:text-blue-600 transition-colors">
            {entry.lead.name}
          </span>
        </span>
        <span className="block text-[10px] text-gray-400 pl-3.5 mt-0.5">{entry.lead.sub}</span>
      </Link>
      {entry.items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          prefetch={false}
          className="block ml-6 mr-3 px-3 py-1.5 hover:bg-blue-50/50 rounded-md transition-colors group/item"
        >
          <span className="block text-[11px] font-bold text-gray-700 group-hover/item:text-blue-600 transition-colors">
            {item.name}
          </span>
          <span className="block text-[9px] text-gray-400 pl-3">{item.sub}</span>
        </Link>
      ))}
    </div>
  );
}

function MorePanel({ entry }: { entry: Extract<NavEntry, { menu: "more" }> }) {
  return (
    <div className={`${PANEL} right-0 w-[34rem] p-4 grid grid-cols-2 gap-4`}>
      <div>
        <p className={HEADING}>Specialist Repairs</p>
        {entry.specialist.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className="block px-2 py-1.5 hover:bg-blue-50/50 rounded-md transition-colors group/item"
          >
            <span className="block text-[11px] font-black text-gray-800 group-hover/item:text-blue-600 transition-colors">
              {item.name}
            </span>
            <span className="block text-[9px] text-gray-400">{item.sub}</span>
          </Link>
        ))}
      </div>
      <div>
        <p className={HEADING}>Service Areas</p>
        {entry.areas.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className="px-2 py-1 hover:bg-blue-50/50 rounded-md transition-colors group/item flex items-center gap-1.5"
          >
            <MapPin className="w-3 h-3 text-blue-500 shrink-0" />
            <span className="text-[11px] font-bold text-gray-700 group-hover/item:text-blue-600 transition-colors">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Menus open with CSS on hover and keyboard focus, so they need no JavaScript. */
export function DesktopNav() {
  return (
    <nav className="hidden md:flex items-center gap-4 lg:gap-6" aria-label="Main">
      {navigation.map((entry) =>
        entry.menu ? (
          <div key={entry.name} className="relative group/menu">
            <Link
              href={entry.href}
              className="text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors py-2.5 flex items-center gap-1"
            >
              <span>
                {entry.name}
                {entry.menu === "more" && <span className="sr-only"> repair services and areas</span>}
              </span>
              <Chevron />
            </Link>
            {entry.menu === "models" ? <ModelsPanel entry={entry} /> : <MorePanel entry={entry} />}
          </div>
        ) : (
          <Link
            key={entry.name}
            href={entry.href}
            className="text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors py-1"
          >
            {entry.name}
          </Link>
        ),
      )}
    </nav>
  );
}
