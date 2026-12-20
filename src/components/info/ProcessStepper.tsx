"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

export interface ProcessStep {
  title: string;
  desc: string;
}

const stepNumber = (index: number) => String(index + 1).padStart(2, "0");

/** Vertical tabs. Every panel stays in the HTML so search engines see all steps. */
export function ProcessStepper({ steps, label }: { steps: ProcessStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKeyDown = (event: KeyboardEvent) => {
    const last = steps.length - 1;
    const targets: Partial<Record<string, number>> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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
              id={`${id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all cursor-pointer flex items-center gap-3 ${selected ? "bg-blue-600 border-blue-600" : "bg-white/5 border-white/10 hover:border-white/30"}`}
            >
              <span className={`text-xs font-black font-mono ${selected ? "text-white" : "text-blue-400"}`}>
                {stepNumber(index)}
              </span>
              <span className="text-xs font-black text-white">{step.title}</span>
            </button>
          );
        })}
      </div>
      <div className="lg:col-span-7">
        {steps.map((step, index) => (
          <div
            key={step.title}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={index !== active}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 h-full flex flex-col justify-center"
          >
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3">
              Step {stepNumber(index)}
            </span>
            <h3 className="text-xl font-black text-white mb-3">{step.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
