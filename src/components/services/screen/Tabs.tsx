"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type TabItem = { id: string; label: ReactNode; panel: ReactNode };

type Props = {
  /** Prefix for element ids. Must be unique per page. */
  name: string;
  label: string;
  tabs: TabItem[];
  defaultTab: string;
  listClassName: string;
  tabClassName: string;
  activeClassName: string;
  inactiveClassName: string;
};

/** Panels are rendered on the server and stay in the HTML; only the selection is client state. */
export function Tabs(props: Props) {
  const { name, label, tabs, defaultTab, listClassName, tabClassName, activeClassName, inactiveClassName } = props;
  const [active, setActive] = useState(defaultTab);
  const list = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: KeyboardEvent) => {
    const current = tabs.findIndex((tab) => tab.id === active);
    const targets: Record<string, number | undefined> = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(tabs[next].id);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  };

  return (
    <>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className={listClassName}>
        {tabs.map(({ id, label: tabLabel }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${name}-tab-${id}`}
            aria-selected={id === active}
            aria-controls={`${name}-panel-${id}`}
            tabIndex={id === active ? 0 : -1}
            onClick={() => setActive(id)}
            className={`${tabClassName} ${id === active ? activeClassName : inactiveClassName}`}
          >
            {tabLabel}
          </button>
        ))}
      </div>
      {tabs.map(({ id, panel }) => (
        <div key={id} role="tabpanel" id={`${name}-panel-${id}`} aria-labelledby={`${name}-tab-${id}`} hidden={id !== active}>
          {panel}
        </div>
      ))}
    </>
  );
}
