import { TopicIcon } from "./TopicIcon";

type Props = { children: string; pill?: boolean };

/** Small label above a section heading, with an icon that matches its subject. */
export function Eyebrow({ children, pill = false }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-black text-blue-600 tracking-wider uppercase ${
        pill ? "bg-blue-50 px-2.5 py-1 rounded border border-blue-100" : ""
      }`}
    >
      <TopicIcon topic={children} className="w-3.5 h-3.5 shrink-0" />
      {children}
    </span>
  );
}
