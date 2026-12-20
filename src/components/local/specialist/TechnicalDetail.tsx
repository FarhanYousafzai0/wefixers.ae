import type { Specialist } from "@/content/specialists";

/** Renders **double asterisks** as bold. Splitting on the marker leaves the bold parts at odd indexes. */
function BoldText({ text }: { text: string }) {
  return text.split("**").map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part));
}

type Props = { heading: string; intro: string[]; cards: Specialist["seoCards"] };

export function TechnicalDetail({ heading, intro, cards }: Props) {
  return (
    <section className="bg-white border-y border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 space-y-4">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Technical Detail</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{heading}</h2>
          {intro.map((paragraph) => (
            <p key={paragraph} className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map(({ title, body }) => (
            <div key={title} className="bg-[#fafbfc] border border-gray-200 rounded-2xl p-6 space-y-2.5 shadow-2xs">
              <h3 className="font-black text-gray-900 text-sm tracking-tight">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                <BoldText text={body} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
