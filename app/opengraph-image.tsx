import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The share card — what shows when any page's link is posted (LinkedIn,
 * texts, X, Slack). One card for the whole site, rendered once at build:
 * the light aurora, the wordmark, and the hero's line.
 *
 * The face is Plus Jakarta Sans, fetched from Google Fonts while the card
 * is built; if that fetch fails the card still builds in the default face
 * rather than failing the deploy.
 */
export const alt =
  "ReclaimedHQ — custom AI that answers, books and chases every lead for roofers and home service businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#1A1814";
const MUTED = "#6B6659";
const GOLD = "#8C6F38";

async function jakarta(weight: 600 | 700): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@${weight}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** The headline, a word at a time so it wraps naturally; the three verbs gold. */
const HEADLINE: [string, boolean][] = [
  ["Custom", false],
  ["AI", false],
  ["that", false],
  ["answers,", true],
  ["books", true],
  ["and", true],
  ["chases", true],
  ["every", false],
  ["lead.", false],
];

export default async function Image() {
  const [semibold, bold, aurora, mark] = await Promise.all([
    jakarta(600),
    jakarta(700),
    readFile(join(process.cwd(), "public/img/aurora.jpg")),
    readFile(join(process.cwd(), "public/img/mark.png")),
  ]);
  const fonts = [
    semibold && { name: "Jakarta", data: semibold, weight: 600 as const, style: "normal" as const },
    bold && { name: "Jakarta", data: bold, weight: 700 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "#FBFAF7",
          fontFamily: "Jakarta",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${aurora.toString("base64")}`}
          alt=""
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${mark.toString("base64")}`} alt="" width={61} height={44} />
          <span style={{ fontSize: 38, fontWeight: 700, color: INK, letterSpacing: "-0.02em" }}>ReclaimedHQ</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", maxWidth: 1040 }}>
            {HEADLINE.map(([word, gold], i) => (
              <span
                key={i}
                style={{
                  fontSize: 70,
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: gold ? GOLD : INK,
                  marginRight: 18,
                }}
              >
                {word}
              </span>
            ))}
          </div>
          <div style={{ fontSize: 31, fontWeight: 600, color: MUTED, marginTop: 26, letterSpacing: "-0.01em" }}>
            For roofers and home service businesses in Canada and the US.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
