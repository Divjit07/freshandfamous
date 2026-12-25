import type { Metadata } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SaleProvider } from "@/components/sale/sale-provider";
import { findAsset } from "@/lib/assets";
import { isSaleLive } from "@/lib/sale";
import { SITE_URL } from "@/lib/site";
import { GoogleTag } from "@/components/analytics/google-tag";
import { JsonLd, siteJsonLd } from "@/components/seo/json-ld";
import { resolvedEntries } from "@/lib/shop-entries.server";
import "./globals.css";

const display = Cormorant({ subsets: ["latin"], variable: "--font-cormorant" });
const body = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

// Share card: the sale card while the sale is live at build time, the
// evergreen card otherwise. (Redeploy once after the sale to swap it back.)
const ogImage = isSaleLive() ? "/og-christmas.jpg" : findAsset("og");

const DESCRIPTION =
  "Shop 6ES™ Extrait de Parfum for Him and Her, a long-lasting luxury perfume made in Toronto, plus Mr Fresh car air fresheners. Free shipping in Canada.";

export const metadata: Metadata = {
  title: {
    default: "Fresh & Famous | 6ES™ Extrait de Parfum, Made in Toronto",
    template: "%s | Fresh & Famous",
  },
  description: DESCRIPTION,
  applicationName: "Fresh & Famous",
  // The apex is the canonical host — www 308-redirects to it.
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "Fresh & Famous",
    title: "Fresh & Famous | 6ES™ Extrait de Parfum",
    description: "Born to Stand Out. Built to Be Fresh. Luxury extrait de parfum from Toronto.",
    locale: "en_CA",
    type: "website",
    url: "/",
    ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: "6ES Extrait de Parfum by Fresh & Famous" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    ...(ogImage ? { images: [ogImage] } : {}),
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  // Google Search Console ownership — set GOOGLE_SITE_VERIFICATION in Vercel.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-foreground text-background">
        <JsonLd data={siteJsonLd()} />
        <GoogleTag />
        {/* Sale state as of this render; the client re-checks the live clock. */}
        <SaleProvider serverLive={isSaleLive()}>
          <SiteHeader
            menu={{ entries: resolvedEntries(), promoImage: findAsset("celebrity/famous-hero-bg") }}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </SaleProvider>
      </body>
    </html>
  );
}
