import type { Metadata } from "next";
import {
  BRAND_NAME,
  BUSINESS_PHONE,
  CONTACT_EMAIL,
  FOUNDER_FULL_NAME,
  FOUNDER_LINKEDIN,
  FULL_ADDRESS,
  SERVICE_COUNTRIES,
  SITE_URL,
  WHAT_WE_DO_URL,
  workflowUrl,
} from "@/config/brand";
import { ALWAYS, CONDITIONAL, FUTURE, INFRASTRUCTURE, SCOPED, type Workflow } from "@/config/workflows";
import { TRADES, tradeInSentence } from "@/config/trades";
import { FAQ, type Faq } from "@/config/faq";

/**
 * SEARCH + AI-ANSWER PLUMBING. Everything a crawler reads that a visitor
 * doesn't: page titles, canonical URLs, share cards, and the structured
 * data (JSON-LD) that tells Google, Bing and the AI assistants what
 * ReclaimedHQ is, who it serves, where, what it installs and who runs it.
 *
 * RULES (same as the visible site):
 *  • Brand name only — NEVER the numbered company. It is kept off every
 *    page but /terms and /privacy on purpose (see components/Footer.tsx),
 *    and structured data is public.
 *  • City-level address only (Oakville), same as the footer.
 *  • No prices, no figures, no results, no reviews or ratings. A service
 *    is described by what it does.
 *  • Never "Conversation AI" — the add-on is the 24/7 Service Agent.
 */

/** The one-paragraph description used for the business everywhere a
 *  machine reads one (structured data, llms.txt). Built from the first
 *  FAQ answer, so the site says the same thing in both places. */
export const ORG_DESCRIPTION =
  "ReclaimedHQ builds and installs custom AI infrastructure for roofers and home service businesses in Canada and the United States. It answers every lead a business already gets, books people into its calendar and follows up with the ones who stop replying. It does not sell leads.";

/**
 * Metadata for one page: its title and description, its canonical URL (so
 * www is the only version that counts), and the same pair on the share
 * card. The share image comes from app/opengraph-image.tsx.
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: BRAND_NAME,
      type: "website",
      locale: "en_CA",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA = SERVICE_COUNTRIES.map((name) => ({ "@type": "Country", name }));

/** Workflow names carry non-breaking hyphens for the page layout; machines
 *  get plain ones. */
const plain = (s: string) => s.replace(/‑/g, "-");

/**
 * The business, the founder and the website — on every page (root layout).
 * The founder entry is what ties a search for Kevin's name to ReclaimedHQ
 * and to his LinkedIn.
 */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/img/mark.png`,
        description: ORG_DESCRIPTION,
        email: CONTACT_EMAIL,
        telephone: BUSINESS_PHONE,
        address: {
          "@type": "PostalAddress",
          addressLocality: FULL_ADDRESS.city,
          addressRegion: FULL_ADDRESS.region,
          addressCountry: "CA",
        },
        areaServed: AREA,
        founder: { "@id": FOUNDER_ID },
        knowsAbout: [
          "Speed to lead",
          "Missed-call text-back",
          "Lead response automation",
          "Appointment reminders",
          "Estimate follow-up",
          "Review requests",
          "CRM pipelines for home service businesses",
          ...TRADES.map((t) => `${t.label} businesses`),
        ],
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: FOUNDER_FULL_NAME,
        jobTitle: "Founder",
        worksFor: { "@id": ORG_ID },
        sameAs: [FOUNDER_LINKEDIN],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BRAND_NAME,
        description: ORG_DESCRIPTION,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };
}

/** One piece as an offer in the catalogue — what it is and what it does,
 *  never a price. `category` says which part of the build it belongs to. */
const offer = (name: string, description: string, category: string, url?: string) => ({
  "@type": "Offer",
  category,
  itemOffered: { "@type": "Service", name: plain(name), description, ...(url ? { url: `${SITE_URL}${url}` } : {}) },
});

/**
 * What gets built, for /what-we-do: the service as a whole, who it is for
 * and where, and every piece of it grouped the way the page groups them.
 */
export function servicesLd() {
  const wf = (list: Workflow[], category: string) =>
    list.map((w) => offer(w.name, w.line, category, workflowUrl(w.id)));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/what-we-do#service`,
    name: "Custom AI lead response, booking and follow-up",
    serviceType: "Lead response and follow-up automation",
    description: ORG_DESCRIPTION,
    provider: { "@id": ORG_ID },
    areaServed: AREA,
    audience: {
      "@type": "BusinessAudience",
      audienceType: `Home exterior and emergency service businesses: ${TRADES.map((t) => tradeInSentence(t.label)).join(", ")}`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "What gets built",
      itemListElement: [
        ...INFRASTRUCTURE.map((p) => offer(p.name, p.note ? `${p.line} ${p.note}` : p.line, "Built every time")),
        ...wf(ALWAYS, "Standard build"),
        ...wf(CONDITIONAL, "On unless there's a reason not to"),
        ...wf(SCOPED, "Scoped on the call"),
        ...wf(FUTURE, "Future additional service, scoped and priced on the call"),
      ],
    },
  };
}

/** A page's questions and answers, word for word as the page shows them. */
function faqPage(path: string, faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}

/** The questions and answers on /faq, word for word. */
export function faqLd() {
  return { "@context": "https://schema.org", ...faqPage("/faq", FAQ) };
}

/** "Home › What we do › …" for a page below the top level. */
function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: plain(t.name),
      item: t.path === "/" ? SITE_URL : `${SITE_URL}${t.path}`,
    })),
  };
}

const CATEGORY: Record<Workflow["group"], string> = {
  always: "Standard build",
  conditional: "On unless there's a reason not to",
  scoped: "Scoped on the call",
  future: "Future additional service, scoped and priced on the call",
};

/**
 * One workflow's page (/what-we-do/{id}): the workflow as a service of
 * ReclaimedHQ's, the page's questions, and where the page sits.
 */
export function workflowLd(w: Workflow, description: string, faqs: Faq[]) {
  const path = workflowUrl(w.id);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name: plain(w.name),
        description,
        url: `${SITE_URL}${path}`,
        category: CATEGORY[w.group],
        provider: { "@id": ORG_ID },
        areaServed: AREA,
        isRelatedTo: { "@id": `${SITE_URL}${WHAT_WE_DO_URL}#service` },
      },
      faqPage(path, faqs),
      breadcrumbs([
        { name: "What we do", path: WHAT_WE_DO_URL },
        { name: w.name, path },
      ]),
    ],
  };
}

/** A trade page (/roofing): the service, for that trade, and its questions. */
export function tradeLd({
  path,
  name,
  description,
  audience,
  faqs,
}: {
  path: string;
  name: string;
  description: string;
  audience: string;
  faqs: Faq[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name,
        description,
        url: `${SITE_URL}${path}`,
        serviceType: "Lead response and follow-up automation",
        provider: { "@id": ORG_ID },
        areaServed: AREA,
        audience: { "@type": "BusinessAudience", audienceType: audience },
        isRelatedTo: { "@id": `${SITE_URL}${WHAT_WE_DO_URL}#service` },
      },
      faqPage(path, faqs),
      breadcrumbs([{ name, path }]),
    ],
  };
}
