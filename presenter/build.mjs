/**
 * Builds presenter/reclaimedhq-demo.html: the site's own demos in ONE file
 * that opens by double-clicking, with no server and no internet.
 *
 *   npm run build:presenter
 *
 * Run it again after changing config/demos.ts, config/workflows.ts, the
 * components in components/what-we-do, or the site's colours. Nothing here
 * is part of the website: Next never reads this folder.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import autoprefixer from "autoprefixer";
import { build } from "esbuild";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import loadConfig from "tailwindcss/loadConfig.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const OUT = path.join(HERE, "reclaimedhq-demo.html");
const root = (p) => path.join(ROOT, p);
const src = (p) => path.join(HERE, "src", p);

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const dataUri = (file) => {
  const type = MIME[path.extname(file)];
  if (!type) throw new Error(`No known type for ${file}`);
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
};

const shared = {
  bundle: true,
  write: false,
  absWorkingDir: ROOT,
  logLevel: "warning",
  alias: { "@": ROOT, "next/link": src("link-stub.tsx") },
};

// 1. The list must match the site: same workflows, each with a demo.
const check = await build({ ...shared, entryPoints: [src("order.ts")], format: "esm" });
const { orderProblems, ORDER } = await import(`data:text/javascript;base64,${Buffer.from(check.outputFiles[0].contents).toString("base64")}`);
const problems = orderProblems();
if (problems.length) {
  console.error("\nThe presenter is out of step with the site:\n" + problems.map((p) => `  - ${p}`).join("\n") + "\n");
  process.exit(1);
}

// 2. The page and the demo components, plus the CSS they import.
const bundle = await build({
  ...shared,
  entryPoints: [src("main.tsx")],
  outdir: HERE,
  format: "iife",
  jsx: "automatic",
  minify: true,
  target: ["chrome111", "safari16.4"],
  define: { "process.env.NODE_ENV": '"production"' },
});
const part = (ext) => bundle.outputFiles.find((f) => f.path.endsWith(ext)).text;

// 3. The site's colours and base styles, from the real globals.css.
const siteCss = await postcss([
  tailwindcss({ ...loadConfig(root("tailwind.config.ts")), content: [src("*.tsx")] }),
  autoprefixer(),
]).process(readFileSync(root("app/globals.css"), "utf8"), { from: root("app/globals.css") });

const fontCss = `@font-face{font-family:"Plus Jakarta Sans";font-weight:500 700;font-style:normal;src:url(${dataUri(src("plus-jakarta-sans-latin.woff2"))}) format("woff2")}
:root{--font-sans:"Plus Jakarta Sans"}`;
const css = [fontCss, siteCss.css, part(".css")]
  .join("\n")
  .replace(/url\(\s*["']?(\/img\/[^"')]+)["']?\s*\)/g, (_, p) => `url(${dataUri(root("public" + p))})`);

// 4. Pictures named in the code ("/img/x.png") become pictures in the file.
const images = [];
const js = part(".js").replace(/(["'`])(\/img\/[^"'`]+)\1/g, (_, _q, p) => {
  if (!images.includes(p)) images.push(p);
  return `__IMG[${images.indexOf(p)}]`;
});

// The policy line lets the page load nothing but what is inside it.
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>ReclaimedHQ</title>
<link rel="icon" href="${dataUri(root("app/icon.png"))}">
<!-- Made by "npm run build:presenter". Change the site's demos, not this file. -->
<style>${css}</style>
</head>
<body class="font-sans font-medium antialiased">
<div id="root"></div>
<script>const __IMG=${JSON.stringify(images.map((p) => dataUri(root("public" + p))))};
${js.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--")}</script>
</body>
</html>
`;

// 5. Anything that would need a server or the internet stops the build.
const bare = html.replace(/data:[a-z0-9/+.-]+;base64,[A-Za-z0-9+/=]+/g, "data:");
const outside = [
  ...bare.matchAll(/url\(\s*["']?(?!data:)[^)]{1,80}\)/g),
  ...bare.matchAll(/(?:src|href)=["'](?!data:)[^"']{1,80}["']/g),
  ...bare.matchAll(/["'`(]\/(?:img|_next)\/[^"'`)]{1,80}/g),
  ...bare.matchAll(/@import[^;]{1,80}/g),
  ...bare.matchAll(/leadconnectorhq[^"'`]{0,60}/g),
].map((m) => m[0]);
if (outside.length) {
  console.error("\nThese would not load offline:\n" + outside.map((o) => `  - ${o}`).join("\n") + "\n");
  process.exit(1);
}

writeFileSync(OUT, html);
console.log(`Built presenter/reclaimedhq-demo.html: ${ORDER.length} workflows, ${Math.round(html.length / 1024)} KB`);
