import { GuidelinesPage } from "@/components/info/GuidelinesPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("guidelines");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("guidelines")} />
      <GuidelinesPage />
    </>
  );
}
