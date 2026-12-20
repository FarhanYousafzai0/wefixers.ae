type Props = { eyebrow: string; title: string; description: string };

/** Left-aligned heading with a plain eyebrow, used above the selector and repair menu. */
export function PlainIntro({ eyebrow, title, description }: Props) {
  return (
    <div className="text-left mb-8 space-y-2">
      <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase">{eyebrow}</span>
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">{description}</p>
    </div>
  );
}

/** Heading with a pill eyebrow, used by the full-width bands. */
export function BadgeIntro({ eyebrow, title, description, narrow = true }: Props & { narrow?: boolean }) {
  return (
    <div className="text-left max-w-3xl mb-12 space-y-2">
      <span className="text-[10px] font-black text-blue-600 tracking-wider uppercase bg-blue-50 px-2.5 py-1 rounded border border-blue-100 inline-block">
        {eyebrow}
      </span>
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      <p className={`text-gray-500 text-xs sm:text-sm leading-relaxed font-sans font-normal ${narrow ? "max-w-2xl" : ""}`}>
        {description}
      </p>
    </div>
  );
}
