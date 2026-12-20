"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site, telHref } from "@/config/site";
import type { NavItem } from "./nav-data";

export type MobileNavEntry = { name: string; href: string; items?: NavItem[] };

const ROW =
  "block w-full text-left px-4 py-3 rounded-xl text-[13px] font-bold text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors cursor-pointer";

export function MobileMenu({ entries }: { entries: MobileNavEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="p-2.5 bg-slate-50 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu className="w-5 h-5" />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => (event.target as HTMLElement).closest("a") && close()}
        className="fixed inset-0 m-0 w-screen h-dvh max-w-none max-h-none bg-white open:flex flex-col"
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-slate-100 shrink-0">
          <Logo size="sm" id="logo-menu" />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="p-2 rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5" aria-label="Mobile">
          {entries.map((entry) =>
            entry.items ? (
              <details key={entry.name} name="mobile-nav" className="group">
                <summary className={`${ROW} flex! items-center justify-between`}>
                  <span>{entry.name}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="mt-1 mb-1 ml-3 pl-3 border-l border-slate-100 space-y-0.5">
                  {entry.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      className="block px-3 py-2 rounded-lg hover:bg-blue-50/60 transition-colors group/sub"
                    >
                      <span className="block text-[12px] font-bold text-slate-600 group-hover/sub:text-blue-600 transition-colors">
                        {item.name}
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{item.sub}</span>
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={entry.name} href={entry.href} className={ROW}>
                {entry.name}
              </Link>
            ),
          )}
        </nav>
        <div className="shrink-0 border-t border-slate-100 bg-slate-50/60 px-4 py-4 space-y-3">
          <a href={telHref} className="flex items-center justify-center gap-2 text-[13px] font-black text-slate-700">
            <PhoneCall className="w-4 h-4 text-blue-600" />
            <span>{site.phone.display}</span>
          </a>
          <Link
            href="/#booking-form"
            className="block w-full py-2.5 text-center text-[11px] font-black uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs border border-blue-600"
          >
            Book Free Diagnostic
          </Link>
          <p className="pt-2 text-center text-[9px] text-slate-400 font-black uppercase tracking-wider">
            Dubai&apos;s iPhone Specialty Lab
          </p>
        </div>
      </dialog>
    </>
  );
}
