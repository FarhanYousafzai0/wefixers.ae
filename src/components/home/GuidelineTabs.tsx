"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

type Tab = { title: string; subtitle: string; icon: ReactNode; panel: ReactNode };

/** Vertical tabs. Panels are rendered by the server and stay in the HTML, hidden until selected. */
export function GuidelineTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 text-left">
        <p id={`${id}-label`} className="text-[9px] font-black text-gray-400 tracking-wider uppercase mb-1 px-1">
          Select Guideline Chapter
        </p>
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-labelledby={`${id}-label`}
          onKeyDown={onKeyDown}
          className="flex flex-col space-y-1.5"
        >
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.title}
                ref={(element) => {
                  buttons.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`p-3.5 rounded-lg flex items-center gap-3.5 text-left transition-all cursor-pointer border ${
                  selected
                    ? "bg-white border-blue-600 shadow-xs text-blue-600"
                    : "bg-transparent border-transparent hover:bg-gray-100 text-slate-600"
                }`}
              >
                <span
                  className={`p-2 rounded-md border shrink-0 ${selected ? "bg-blue-50 border-blue-200" : "bg-white border-gray-200"}`}
                >
                  {tab.icon}
                </span>
                <span>
                  <span className="block text-[9px] font-black text-gray-400 uppercase tracking-wider">{tab.subtitle}</span>
                  <span className="block text-xs font-black text-gray-900 mt-0.5">{tab.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="lg:col-span-7">
        {tabs.map((tab, index) => (
          <div
            key={tab.title}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={0}
            hidden={index !== active}
            className="h-full rounded-lg transition-all duration-200 starting:opacity-0 starting:translate-x-2.5"
          >
            {tab.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
