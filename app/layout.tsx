import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AuroraGround } from "@/components/ui/aurora-ground";
import {
  BRAND_NAME,
  BOOKING_URL_IS_PLACEHOLDER,
  GHL_CHAT_WIDGET_ID,
  SITE_URL,
} from "@/config/brand";
import { siteGraph } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { GA_ID } from "@/lib/analytics";
import ChatWidgetEvents from "@/components/ChatWidgetEvents";
import "./globals.css";

// Loud, unmissable flag: a placeholder booking link must never ship silently.
if (BOOKING_URL_IS_PLACEHOLDER) {
  console.warn(
    "\n⚠️  BOOKING URL IS A PLACEHOLDER — set NEXT_PUBLIC_BOOKING_URL to the real GoHighLevel calendar link. The post-scan “Book the 15-minute walkthrough” button is this funnel's ONLY conversion step; without it, results lead nowhere.\n",
  );
}

// ONE face: Plus Jakarta Sans — the geometric grotesk the approved mock
// uses (the closest Google Fonts gets to Clay's Roobert). Headings 600,
// body 500, labels 600/700. Self-hosted via next/font.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Site-wide defaults. Every page sets its own title, description and
// canonical URL through pageMetadata() in lib/seo.ts; these are the
// fallbacks, plus what all pages share. metadataBase turns every relative
// URL (canonicals, the share image) into the live www address.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BRAND_NAME} — AI Lead Follow-Up for Roofers and Home Services`,
  description:
    "Custom AI that answers, books and follows up every lead for roofers and home service businesses in Canada and the US.",
  applicationName: BRAND_NAME,
  robots: { index: true, follow: true },
  // Google Search Console ownership check (Kevin, 2026-12-07). Remove it and
  // Search Console loses access to the site.
  verification: { google: "DIvoOdeHUrgnnLLSb4U6qZ-0GwrVPPqY3XVg67nw2cs" },
  openGraph: { siteName: BRAND_NAME, type: "website", locale: "en_CA" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBFAF7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={jakarta.variable}
      // data-theme is set by the script below before React hydrates.
      suppressHydrationWarning
    >
      <body className="font-sans font-medium antialiased">
        {/* The business, its founder and the site, for search engines and
            AI assistants (lib/seo.ts). Invisible. */}
        <JsonLd data={siteGraph()} />
        {/* Re-applies a saved dark choice before first paint, so there is
            no white flash. Light is the default; see components/ThemeToggle. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("reclaimedhq:theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}`}
        </Script>
        {/* The aurora is the GROUND of every page — a wash at the top behind
            the nav and hero, a fainter one at the bottom behind the closing
            block and footer — so nav and footer sit on it, transparent. */}
        <AuroraGround>
          {/* The three funnel pages — every page gets the same nav. */}
          <Nav />
          {children}
          {/* A2P compliance block — required on EVERY page, so it lives in
              the root layout rather than per-page. */}
          <Footer />
        </AuroraGround>

        {/* GoHighLevel chat widget — site-wide, INCLUDING the root URL.
            LeadConnector's compliance checker is automated: it fetches the
            root domain and greps for this loader. A widget on a sub-page
            only (e.g. /text-us) fails that check even though a human would
            find it.

            Box 6 of the attestation prohibits forms collecting PHONE NUMBERS
            or SMS OPT-IN CONSENT on any page carrying the widget. The only
            form on this site is the scan form on /scan (business name +
            website) — it collects neither, so the attestation holds
            site-wide. The landing page (/) and /what-we-do have no forms
            at all. Do not add a phone or consent field to any page
            without moving this.

            The attributes are GHL's embed snippet verbatim (src,
            data-resources-url, data-widget-id) — how the bubble behaves
            (greeting, auto-open, position) is configured in GHL, not here. */}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id={GHL_CHAT_WIDGET_ID}
          strategy="lazyOnload"
        />

        {/* Google Analytics 4. The ID lives in NEXT_PUBLIC_GA_ID so it can
            be swapped without a code change, and so local dev and preview
            builds — where it is unset — send nothing at all. Page views
            across client-side navigation are handled for us; the six
            events that matter are in lib/analytics.ts. */}
        {GA_ID && (
          <>
            <GoogleAnalytics gaId={GA_ID} />
            <ChatWidgetEvents />
          </>
        )}
      </body>
    </html>
  );
}
