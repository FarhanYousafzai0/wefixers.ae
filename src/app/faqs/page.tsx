import { FaqsPage } from "@/components/info/FaqsPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("faqs");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("faqs")} />
      <FaqsPage />
    </>
  );
}
