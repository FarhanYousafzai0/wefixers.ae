"use client";

import { Smartphone } from "@/components/ui/icons";
import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

type Props = {
  label: string;
  defaultId: string;
  tabs: { id: string; title: string; panel: ReactNode }[];
};

/** Panels are rendered on the server and only toggled here, so every series stays in the HTML. */
export function SeriesTabs({ label, defaultId, tabs }: Props) {
  const [activeId, setActiveId] = useState(defaultId);
  const baseId = useId();
  const tabList = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: KeyboardEvent) => {
    const current = tabs.findIndex((tab) => tab.id === activeId);
    const last = tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveId(tabs[next].id);
    tabList.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  return (
    <>
      <div
        ref={tabList}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-2 mb-8 overflow-x-auto no-scrollbar -mx-4 px-4 py-1 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
      >
        {tabs.map(({ id, title }) => {
          const active = id === activeId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${id}`}
              aria-selected={active}
              aria-controls={`${baseId}-panel-${id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveId(id)}
              className={`btn inline-flex items-center gap-1.5 shrink-0 px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer border ${
                active
                  ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              {title}
            </button>
          );
        })}
      </div>
      {tabs.map(({ id, panel }) => (
        <div
          key={id}
          role="tabpanel"
          id={`${baseId}-panel-${id}`}
          aria-labelledby={`${baseId}-tab-${id}`}
          hidden={id !== activeId}
        >
          {panel}
        </div>
      ))}
    </>
  );
}
