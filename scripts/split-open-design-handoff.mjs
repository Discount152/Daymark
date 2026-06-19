import fs from "node:fs";
import path from "node:path";

const sourcePath = process.argv[2];
const outDir = process.argv[3];
const version = process.argv[4] ?? "2026-06-17";

if (!sourcePath || !outDir) {
  console.error(
    "Usage: node split-open-design-handoff.mjs <source.html> <outDir> [version]",
  );
  process.exit(1);
}

const src = fs.readFileSync(sourcePath, "utf8");
const styleMatch = src.match(/<style>([\s\S]*?)<\/style>/);
const scriptMatch = src.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
const bodyMatch = src.match(/<body>([\s\S]*?)<script>/);

if (!styleMatch || !scriptMatch || !bodyMatch) {
  throw new Error("Could not extract style, body, or script from source HTML");
}

fs.mkdirSync(outDir, { recursive: true });

const indexHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Daymark Visual Design</title>
  <link rel="stylesheet" href="./styles.css?v=${version}" />
</head>
<body>
${bodyMatch[1].trim()}
  <script src="./script.js?v=${version}"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(outDir, "index.html"), indexHtml);
fs.writeFileSync(path.join(outDir, "styles.css"), `${styleMatch[1].trim()}\n`);
fs.writeFileSync(path.join(outDir, "script.js"), `${scriptMatch[1].trim()}\n`);

const assetsDir = path.join(path.dirname(sourcePath), "assets");
if (fs.existsSync(assetsDir)) {
  const outAssets = path.join(outDir, "assets");
  fs.mkdirSync(outAssets, { recursive: true });
  for (const file of fs.readdirSync(assetsDir)) {
    fs.copyFileSync(path.join(assetsDir, file), path.join(outAssets, file));
  }
  console.log(`Copied assets from ${assetsDir}`);
}

console.log(`Wrote handoff packet to ${outDir}`);
