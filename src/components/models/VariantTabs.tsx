"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

export type VariantTab = { key: string; caption: string; label: string; panel: ReactNode };

type Props = { label: string; tabs: VariantTab[]; defaultKey: string };

/** Panels are rendered on the server and passed in, so only the selection runs on the client. */
export function VariantTabs({ label, tabs, defaultKey }: Props) {
  const id = useId();
  const tabList = useRef<HTMLDivElement>(null);
  const [activeKey, setActiveKey] = useState(defaultKey);
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.key === activeKey),
  );
  const active = tabs[activeIndex];

  const selectWithKeyboard = (event: KeyboardEvent) => {
    const targets: Record<string, number | undefined> = {
      ArrowRight: (activeIndex + 1) % tabs.length,
      ArrowLeft: (activeIndex - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActiveKey(tabs[target].key);
    tabList.current?.querySelectorAll("button")[target]?.focus();
  };

  return (
    <>
      <div
        ref={tabList}
        role="tablist"
        aria-label={label}
        onKeyDown={selectWithKeyboard}
        className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-8"
      >
        {tabs.map((tab) => {
          const selected = tab.key === active.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`${id}-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveKey(tab.key)}
              className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer ${
                selected
                  ? "bg-blue-600 border-blue-600 text-white shadow-md"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              <span className="text-[9px] block font-black uppercase text-gray-400">{tab.caption}</span>
              <span className="text-xs sm:text-sm font-black block mt-0.5 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-${active.key}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {active.panel}
      </div>
    </>
  );
}
