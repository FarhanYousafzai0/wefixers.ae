import { ArrowLeft, Flame } from "@/components/ui/icons";
import Link from "next/link";
import type { ReactNode } from "react";
import { pathFor } from "@/lib/routes";

/** Dark full-width page header. */
export function PageHero({ children }: { children: ReactNode }) {
  return (
    <div className="bg-slate-900 text-white pt-24 pb-14 sm:py-32 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">{children}</div>
    </div>
  );
}

export function BackHomeLink() {
  return (
    <Link
      href={pathFor("home")}
      className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-xs font-black uppercase tracking-wider mb-6 cursor-pointer group"
    >
      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      Back to Home
    </Link>
  );
}

export function HeroBadge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-blue-900/40 border border-blue-800/60 rounded text-[10px] text-blue-400 font-black tracking-widest uppercase">
      <Flame className="w-3.5 h-3.5 text-blue-500" />
      {children}
    </div>
  );
}
