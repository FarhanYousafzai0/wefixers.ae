import { PlainHeading } from "./SectionHeadings";
import { type VariantTab, VariantTabs } from "./VariantTabs";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  tabs: VariantTab[];
  defaultKey: string;
  /** Set when another section sits directly above on the same background. */
  flushTop?: boolean;
};

export function VariantSection({ eyebrow, title, description, tabs, defaultKey, flushTop = false }: Props) {
  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${flushTop ? "pb-12" : "py-12"}`}>
      <PlainHeading eyebrow={eyebrow} title={title} description={description} />
      <VariantTabs label={title} tabs={tabs} defaultKey={defaultKey} />
    </section>
  );
}
