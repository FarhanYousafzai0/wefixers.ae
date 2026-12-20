import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DevicePage } from "@/components/local/DevicePage";
import { LocationPage } from "@/components/local/LocationPage";
import { SpecialistPage } from "@/components/local/SpecialistPage";
import { BatteryModelPage } from "@/components/models/BatteryModelPage";
import { CameraModelPage } from "@/components/models/CameraModelPage";
import { ScreenModelPage } from "@/components/models/ScreenModelPage";
import { BatteryPage } from "@/components/services/BatteryPage";
import { CameraPage } from "@/components/services/CameraPage";
import { Iphone13ScreenPage } from "@/components/services/Iphone13ScreenPage";
import { ScreenPage } from "@/components/services/ScreenPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { findLandingPage, landingPages, type PageDef } from "@/lib/routes";
import { buildMetadata, pageJsonLd, type SeoKey } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => landingPages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return buildMetadata((await params).slug as SeoKey);
}

function LandingPage({ page }: { page: PageDef }) {
  switch (page.type) {
    case "service":
      if (page.kind === "screen") return <ScreenPage />;
      return page.kind === "battery" ? <BatteryPage /> : <CameraPage />;
    case "model":
      if (page.kind === "battery") return <BatteryModelPage model={page.model} />;
      if (page.kind === "camera") return <CameraModelPage model={page.model} />;
      return page.model === "iphone13" ? <Iphone13ScreenPage /> : <ScreenModelPage model={page.model} />;
    case "specialist":
      return <SpecialistPage id={page.id} />;
    case "device":
      return <DevicePage id={page.id} />;
    case "location":
      return <LocationPage id={page.id} />;
  }
}

export default async function Page({ params }: Props) {
  const page = findLandingPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <JsonLd data={pageJsonLd(page.slug as SeoKey)} />
      <LandingPage page={page} />
    </>
  );
}
