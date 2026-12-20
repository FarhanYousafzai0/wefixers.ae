import { ServiceCenterCard } from "@/components/ui/ServiceCenterCard";
import type { LocalTopic } from "./types";

type Props = { title: string; paragraphs: string[]; topicsTitle: string; topics: LocalTopic[]; whyUs: string };

/** Long-form local copy next to the service centre map. */
export function LocalGuide({ title, paragraphs, topicsTitle, topics, whyUs }: Props) {
  return (
    <section className="bg-slate-50 border-y border-gray-200 py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-xs text-gray-600 leading-relaxed mt-2">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="space-y-4 pt-2 border-t border-gray-200/60">
              <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">{topicsTitle}</h3>
              <div className="grid grid-cols-1 gap-4">
                {topics.map((topic) => (
                  <div key={topic.title} className="bg-white p-4 rounded-lg border border-gray-200/80 space-y-1.5 shadow-2xs">
                    <h4 className="text-xs font-black text-blue-600 font-sans">{topic.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {topic.body.map((part) =>
                        typeof part === "string" ? part : <strong key={part.strong}>{part.strong}</strong>,
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-900">
              <strong>Why WeFixers?</strong> {whyUs}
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
