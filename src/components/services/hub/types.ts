import type { IconComponent } from "@/components/ui/icons";

export interface IconCard {
  icon: IconComponent;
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
