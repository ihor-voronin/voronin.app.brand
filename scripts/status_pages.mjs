// Generates the error and «updating» pages of every service: pages/<slug>/<code>.html.
//   node scripts/status_pages.mjs          write them
//   node scripts/status_pages.mjs --check  fail if a committed page is out of date (CI)
//
// Each page is one self-contained HTML file: tokens.css, components.css and the project's CSS
// inlined, the project's mark and favicon inlined, a few lines of JS. Nothing is fetched from the
// service itself, so edge Caddy can serve 502/503/504/deploy while the app is down. Fonts come
// from Google Fonts and fall back to system fonts offline. Texts: tokens/status-pages.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const data = JSON.parse(read("tokens/status-pages.json"));
const family = Object.fromEntries(JSON.parse(read("tokens/projects.json")).projects.map((p) => [p.slug, p]));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const svg = (p) => read(p).trim().replace(/<\?xml[^>]*>/, "").replace(/<title>[^<]*<\/title>/g, "");
const dataUri = (p) => "data:image/svg+xml," + encodeURIComponent(read(p).trim());
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*\n/g, "\n").trim();

const FONTS = "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
const SCRIPT = `
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var path = $("[data-fill=path]"); if (path) path.textContent = location.pathname + location.search;
  var time = $("[data-fill=time]"); if (time) time.textContent = new Date().toLocaleString("uk-UA");
  var req = $("[data-fill=request]"); if (req && req.textContent.indexOf("{") === 0) { req.previousElementSibling.remove(); req.remove(); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-action]"); if (!b) return;
    if (b.dataset.action === "reload") location.reload();
    if (b.dataset.action === "back") { if (history.length > 1) history.back(); else location.href = "/"; }
  });
  var check = $(".vo-status-check"); if (!check) return;
  var started = Date.now(), elapsed = $("[data-fill=elapsed]"), slow = $("[data-slow]");
  check.hidden = false;
  function tick() {
    var s = Math.round((Date.now() - started) / 1000);
    elapsed.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    if (s >= 180 && slow) slow.hidden = false;
  }
  function poll() {
    fetch(location.href, { method: "HEAD", cache: "no-store" })
      .then(function (r) { if (r.ok) location.reload(); else setTimeout(poll, 5000); })
      .catch(function () { setTimeout(poll, 5000); });
  }
  setInterval(tick, 1000); tick(); setTimeout(poll, 5000);
})();`;

function page(slug, code) {
  const proj = data.projects[slug];
  const meta = data.codes[code];
  const voice = proj.voice;
  const labels = data.labels[voice];
  const text = { ...data.defaults[voice][code], ...(proj[code] ?? {}) };
  const fam = family[slug];
  const name = proj.name ?? fam.name;
  const host = proj.host ?? fam.host;
  const sub = host.split(".")[0];
  const icons = slug === "voronin" || slug === "id" ? "assets/icons" : fam.icons;
  const mark = svg(slug === "voronin" || slug === "id" ? "assets/icons/iv-app-icon.svg" : `${fam.icons}/icon.svg`);
  const fill = (s) => esc(s).replace("{host}", esc(host)).replace("{name}", esc(name));
  const http = meta.http ?? Number(code);
  const deploy = code === "deploy";

  let css = strip(read("css/tokens.css")) + "\n" + strip(read("css/components.css"));
  if (existsSync(join(root, `css/projects/${slug}.css`))) css += "\n" + strip(read(`css/projects/${slug}.css`));
  const fonts = fam?.fonts ? `\n<link rel="stylesheet" href="${esc(fam.fonts)}">` : "";

  const href = { home: "/", login: "/login", account: "https://id.voronin.app/account" };
  const actions = (text.actions ?? []).map((a, i) => {
    const cls = `vo-btn ${i === 0 ? "vo-btn-primary" : "vo-btn-secondary"}`;
    return href[a] ? `<a class="${cls}" href="${href[a]}">${esc(labels[a])}</a>`
                   : `<button class="${cls}" type="button" data-action="${a}">${esc(labels[a])}</button>`;
  }).join("\n      ");

  const eyebrow = deploy ? labels.eyebrowDeploy : `${labels.eyebrow} ${code}`;
  const check = meta.retry ? `
    <p class="vo-status-check" role="status" hidden><span class="vo-spinner" aria-hidden="true"></span><span>${esc(labels.checking)}, ${esc(labels.elapsed)} <span data-fill="elapsed">0:00</span></span></p>
    <p class="vo-lead" data-slow hidden>${esc(labels.slow)}</p>` : "";
  const details = deploy ? "" : `
    <dl class="vo-status-details">
      <dt>${esc(labels.path)}</dt><dd data-fill="path">—</dd>
      <dt>${esc(labels.time)}</dt><dd data-fill="time">—</dd>${meta.kind === "app" && code === "500" ? `
      <dt>${esc(labels.request)}</dt><dd data-fill="request">{request_id}</dd>` : ""}
    </dl>`;

  return `<!doctype html>
<!-- ${host} · ${deploy ? "update in progress" : code}: answer with HTTP ${http} ${meta.status}${meta.retry ? ", Retry-After: 30, Cache-Control: no-store" : ""}, X-Robots-Tag: noindex.
     Served by ${meta.kind === "edge" ? "edge Caddy (the app is unreachable)" : "the service itself"}. Generated by voronin.app.brand scripts/status_pages.mjs from tokens/status-pages.json: change the texts there, not here.${meta.kind === "app" ? "\n     The service may replace /login with its own sign-in path" + (code === "500" ? " and {request_id} with the request id (or drop that row)" : "") + "." : ""} -->
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0c111b">
<title>${fill(text.title)} · ${esc(host)}</title>
<link rel="icon" type="image/svg+xml" href="${dataUri(`${icons}/favicon-32.svg`)}">${meta.retry ? `
<noscript><meta http-equiv="refresh" content="15"></noscript>` : ""}
<link rel="stylesheet" href="${FONTS}">${fonts}
<style>
${css}
</style>
</head>
<body class="vo-status-page">
  <header class="vo-header">
    <a class="vo-header-brand" href="/" aria-label="${esc(name)}, ${esc(host)}">
      ${mark}
      <span class="vo-header-name">${esc(sub === "voronin" ? "voronin.app" : sub)}</span>${sub === "voronin" ? "" : `<span class="vo-header-domain">.voronin.app</span>`}
    </a>
  </header>
  <main class="vo-status-main">
    <div class="vo-signal vo-signal-${meta.signal}" aria-hidden="true"></div>
    <p class="vo-eyebrow">${esc(eyebrow)}</p>
    <h1 class="vo-h1">${fill(text.title)}</h1>
    <p class="vo-lead">${fill(text.lead)}</p>${check}${actions ? `
    <div class="vo-actions">
      ${actions}
    </div>` : ""}${details}
  </main>
  <footer class="vo-footer vo-footer-sig">
    <a class="vo-footer-sig-link" href="https://voronin.app"><img src="${dataUri("assets/icons/favicon-16.svg")}" alt="" width="16" height="16"><span>частина voronin.app</span></a>
  </footer>
<script>${SCRIPT}
</script>
</body>
</html>
`;
}

const outputs = [];
for (const slug of Object.keys(data.projects)) {
  if (slug !== "voronin" && !family[slug]) throw new Error(`status-pages.json: unknown project ${slug}`);
  for (const code of Object.keys(data.codes)) outputs.push([`pages/${slug}/${code}.html`, page(slug, code)]);
}
for (const [path, html] of outputs) if (/undefined|\{name\}|\{host\}/.test(html)) throw new Error(`${path}: a text is missing`);

if (process.argv.includes("--check")) {
  const stale = outputs.filter(([p, html]) => !existsSync(join(root, p)) || read(p) !== html);
  if (stale.length) {
    console.error(stale.map(([p]) => `${p} is out of date: run \`npm run build\` and commit the result.`).join("\n"));
    process.exit(1);
  }
  console.log(`${outputs.length} status pages are up to date.`);
} else {
  for (const [p, html] of outputs) { mkdirSync(join(root, dirname(p)), { recursive: true }); writeFileSync(join(root, p), html); }
  console.log(`wrote ${outputs.length} status pages in pages/`);
}
