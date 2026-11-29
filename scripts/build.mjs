// Generates css/tokens.css from tokens/tokens.json.
//   node scripts/build.mjs          write the file
//   node scripts/build.mjs --check  fail if the committed file is out of date (CI)
// No dependencies: plain Node 20+.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const out = join(root, "css/tokens.css");

const themes = tokens.color.themes.map((t) => t.id); // first = primary (dark)
const [primary, ...others] = themes;
const NAME = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
const seen = new Set();

function check(name) {
  if (!NAME.test(name)) throw new Error(`bad token name: ${name}`);
  if (seen.has(name)) throw new Error(`duplicate token name: ${name}`);
  seen.add(name);
}
const cssName = (n) => "--" + n.replace(/\./g, "\\.");
function value(v) {
  const alias = /^\{([^}]+)\}$/.exec(v);
  if (alias) {
    if (!seen.has(alias[1])) throw new Error(`alias of unknown token: ${v}`);
    return `var(${cssName(alias[1])})`;
  }
  return v;
}
const perTheme = (t, theme) => (typeof t.value === "string" ? t.value : t.value[theme] ?? t.value[primary]);

function themed(list, theme, onlyDiff) {
  return list
    .filter((t) => !onlyDiff || perTheme(t, theme) !== perTheme(t, primary) || typeof t.value === "string")
    .map((t) => `  ${cssName(t.name)}: ${value(perTheme(t, theme))};`);
}

const colors = tokens.color.tokens;
colors.forEach((t) => check(t.name));
const shadows = tokens.shadow?.tokens ?? [];
shadows.forEach((t) => check(t.name));
const flat = ["spacing", "radius", "size"].flatMap((k) => tokens[k]?.tokens ?? []);
flat.forEach((t) => check(t.name));

const lines = [];
lines.push("/* voronin.app brand tokens: generated from tokens/tokens.json by scripts/build.mjs. Do not edit by hand. */");
lines.push("");
lines.push(`/* ${primary}: the primary theme, also the default when nothing is set. */`);
lines.push(`:root, [data-theme="${primary}"] {`);
lines.push(...themed(colors, primary), ...themed(shadows, primary));
lines.push(`  color-scheme: ${primary};`);
lines.push("}");
for (const theme of others) {
  const body = [...themed(colors, theme, true), ...themed(shadows, theme, true), `  color-scheme: ${theme};`];
  lines.push("");
  lines.push(`/* ${theme}: follows the system setting unless a page pins data-theme. */`);
  lines.push(`@media (prefers-color-scheme: ${theme}) {`);
  lines.push(`  :root:not([data-theme="${primary}"]) {`);
  lines.push(...body.map((l) => "  " + l));
  lines.push("  }");
  lines.push("}");
  lines.push(`[data-theme="${theme}"] {`);
  lines.push(...body);
  lines.push("}");
}
lines.push("");
lines.push(":root {");
lines.push(...flat.map((t) => `  ${cssName(t.name)}: ${t.value};`));
for (const [key, stack] of Object.entries(tokens.type.families)) lines.push(`  --font-${key}: ${stack};`);
lines.push("}");
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    const family = s.family ?? group.family;
    lines.push("");
    lines.push(`.vo-text-${s.name} {`);
    lines.push(`  font-family: var(--font-${family});`);
    lines.push(`  font-size: ${s.fontSize};`);
    if (s.lineHeight) lines.push(`  line-height: ${s.lineHeight};`);
    if (s.fontWeight) lines.push(`  font-weight: ${s.fontWeight};`);
    if (s.letterSpacing) lines.push(`  letter-spacing: ${s.letterSpacing};`);
    if (s.name === "eyebrow") lines.push("  text-transform: uppercase;");
    lines.push("}");
  }
}
const css = lines.join("\n") + "\n";

if (process.argv.includes("--check")) {
  let current = "";
  try { current = readFileSync(out, "utf8"); } catch {}
  if (current !== css) {
    console.error("css/tokens.css is out of date: run `node scripts/build.mjs` and commit the result.");
    process.exit(1);
  }
  console.log("css/tokens.css is up to date.");
} else {
  writeFileSync(out, css);
  console.log("wrote css/tokens.css");
}
