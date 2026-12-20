import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";

const VARIANTS = {
  primary:
    "bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 text-white shadow-sm shadow-blue-600/25 hover:shadow-md hover:shadow-blue-600/30",
  light: "bg-white hover:bg-blue-50 border-white text-blue-600 shadow-sm",
  whatsapp: "bg-emerald-600 hover:bg-emerald-700 border-emerald-600 hover:border-emerald-700 text-white shadow-sm",
  glass: "bg-white/10 hover:bg-white/20 border-white/20 text-white",
  outline: "bg-white hover:bg-blue-50 border-gray-200 hover:border-blue-600 text-gray-700 hover:text-blue-600 shadow-2xs",
} as const;

const SIZES = {
  sm: "gap-1.5 px-3.5 py-2 text-[10px]",
  md: "gap-2 px-6 py-3 text-xs",
} as const;

export type ButtonStyle = {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
};

/** Shared look for links and real `<button>` elements. */
export const buttonClass = ({ variant = "primary", size = "md", className = "" }: ButtonStyle = {}) =>
  `btn group/btn inline-flex items-center justify-center text-center rounded-lg border font-black uppercase tracking-wider cursor-pointer ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

type Props = ButtonStyle & {
  href: string;
  icon?: ComponentType<{ className?: string }>;
  /** Trailing arrow that slides on hover. */
  arrow?: boolean;
  newTab?: boolean;
  prefetch?: false;
  children: ReactNode;
};

export function ButtonLink({ href, icon: Icon, arrow, newTab, prefetch, children, ...style }: Props) {
  const iconSize = style.size === "sm" ? "w-3.5 h-3.5 shrink-0" : "w-4 h-4 shrink-0";
  const content = (
    <>
      {Icon && <Icon className={iconSize} />}
      <span>{children}</span>
      {arrow && <ArrowRight className={`${iconSize} transition-transform duration-300 group-hover/btn:translate-x-1`} />}
    </>
  );
  const className = buttonClass(style);

  if (href.startsWith("/")) {
    const samePage = /^\/[?#]/.test(href); // Homepage sections: nothing new to load from most entry points.
    return (
      <Link href={href} prefetch={samePage ? false : prefetch} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  );
}
