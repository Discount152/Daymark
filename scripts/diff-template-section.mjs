import fs from "node:fs";

const od = fs.readFileSync(
  "Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-visual-design.html",
  "utf8",
);
const pktCss = fs.readFileSync(
  "design-handoffs/open-design/02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-17/styles.css",
  "utf8",
);
const pktHtml = fs.readFileSync(
  "design-handoffs/open-design/02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-17/index.html",
  "utf8",
);

const odStyle = od.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/^    /gm, "");
const odHtml = od.match(
  /id="template-showcase"[\s\S]*?<\/section>/,
)[0];

const pktHtmlSec = pktHtml.match(
  /id="template-showcase"[\s\S]*?<\/section>/,
)[0];

function extract(css, start, end) {
  const si = css.indexOf(start);
  const ei = css.indexOf(end, si);
  return css.slice(si, ei).trim();
}

const odTplCss = extract(odStyle, ".template-belt", ".flow-grid");
const pktTplCss = extract(pktCss, ".template-belt", ".flow-grid");

console.log("=== CSS equal?", odTplCss === pktTplCss);
if (odTplCss !== pktTplCss) {
  const odLines = odTplCss.split("\n");
  const pktLines = pktTplCss.split("\n");
  for (let i = 0; i < Math.max(odLines.length, pktLines.length); i++) {
    if (odLines[i] !== pktLines[i]) {
      console.log(`CSS line ${i + 1}:`);
      console.log("  OD :", odLines[i] ?? "(missing)");
      console.log("  PKT:", pktLines[i] ?? "(missing)");
    }
  }
}

const norm = (s) => s.replace(/\s+/g, " ").trim();
console.log("\n=== HTML equal (normalized)?", norm(odHtml) === norm(pktHtmlSec));
