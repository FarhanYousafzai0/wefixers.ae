import type { LucideIcon } from "lucide-react";

export interface IconCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface SeriesSummary {
  id: string;
  title: string;
  commonIssue: string;
  estimatedTime: string;
}

export interface PriceTier {
  name: string;
  note: string;
  tone: "blue" | "indigo" | "emerald";
  recommended?: boolean;
}

export interface LocalTopic {
  title: string;
  /** Plain text with the highlighted search phrases marked as `strong`. */
  body: (string | { strong: string })[];
}
