import { Eyebrow } from "@/components/ui/Eyebrow";

type Props = { eyebrow: string; heading: string; text: string };

export function SectionIntro({ eyebrow, heading, text }: Props) {
  return (
    <div className="text-left max-w-3xl mb-8 space-y-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">{heading}</h2>
      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{text}</p>
    </div>
  );
}
