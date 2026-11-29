// Repository checks run by CI (npm run check):
//   - components/voronin.js compiles;
//   - every SVG is one balanced <svg> element;
//   - every file the docs name (`assets/...`, `css/...`, `components/...`) exists;
//   - the colour pairs the brand book promises keep their WCAG contrast in every theme.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Script } from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

new Script(readFileSync(join(root, "components/voronin.js"), "utf8"), { filename: "components/voronin.js" });
JSON.parse(readFileSync(join(root, "assets/icons/site.webmanifest"), "utf8"));

for (const dir of ["assets/logos", "assets/icons"]) {
  for (const f of readdirSync(join(root, dir)).filter((f) => f.endsWith(".svg"))) {
    const s = readFileSync(join(root, dir, f), "utf8").trim();
    if (!s.startsWith("<svg") || !s.endsWith("</svg>") || !s.includes('xmlns="http://www.w3.org/2000/svg"')) {
      errors.push(`${dir}/${f}: not a standalone <svg> document`);
      continue;
    }
    const stack = [];
    for (const m of s.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) {
      if (m[3]) continue;
      if (m[1]) {
        if (stack.pop() !== m[2]) { errors.push(`${dir}/${f}: unbalanced </${m[2]}>`); break; }
      } else stack.push(m[2]);
    }
    if (stack.length) errors.push(`${dir}/${f}: unclosed <${stack.at(-1)}>`);
  }
}

const docs = ["README.md", "docs/brand-book.md", ...readdirSync(join(root, "docs/components")).map((f) => "docs/components/" + f)];
for (const doc of docs) {
  const text = readFileSync(join(root, doc), "utf8");
  for (const m of text.matchAll(/`((?:assets|css|components|tokens|scripts)\/[^`*\s]+)`/g)) {
    if (!existsSync(join(root, m[1]))) errors.push(`${doc}: names ${m[1]}, which does not exist`);
  }
}

const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const byName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t]));
const themes = tokens.color.themes.map((t) => t.id);
function color(name, theme) {
  const t = byName[name];
  const v = typeof t.value === "string" ? t.value : t.value[theme] ?? t.value[themes[0]];
  const alias = /^\{(.+)\}$/.exec(v);
  return alias ? color(alias[1], theme) : v;
}
function lum(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
const SURFACES = ["bg", "surface", "surface-raised"];
const pairs = [
  ...["ink", "ink-muted", "accent", "danger", "ok", "warn"].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 4.5])),
  ["ink-muted", "accent-soft", 4.5],
  ["on-accent", "accent", 4.5],
  ["danger", "danger-soft", 4.5], ["ok", "ok-soft", 4.5], ["warn", "warn-soft", 4.5],
  ["idp-ink", "idp-bg", 4.5],
  ...SURFACES.map((bg) => ["field-line", bg, 3]),
  ...SURFACES.map((bg) => ["focus-ring", bg, 3]),
];
for (const theme of themes) {
  for (const [fg, bg, min] of pairs) {
    const r = ratio(color(fg, theme), color(bg, theme));
    if (r < min) errors.push(`contrast ${fg} on ${bg} in ${theme}: ${r.toFixed(2)} < ${min}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${pairs.length * themes.length} contrast pairs, SVGs, doc links, components compile.`);
