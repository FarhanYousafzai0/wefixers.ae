import type { ReactNode } from "react";
import { TopicIcon } from "./TopicIcon";

type Props = { title: string; children: ReactNode; compact?: boolean };

/** Text card with a subject icon. `compact` is the single-column variant beside the map. */
export function TopicCard({ title, children, compact = false }: Props) {
  return (
    <article
      className={`card reveal flex items-start border border-gray-200 ${
        compact ? "gap-3 bg-white p-4 rounded-lg" : "gap-4 bg-[#fafbfc] p-5 sm:p-6 rounded-2xl"
      }`}
    >
      <span
        className={`card-icon flex items-center justify-center shrink-0 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 ${
          compact ? "w-8 h-8" : "w-10 h-10"
        }`}
      >
        <TopicIcon topic={title} className={compact ? "w-4 h-4" : "w-5 h-5"} />
      </span>
      <div className="min-w-0 space-y-1.5">
        <h3 className={`font-black tracking-tight ${compact ? "text-xs text-blue-600" : "text-sm text-gray-900"}`}>{title}</h3>
        <p className={`text-xs leading-relaxed ${compact ? "text-gray-600" : "text-gray-500"}`}>{children}</p>
      </div>
    </article>
  );
}
