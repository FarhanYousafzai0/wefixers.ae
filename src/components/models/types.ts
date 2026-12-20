import type { Faq } from "@/components/ui/FaqList";
import type { ModelId } from "@/lib/routes";

export interface ModelVariant {
  key: string;
  name: string;
  commonIssue: string;
  estimatedTime: string;
}

/** Copy shared by the screen, battery and camera page of every iPhone model. */
export interface ModelContent {
  id: ModelId;
  seriesName: string;
  heroBadge: string;
  heroLocations: string;
  heroSubtext: string;
  qualityCheckpoints: string[];
  defaultVariantKey: string;
  seoSectionHeading: string;
  seoIntroParagraphs: string[];
  /** `**text**` in a card body is rendered bold. */
  seoCards: { title: string; body: string }[];
  whyChoose: { title: string; subtitle: string; badge: string };
  faqs: Faq[];
  ctaHeading: string;
  ctaSubtext: string;
}
