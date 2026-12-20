"use client";

import { Search } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { commonSearches, enquiryHref } from "./repair-enquiry";

/** Sends whatever the visitor describes to WhatsApp, with suggestions for common repairs. */
export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const term = query.trim();
  const matches = term ? commonSearches.filter((search) => search.toLowerCase().includes(term.toLowerCase())) : [];

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!term) {
      input.current?.focus();
      return;
    }
    setOpen(false);
    window.open(enquiryHref(term), "_blank", "noopener");
  };

  return (
    <div
      className="relative max-w-lg z-20"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        input.current?.focus();
        setOpen(false);
      }}
    >
      <form onSubmit={onSubmit} role="search" className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            ref={input}
            type="text"
            aria-label="Describe your iPhone problem"
            autoComplete="off"
            placeholder="Search e.g. iPhone screen repair near me..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-blue-500/30 focus:border-blue-500 shadow-xs text-xs transition-all"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider rounded-md transition-all shadow-xs cursor-pointer border border-blue-600"
        >
          Find Solution
        </button>
      </form>
      {open && matches.length > 0 && (
        <div
          className="absolute left-0 right-0 mt-1 bg-white rounded-lg shadow-md border border-gray-200 max-h-52 overflow-y-auto z-30 py-1.5"
          // Safari does not focus links on click, so without this the blur would close the list first.
          onMouseDown={(event) => event.preventDefault()}
        >
          <p className="text-[9px] font-bold text-slate-400 px-3 py-0.5 tracking-wider uppercase">Are you looking for:</p>
          {matches.map((match) => (
            <a
              key={match}
              href={enquiryHref(match)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setQuery(match);
                setOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-bold transition-colors flex items-center gap-1.5"
            >
              <span className="w-1 h-1 rounded-full bg-blue-500" />
              {match}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
