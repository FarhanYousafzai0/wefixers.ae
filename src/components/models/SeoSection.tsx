import { Fragment } from "react";
import { ServiceCenterCard } from "@/components/ui/ServiceCenterCard";
import { TopicCard } from "@/components/ui/TopicCard";
import { site } from "@/config/site";
import type { ModelContent } from "./types";

type Props = { content: ModelContent; cardsHeading: string; expertise: string };

export function SeoSection({ content, cardsHeading, expertise }: Props) {
  return (
    <section className="bg-slate-50 border-y border-gray-200 py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">{content.seoSectionHeading}</h2>
              {content.seoIntroParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-xs text-gray-600 leading-relaxed mt-2">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="space-y-4 pt-2 border-t border-gray-200/60">
              <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">{cardsHeading}</h3>
              <div className="grid grid-cols-1 gap-4">
                {content.seoCards.map((card) => (
                  <TopicCard key={card.title} title={card.title} compact>
                    <EmphasisedText text={card.body} />
                  </TopicCard>
                ))}
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
              <strong>Why {site.name}?</strong> {expertise}
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <ServiceCenterCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Renders `**text**` segments bold. */
function EmphasisedText({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>));
}
