"use client";

import { type KeyboardEvent, useId, useRef, useState } from "react";
import type { ProcessStep } from "@/content/devices";

const stepNumber = (index: number) => String(index + 1).padStart(2, "0");

/** Vertical tabs. Every step is rendered, inactive ones are hidden, so the full process stays in the HTML. */
export function ProcessStepper({ label, steps }: { label: string; steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const onKeyDown = (event: KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowDown: (active + 1) % steps.length,
      ArrowUp: (active - 1 + steps.length) % steps.length,
      Home: 0,
      End: steps.length - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="lg:col-span-5 space-y-2"
      >
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <button
              key={step.title}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${selected ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 hover:border-blue-500/40"}`}
            >
              <span className={`text-xs font-black font-mono shrink-0 mt-px ${selected ? "text-white" : "text-blue-600"}`}>
                {stepNumber(index)}
              </span>
              <span className={`text-xs font-black ${selected ? "text-white" : "text-gray-900"}`}>{step.title}</span>
            </button>
          );
        })}
      </div>
      <div className="lg:col-span-7">
        {steps.map((step, index) => (
          <div
            key={step.title}
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            hidden={index !== active}
            className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-center"
          >
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3">
              Step {stepNumber(index)} of {steps.length}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mb-3">{step.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
