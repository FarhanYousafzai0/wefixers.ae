import { Eyebrow } from "@/components/ui/Eyebrow";
import { TopicCard } from "@/components/ui/TopicCard";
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
          <Eyebrow>Technical Detail</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{heading}</h2>
          {intro.map((paragraph) => (
            <p key={paragraph} className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map(({ title, body }) => (
            <TopicCard key={title} title={title}>
              <BoldText text={body} />
            </TopicCard>
          ))}
        </div>
      </div>
    </section>
  );
}
