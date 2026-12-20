import { ChevronDown } from "@/components/ui/icons";

export type Faq = { q: string; a: string };

type Props = {
  faqs: Faq[];
  /** Groups the items so only one stays open. Must be unique per page. */
  name: string;
  indicator?: "chevron" | "plus";
  openFirst?: boolean;
};

/** Native accordion: works without JavaScript and keeps every answer in the HTML for search engines. */
export function FaqList({ faqs, name, indicator = "chevron", openFirst = false }: Props) {
  const plus = indicator === "plus";
  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => (
        <details
          key={faq.q}
          name={name}
          open={openFirst && index === 0}
          className={`group bg-white border border-gray-200 overflow-hidden ${plus ? "rounded-lg shadow-xs" : "rounded-xl shadow-2xs"}`}
        >
          <summary className="flex items-center justify-between gap-4 px-5 py-4 text-left text-xs sm:text-sm font-black text-gray-900 cursor-pointer hover:bg-slate-50/60 transition-colors">
            <span>{faq.q}</span>
            {plus ? (
              <span className="text-blue-600 font-bold shrink-0" aria-hidden="true">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">—</span>
              </span>
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 group-open:rotate-180" />
            )}
          </summary>
          <p
            className={`px-5 text-xs leading-relaxed ${
              plus ? "pb-5 pt-1 text-gray-600 border-t border-gray-50" : "pb-4 text-gray-500"
            }`}
          >
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
