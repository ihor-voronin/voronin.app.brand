// Repository checks run by CI (npm run check):
//   - components/voronin.js compiles;
//   - every SVG is one balanced <svg> element;
//   - every file the docs name (`assets/...`, `css/...`, `components/...`) exists;
//   - every vo-* class used in the docs, the specimen and the React components is defined in css/components.css;
//   - the colour pairs the brand book promises keep their WCAG contrast in every theme.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Script } from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

new Script(readFileSync(join(root, "components/voronin.js"), "utf8"), { filename: "components/voronin.js" });
new Script(readFileSync(join(root, "components/consent.js"), "utf8"), { filename: "components/consent.js" });
JSON.parse(readFileSync(join(root, "assets/icons/site.webmanifest"), "utf8"));

for (const dir of ["assets/logos", "assets/icons", "assets/providers", ...readdirSync(join(root, "assets/projects")).map((p) => "assets/projects/" + p)]) {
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

const docs = ["README.md", "docs/brand-book.md", "docs/family.md", "assets/providers/README.md",
  ...["components", "guide", "projects"].flatMap((d) => readdirSync(join(root, "docs", d)).map((f) => `docs/${d}/${f}`))];
for (const doc of docs) {
  const text = readFileSync(join(root, doc), "utf8");
  for (const m of text.matchAll(/`((?:assets|css|components|tokens|scripts)\/[^`*\s]+)`/g)) {
    if (m[1].includes("<")) continue; // a pattern such as css/projects/<slug>.css
    if (!existsSync(join(root, m[1]))) errors.push(`${doc}: names ${m[1]}, which does not exist`);
  }
}

// Classes: what the docs, the specimen and voronin.js write must exist in components.css (generated .vo-text-* in tokens.css).
const styles = readFileSync(join(root, "css/components.css"), "utf8") + readFileSync(join(root, "css/tokens.css"), "utf8");
const defined = new Set([...styles.matchAll(/\.(vo-[a-z0-9-]+)/g)].map((m) => m[1]));
const users = [...docs, "docs/specimen.html", "components/voronin.js",
  ...readdirSync(join(root, "docs/examples")).map((f) => `docs/examples/${f}`),
  ...readdirSync(join(root, "pages")).flatMap((s) => readdirSync(join(root, "pages", s)).map((f) => `pages/${s}/${f}`))];
let classes = 0;
for (const file of users) {
  const text = readFileSync(join(root, file), "utf8");
  for (const m of text.matchAll(/class(?:Name)?[=:]\s*"([^"]+)"|cx\(([^)]*)\)/g)) {
    for (const c of (m[1] ?? m[2]).match(/vo-[a-z0-9-]+/g) ?? []) {
      if (c.endsWith("-")) continue; // a prefix built in code, such as "vo-btn-" + variant
      classes++;
      if (!defined.has(c)) errors.push(`${file}: class ${c} is not defined in css/components.css`);
    }
  }
}

// Fonts: every url() in the font stylesheets exists, and nothing the kit ships loads Google Fonts
// (self-hosted only: a visitor's IP must not go to a third party, docs/guide/analytics.md).
const fontCss = ["css/fonts.css", ...readdirSync(join(root, "css/projects")).filter((f) => f.endsWith("-fonts.css")).map((f) => "css/projects/" + f)];
for (const f of fontCss) {
  for (const m of readFileSync(join(root, f), "utf8").matchAll(/url\("([^"]+)"\)/g)) {
    if (!existsSync(join(root, dirname(f), m[1]))) errors.push(`${f}: font ${m[1]} is missing`);
  }
}
const shipped = [...fontCss, "css/components.css", "css/tokens.css", ...users.filter((u) => !u.endsWith(".md"))];
for (const f of shipped) {
  if (/fonts\.(googleapis|gstatic)\.com/.test(readFileSync(join(root, f), "utf8"))) errors.push(`${f}: loads Google Fonts; use the self-hosted css/fonts.css`);
}

const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const byName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t]));
const themes = tokens.color.themes.map((t) => t.id);
function color(name, theme, over = {}) {
  const t = over[name] ? { value: over[name] } : byName[name];
  const v = typeof t.value === "string" ? t.value : t.value[theme] ?? t.value[themes[0]];
  const alias = /^\{(.+)\}$/.exec(v);
  return alias ? color(alias[1], theme, over) : v;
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
  ...["ink", "ink-muted", "danger", "ok", "warn"].flatMap((fg) => SURFACES.map((bg) => [fg, bg, 4.5])),
  ...SURFACES.map((bg) => ["accent-text", bg, 4.5]),
  ["ink-muted", "accent-soft", 4.5],
  ["accent-text", "accent-soft", 4.5],
  ...SURFACES.map((bg) => ["accent-2", bg, 4.5]),
  ["accent-2", "accent-2-soft", 4.5],
  ["ink", "accent-soft", 4.5], ["ink", "accent-2-soft", 4.5],
  ["on-accent", "accent", 4.5],
  ["danger", "danger-soft", 4.5], ["ok", "ok-soft", 4.5], ["warn", "warn-soft", 4.5],
  ["idp-ink", "idp-bg", 4.5],
  ...SURFACES.map((bg) => ["field-line", bg, 3]),
  ...SURFACES.map((bg) => ["focus-ring", bg, 3]),
];
const family = JSON.parse(readFileSync(join(root, "tokens/projects.json"), "utf8")).projects;
let checked = 0;
for (const project of [{ slug: "base", colors: {} }, ...family]) {
  for (const theme of themes) {
    for (const [fg, bg, min] of pairs) {
      const r = ratio(color(fg, theme, project.colors), color(bg, theme, project.colors));
      checked++;
      if (r < min) errors.push(`contrast ${fg} on ${bg} in ${project.slug}/${theme}: ${r.toFixed(2)} < ${min}`);
    }
  }
  if (project.icons && !existsSync(join(root, project.icons))) errors.push(`${project.slug}: icons folder ${project.icons} is missing`);
}
// Every project has its guide (docs/projects/<slug>.md) and a link-preview image; voronin.app too.
for (const f of ["docs/projects/voronin.md", "assets/icons/og.png", "assets/providers/discord.svg"]) if (!existsSync(join(root, f))) errors.push(`${f} is missing`);
for (const p of family) if (!existsSync(join(root, `docs/projects/${p.slug}.md`))) errors.push(`${p.slug}: docs/projects/${p.slug}.md is missing`);
for (const p of family.filter((p) => p.icons !== "assets/icons")) {
  for (const f of ["og.png", "icon.svg", "icon-square.svg", "favicon-16.svg", "favicon-32.svg", "telegram-avatar.svg", "telegram-avatar.png", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]) {
    if (!existsSync(join(root, p.icons, f))) errors.push(`${p.slug}: ${p.icons}/${f} is missing`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${checked} contrast pairs, ${classes} class uses, SVGs, doc links, components compile.`);
