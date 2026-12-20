import { HomePage } from "@/components/home/HomePage";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("home");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("home")} />
      <HomePage />
    </>
  );
}
