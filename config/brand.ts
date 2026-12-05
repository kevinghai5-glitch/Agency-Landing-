/**
 * SINGLE SOURCE OF TRUTH for brand identity.
 *
 * Every brand string on the page comes from here — there are ZERO hardcoded
 * brand names in components. To rebrand, change these constants and nothing
 * else.
 */
export const BRAND_NAME = "ReclaimedHQ";
/** First name only — deliberate. The founder block pairs this with a photo
 *  and a LinkedIn link, so the name shown must not contradict the profile it
 *  links to; "Kevin" is true and stays consistent with kevin@ on email. */
export const FOUNDER_NAME = "Kevin";
/** Full name and profile — used in the hidden structured data (lib/seo.ts)
 *  and llms.txt, so a search for the name connects to the business. Kevin
 *  supplied the profile on 2026-12-05. Not shown in the page itself. */
export const FOUNDER_FULL_NAME = "Kevin Ghai";
export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/kevin-ghai-724b1327b/";

/**
 * Legal entity behind the brand. Federal CBCA numbered corporation, Ontario.
 * Carrier A2P review requires the operating name and the legal entity to be
 * connectable on the site itself, so this appears in the footer on every
 * page as well as in the terms and privacy pages.
 */
export const LEGAL_ENTITY = "18081841 Canada Inc.";
export const GOVERNING_LAW = "Ontario, Canada";

/**
 * Publicly displayed business location. Carrier A2P review requires a
 * business address visible on the site — a reviewer loads the page and
 * looks for it.
 *
 * Consumed by: components/Footer.tsx (compliance block, every page).
 */
export const BUSINESS_ADDRESS = "Oakville, Ontario, Canada";

/**
 * ⚠️⚠️ DO NOT "CORRECT" THIS TO THE GOHIGHLEVEL NUMBER. ⚠️⚠️
 *
 * This is the phone number used to VERIFY THE BRAND during A2P
 * registration — NOT the GHL/LeadConnector sending number. Carriers
 * cross-check the number displayed on the site against the number on the
 * brand registration; a mismatch is an automatic rejection. If you are
 * reading this later and it looks "wrong" because it isn't the GHL number,
 * that is intentional. Leave it alone.
 *
 * Consumed by: components/Footer.tsx (compliance block, every page).
 */
export const BUSINESS_PHONE = "+1 905-483-7430";

/**
 * Address shown on /contact. Currently CITY-LEVEL — the street address was
 * pulled down once A2P registration was approved, to keep a residential
 * address off a public, indexed page.
 *
 * ⚠️ Keep an address here. CASL requires commercial electronic messages
 * (your SMS and email) to identify the sender and give a mailing address
 * one click away, and carriers re-vet brands after approval. Removing it
 * entirely is what creates exposure — showing less of it does not.
 *
 * TO RESTORE A FULL ADDRESS: fill line1 (and postalCode) below — a virtual
 * mailbox is the intended replacement. Empty fields are skipped, so it
 * renders correctly either way with no formatting to hand-edit.
 */
export const FULL_ADDRESS = {
  line1: "", // e.g. a virtual mailbox street address
  line2: "", // unit / suite, if any
  city: "Oakville",
  region: "Ontario",
  postalCode: "", // fill alongside line1
  country: "Canada",
};

/** Address as display lines, empty fields skipped. */
export const FULL_ADDRESS_LINES: string[] = [
  FULL_ADDRESS.line1,
  FULL_ADDRESS.line2,
  [FULL_ADDRESS.city, FULL_ADDRESS.region, FULL_ADDRESS.postalCode]
    .filter(Boolean)
    .join(", "),
  FULL_ADDRESS.country,
].filter(Boolean);

/** Digits-only tel: href, so the displayed format stays human-readable. */
export const BUSINESS_PHONE_TEL = `tel:${BUSINESS_PHONE.replace(/[^\d+]/g, "")}`;

/**
 * The real inbox — a plain constant, no env var (same reasoning as the
 * founder photo: it isn't a secret and it isn't environment-specific).
 *
 * ⚠️ The MAILBOX DOMAIN IS NOT THE SITE'S DOMAIN, on purpose: the site is
 * served from reclaimedhq.net, the mail lives at reclaimed-hq.com. Don't
 * "fix" one to match the other. Carrier A2P review looks for a working
 * business email on the site, so this address must stay one that is
 * actually monitored and must match the one on the brand registration.
 *
 * Consumed by:
 *   - components/Footer.tsx        (mailto link + visible address)
 *   - app/privacy/page.tsx         (Contact section)
 *   - app/contact/page.tsx         (via CONTACT_MAILTO)
 */
export const CONTACT_EMAIL = "kevin@reclaimed-hq.com";

/** Pre-fills the subject so a click opens a ready-to-send draft. */
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Question for ReclaimedHQ",
)}`;

/**
 * ⚠️ TODO(BOOKING_URL): set NEXT_PUBLIC_BOOKING_URL to the real GoHighLevel
 * calendar link (Kevin supplies it) so the pre-Zoom nurture sequences fire on
 * booking. This is the funnel's ONLY conversion step after scan results — the
 * "Book the 15-minute walkthrough" button.
 *
 * Placeholder detection: unset, or any value containing "REPLACE", counts as
 * a placeholder → the build warns loudly. When fully unset the post-scan CTA
 * renders an obvious dev box instead of a live button, so a dead booking link
 * can never ship silently.
 *
 * Consumed by: components/BookCall.tsx (post-scan CTA block).
 */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";
export const BOOKING_URL_IS_PLACEHOLDER =
  !BOOKING_URL || BOOKING_URL.includes("REPLACE");

/** Legal + contact pages, linked from the footer on every page (A2P). */
export const PRIVACY_URL = "/privacy";
export const TERMS_URL = "/terms";
export const CONTACT_URL = "/contact";
/** Form-free chat page — see app/text-us/page.tsx. (The widget itself loads
 *  site-wide from app/layout.tsx.) */
export const TEXT_US_URL = "/text-us";

/**
 * THE THREE FUNNEL PAGES — the nav bar (components/Nav.tsx) is exactly
 * these, in this order. Outreach links to whichever one fits where the
 * prospect is:
 *
 *   HOME_URL        the VSL landing page — headline, video, book a demo.
 *   WHAT_WE_DO_URL  what gets built — the infrastructure and the workflows.
 *   SCAN_URL        the free scan + internal-leaks quiz.
 */
/**
 * The live site's one official address: www (the apex is a redirect).
 * Canonical URLs, the sitemap, structured data and llms.txt all build on
 * it, so search engines never split credit between versions.
 */
export const SITE_URL = "https://www.reclaimedhq.net";

/** Where we sell (Kevin, 2026-12-05: "Canada and USA. full stop."). Roofers
 *  first, but every trade in config/trades.ts is accepted. */
export const SERVICE_COUNTRIES = ["Canada", "United States"] as const;

/** Questions owners ask — linked from the footer, not the nav (the nav is
 *  the three funnel pages only). */
export const FAQ_URL = "/faq";

export const HOME_URL = "/";
export const WHAT_WE_DO_URL = "/what-we-do";
export const SCAN_URL = "/scan";

/** One page per workflow (app/what-we-do/[id]) — reached from its demo,
 *  from the roofing page and the sitemap, never from the nav. */
export const workflowUrl = (id: string) => `${WHAT_WE_DO_URL}/${id}`;

/** The roofing page — the first trade page. Footer link, not nav. */
export const ROOFING_URL = "/roofing";

export const NAV_LINKS = [
  { href: HOME_URL, label: "Home" },
  { href: WHAT_WE_DO_URL, label: "What we do" },
  { href: SCAN_URL, label: "Free scan" },
] as const;

/**
 * The VSL on the landing page — an EMBED url (YouTube /embed/…, Vimeo
 * player, Loom /embed/…, or a GHL-hosted video), not a watch-page link.
 * Empty until Kevin records it: the player frame renders as a poster with a
 * "video coming soon" line so the hero never shows a broken iframe.
 * Consumed by: components/landing/Vsl.tsx.
 */
export const VSL_EMBED_URL = "";

/** Shown as the "last updated" date on /terms and /privacy. Bump when the
 *  substance of either page changes. */
export const LEGAL_LAST_UPDATED = "3 December 2026";

/**
 * GoHighLevel chat widget id. A PUBLIC embed identifier (it ships in the
 * page source by design), not a secret — safe to hardcode, no env var.
 * Consumed by: app/layout.tsx.
 */
export const GHL_CHAT_WIDGET_ID = "6a73520857d382a077d2221b";
