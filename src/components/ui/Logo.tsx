import { site } from "@/config/site";

const SIZES = {
  sm: { mark: 28, word: "text-[19px]", tag: "text-[5.5px]" },
  md: { mark: 36, word: "text-[24px]", tag: "text-[7px]" },
} as const;

/** Keep the artwork in sync with public/favicon.svg. */
function LogoMark({ size, id }: { size: number; id: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00a2e8" />
          <stop offset="1" stopColor="#005691" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${id})`} />
      <path d="M11 16l6.5 17L24 19.5 30.5 33 37 16" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="11.5" r="2.75" fill="#7dd3fc" />
    </svg>
  );
}

/** `id` must be unique per page: it names the SVG gradient. */
export function Logo({ size = "md", id }: { size?: keyof typeof SIZES; id: string }) {
  const { mark, word, tag } = SIZES[size];
  return (
    <span className="inline-flex items-center gap-2" role="img" aria-label={site.name}>
      <LogoMark size={mark} id={id} />
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className={`${word} font-extrabold tracking-tighter leading-none text-[#11113d]`}>
          WE<span className="text-blue-600">FIXERS</span>
        </span>
        <span className={`${tag} font-bold uppercase tracking-[0.08em] text-gray-500 mt-1 whitespace-nowrap`}>
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
