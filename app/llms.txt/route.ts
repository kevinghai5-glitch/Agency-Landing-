import {
  BRAND_NAME,
  CONTACT_EMAIL,
  FAQ_URL,
  FOUNDER_FULL_NAME,
  FOUNDER_LINKEDIN,
  FULL_ADDRESS,
  ROOFING_URL,
  SCAN_URL,
  SITE_URL,
  WHAT_WE_DO_URL,
  workflowUrl,
} from "@/config/brand";
import { ALWAYS, CONDITIONAL, FUTURE, INFRASTRUCTURE, SCOPED, type Workflow } from "@/config/workflows";
import { TRADES, tradeInSentence } from "@/config/trades";
import { FAQ } from "@/config/faq";
import { ORG_DESCRIPTION } from "@/lib/seo";

/**
 * /llms.txt — a plain-text summary of the business for AI assistants
 * (the llmstxt.org format: a title, a one-line summary, then sections of
 * links and facts). Built from the same config as the site, so it can't
 * drift from it. Cheap to have; how much any assistant uses it is unproven
 * (Google says it ignores it), which is why the structured data and the
 * pages themselves carry the weight.
 *
 * Same rules as the site: brand name only (never the numbered company),
 * city-level address, no prices, no results, never "Conversation AI".
 */
export const dynamic = "force-static";

const plain = (s: string) => s.replace(/‑/g, "-");
const list = (ws: Workflow[]) =>
  ws.map((w) => `- [${plain(w.name)}](${SITE_URL}${workflowUrl(w.id)}): ${w.line}`).join("\n");
const JOB = { answer: "Answer", book: "Book", chase: "Chase" } as const;

function body() {
  const standard = (Object.keys(JOB) as (keyof typeof JOB)[])
    .map((job) => `### Standard build: ${JOB[job]}\n${list(ALWAYS.filter((w) => w.job === job))}`)
    .join("\n\n");

  return `# ${BRAND_NAME}

> ${ORG_DESCRIPTION}

- Who it is for: home exterior and emergency service businesses. Roofing first; also ${TRADES.slice(1)
    .map((t) => tradeInSentence(t.label))
    .join(", ")}.
- Where: Canada and the United States. Based in ${FULL_ADDRESS.city}, ${FULL_ADDRESS.region}, ${FULL_ADDRESS.country}.
- Pricing: not published. It depends on how many leads a business gets and what a job is worth, and is worked out on a demo call.
- Founder: ${FOUNDER_FULL_NAME} (${FOUNDER_LINKEDIN})
- Contact: ${CONTACT_EMAIL}

## Pages

- [Home](${SITE_URL}/): what ReclaimedHQ does, in one page, with a video.
- [What we do](${SITE_URL}${WHAT_WE_DO_URL}): everything that gets built, each with a short demo of it running. Each piece also has its own page, linked below.
- [For roofers](${SITE_URL}${ROOFING_URL}): where roofing jobs slip away and what closes each gap.
- [FAQ](${SITE_URL}${FAQ_URL}): straight answers to what owners ask before they book.
- [Free scan](${SITE_URL}${SCAN_URL}): a few questions about what happens after someone contacts a business.

## What gets built

The build is shaped around each business on a call; this is the starting point, not a fixed package.

### Built every time
${INFRASTRUCTURE.map((p) => `- ${p.name}: ${p.line}${p.note ? ` ${p.note}` : ""}`).join("\n")}

${standard}

### On unless there's a reason not to
${list(CONDITIONAL)}

### Scoped on the call
${list(SCOPED)}

The standard workflows send a fixed first message only. The 24/7 Service Agent is what carries the conversation on from there: it answers questions and books people in.

### Future additional services (scoped and priced on the call)

${list(FUTURE)}

## FAQ

${FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
}

export function GET() {
  return new Response(body(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
