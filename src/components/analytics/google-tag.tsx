import Script from "next/script";
import { ADS_ID, GA_ID } from "@/lib/analytics";

/**
 * One Google tag for GA4 and Google Ads. Renders nothing until at least one ID
 * is set (NEXT_PUBLIC_GA_MEASUREMENT_ID / NEXT_PUBLIC_GOOGLE_ADS_ID in Vercel).
 *
 * The queue + config run before hydration, so events fired on first render
 * (view_item, purchase) are queued in order behind the config; gtag.js itself
 * loads after hydration and drains the queue, so it never competes with the
 * hero for the main thread.
 */
export function GoogleTag() {
  const ids = [GA_ID, ADS_ID].filter(Boolean);
  if (ids.length === 0) return null;
  const config = ids.map((id) => `gtag('config', ${JSON.stringify(id)});`).join("\n");

  return (
    <>
      {/* Plain inline script: runs as the HTML parses, before hydration. */}
      <script
        id="google-tag-init"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
window.gtag = function gtag(){ window.dataLayer.push(arguments); };
gtag('js', new Date());
${config}`,
        }}
      />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`}
        strategy="afterInteractive"
      />
    </>
  );
}
