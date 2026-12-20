export type Review = {
  name: string;
  /** Area of Dubai, e.g. "Dubai Marina". */
  location: string;
  /** Device that was repaired, e.g. "iPhone 15 Pro". */
  device: string;
  text: string;
  /** As shown to visitors, e.g. "March 2026". */
  date: string;
  /** Path under /public. The customer's initial is shown when omitted. */
  photo?: string;
};

/** Add genuine customer reviews only. The homepage section appears once this list has entries. */
export const reviews: Review[] = [];
