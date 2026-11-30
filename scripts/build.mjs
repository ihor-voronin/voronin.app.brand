// Generates css/tokens.css from tokens/tokens.json (dark only: the brand has no light theme) and css/projects/<slug>.css from tokens/projects.json.
//   node scripts/build.mjs          write the file
//   node scripts/build.mjs --check  fail if the committed file is out of date (CI)
// No dependencies: plain Node 20+.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));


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
const flat = ["spacing", "radius", "size", "font", "motion"].flatMap((k) => tokens[k]?.tokens ?? []);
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

// One override file per project of the family: accent colours, shape (radii), the display face and its style.
const outputs = [["css/tokens.css", css]];
const family = JSON.parse(readFileSync(join(root, "tokens/projects.json"), "utf8"));
const ACCENT_TOKENS = ["accent", "accent-text", "on-accent", "accent-soft", "accent-2", "accent-2-soft"];
const SHAPE_TOKENS = ["radius-sm", "radius-md", "radius-lg"];
const STYLE_TOKENS = ["display-weight", "display-tracking"];
const only = (slug, what, names, allowed) => {
  for (const n of names) if (!allowed.includes(n)) throw new Error(`${slug}: ${what} may set only ${allowed.join(", ")}, not ${n}`);
};
const FONT_URL = /^https:\/\/fonts\.googleapis\.com\/css2\?[^"'()\s]+$/;
for (const p of family.projects) {
  const colors = p.colors ?? {}, shape = p.shape ?? {}, style = p.displayStyle ?? {};
  only(p.slug, "colors", Object.keys(colors), ACCENT_TOKENS);
  only(p.slug, "shape", Object.keys(shape), SHAPE_TOKENS);
  only(p.slug, "displayStyle", Object.keys(style), STYLE_TOKENS);
  const decl = [
    ...Object.entries(colors).map(([n, v]) => `  ${cssName(n)}: ${v};`),
    ...Object.entries(shape).map(([n, v]) => `  ${cssName(n)}: ${v};`),
    ...(p.display ? [`  --font-display: ${p.display};`] : []),
    ...Object.entries(style).map(([n, v]) => `  ${cssName(n)}: ${v};`),
  ];
  if (!decl.length) continue;
  const pl = [`/* ${p.host}: ${p.name}, a project of the voronin.app family. Load after tokens.css. Generated from tokens/projects.json. */`, ""];
  pl.push(`:root, [data-project="${p.slug}"] {`, ...decl, "}");
  outputs.push([`css/projects/${p.slug}.css`, pl.join("\n") + "\n"]);
  if (p.fonts) {
    if (!FONT_URL.test(p.fonts)) throw new Error(`${p.slug}: fonts must be a fonts.googleapis.com/css2 URL`);
    outputs.push([`css/projects/${p.slug}-fonts.css`,
      `/* ${p.host}: display face from Google Fonts. Generated from tokens/projects.json. Prefer self-hosting in production (@fontsource). */\n@import url("${p.fonts}");\n`]);
  }
}

for (const [path, text] of outputs) {
  if (/undefined|null;/.test(text)) throw new Error(`${path}: a token has no value`);
}

if (process.argv.includes("--check")) {
  let stale = false;
  for (const [path, text] of outputs) {
    let current = "";
    try { current = readFileSync(join(root, path), "utf8"); } catch {}
    if (current !== text) { console.error(`${path} is out of date: run \`node scripts/build.mjs\` and commit the result.`); stale = true; }
  }
  if (stale) process.exit(1);
  console.log(`${outputs.length} generated CSS files are up to date.`);
} else {
  mkdirSync(join(root, "css/projects"), { recursive: true });
  for (const [path, text] of outputs) { writeFileSync(join(root, path), text); console.log("wrote", path); }
}
