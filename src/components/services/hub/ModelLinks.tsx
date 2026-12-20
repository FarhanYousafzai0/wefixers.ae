import { BatteryCharging, Camera } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MODEL_IDS, modelPath } from "@/lib/routes";

const NEWEST_FIRST = [...MODEL_IDS].reverse();

type Props = { kind: "battery" | "camera"; title: string; description: string };

export function ModelLinks({ kind, title, description }: Props) {
  const part = kind === "battery" ? "Battery" : "Camera";
  const Icon = kind === "battery" ? BatteryCharging : Camera;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
        <div className="space-y-1 mb-5">
          <Eyebrow>Model-Specific Pages</Eyebrow>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">{title}</h3>
          <p className="text-xs text-gray-500 max-w-2xl">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {NEWEST_FIRST.map((model) => (
            <ButtonLink key={model} href={modelPath(model, kind)} prefetch={false} variant="outline" icon={Icon} arrow>
              {`iPhone ${model.slice("iphone".length)} ${part}`}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}
