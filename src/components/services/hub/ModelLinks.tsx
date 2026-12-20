import Link from "next/link";
import { MODEL_IDS, modelPath } from "@/lib/routes";

const NEWEST_FIRST = [...MODEL_IDS].reverse();

type Props = { kind: "battery" | "camera"; title: string; description: string };

export function ModelLinks({ kind, title, description }: Props) {
  const part = kind === "battery" ? "Battery" : "Camera";
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
        <div className="space-y-1 mb-5">
          <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">Model-Specific Pages</span>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">{title}</h3>
          <p className="text-xs text-gray-500 max-w-2xl">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {NEWEST_FIRST.map((model) => (
            <Link
              key={model}
              href={modelPath(model, kind)}
              prefetch={false}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs font-black text-gray-700 hover:border-blue-600 hover:text-blue-600 transition-colors cursor-pointer shadow-2xs"
            >
              {`iPhone ${model.slice("iphone".length)} ${part} →`}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
