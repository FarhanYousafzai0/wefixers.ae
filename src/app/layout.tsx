import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { preload } from "react-dom";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/config/site";
import { businessJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seoName, template: `%s | ${site.name}` },
  authors: [{ name: site.seoName }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  other: { "geo.region": "AE-DU", "geo.placename": "Dubai" },
};

export const viewport: Viewport = { themeColor: "#0072bc" };

export default function RootLayout({ children }: { children: ReactNode }) {
  preload("/fonts/plus-jakarta-sans-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <JsonLd data={businessJsonLd} />
        <div className="min-h-screen bg-[#fafbfc] text-slate-800 antialiased font-sans selection:bg-blue-600 selection:text-white relative">
          {/* Boundaries let React hydrate each part separately instead of in one long task. */}
          <Suspense>
            <Header />
          </Suspense>
          <main>
            <Suspense>{children}</Suspense>
          </main>
          <Suspense>
            <Footer />
          </Suspense>
          <FloatingContact />
        </div>
      </body>
    </html>
  );
}
