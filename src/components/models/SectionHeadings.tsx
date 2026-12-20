import { Eyebrow } from "@/components/ui/Eyebrow";

type PlainHeadingProps = { eyebrow: string; title: string; description: string };

export function PlainHeading({ eyebrow, title, description }: PlainHeadingProps) {
  return (
    <div className="text-left mb-8 space-y-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">{description}</p>
    </div>
  );
}

type BadgeHeadingProps = { badge: string; title: string; description: string; wide?: boolean };

export function BadgeHeading({ badge, title, description, wide = false }: BadgeHeadingProps) {
  return (
    <div className="text-left max-w-3xl mb-12 space-y-2">
      <Eyebrow pill>{badge}</Eyebrow>
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      <p className={`text-gray-500 text-xs sm:text-sm leading-relaxed font-sans font-normal ${wide ? "" : "max-w-2xl"}`}>
        {description}
      </p>
    </div>
  );
}
