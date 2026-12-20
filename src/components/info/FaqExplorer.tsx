"use client";

import { MessageCircleQuestionMark, Search } from "@/components/ui/icons";
import { type ReactNode, useState } from "react";
import { TopicIcon } from "@/components/ui/TopicIcon";
import type { FaqCategory } from "@/content/faqs";
import { PageHero } from "./PageHero";

const ALL = "All";

type Props = { categories: FaqCategory[]; backLink: ReactNode; intro: ReactNode; sidebar: ReactNode };

/** The search box sits in the hero and the results below it, so both share this one client component. */
export function FaqExplorer({ categories, backLink, intro, sidebar }: Props) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const results = categories
    .filter(({ name }) => category === ALL || name === category)
    .flatMap(({ name, faqs }) => faqs.map((faq) => ({ ...faq, category: name })))
    .filter(({ q, a }) => q.toLowerCase().includes(term) || a.toLowerCase().includes(term));

  return (
    <>
      <PageHero>
        {backLink}
        <div className="max-w-3xl space-y-4">
          {intro}
          <div className="relative max-w-xl pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 mt-1 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search repair questions"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask a question… e.g. 'Will I lose TrueTone?'"
              className="w-full bg-white/10 border border-white/15 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </PageHero>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex gap-2 mb-8 overflow-x-auto no-scrollbar -mx-4 px-4 py-1 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
        >
          {[ALL, ...categories.map(({ name }) => name)].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
              className={`btn inline-flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer border ${name === category ? "bg-blue-600 border-blue-600 text-white shadow-xs" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}
            >
              <TopicIcon topic={name === ALL ? "guideline" : name} className="w-3.5 h-3.5" />
              {name}
            </button>
          ))}
        </div>
        {results.length === 0 ? (
          <div role="status" className="text-center py-16">
            <MessageCircleQuestionMark className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-gray-500">
              No matching questions — try a different word, or just ask us on WhatsApp.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              {results.map((faq) => (
                <details
                  key={faq.q}
                  name="faqs"
                  className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-xs"
                >
                  <summary className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition-colors">
                    <div>
                      <span className="text-[9px] font-black text-blue-600 uppercase tracking-wider">{faq.category}</span>
                      <p className="font-black text-gray-900 text-xs sm:text-sm mt-0.5">{faq.q}</p>
                    </div>
                    <span className="text-blue-600 font-bold shrink-0 text-lg leading-none" aria-hidden="true">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">—</span>
                    </span>
                  </summary>
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-[13px] text-gray-600 leading-relaxed border-t border-gray-50">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
            {sidebar}
          </div>
        )}
      </section>
    </>
  );
}
