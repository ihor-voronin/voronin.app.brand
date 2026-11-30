"""Link-preview images (Open Graph, 1200x630) for voronin.app and every project of the family.

    python scripts/og_images.py            # writes assets/icons/og.png and assets/projects/<slug>/og.png

Each image is a small HTML page drawn with the brand's own CSS (tokens, the project's accent,
shape and display face) and the project's mark, screenshotted by a headless Chromium browser
(Microsoft Edge on Windows, chromium/google-chrome elsewhere). Fonts are the brand's own files
(css/fonts.css, assets/fonts/), so no network is needed. No Python dependencies.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

TAGLINES = {
    "voronin": ("voronin.app", "Сервіси Ігоря Вороніна. Один акаунт для всіх.", "voronin.app"),
    "dnd": (None, "D&D 5e українською: створення персонажа, лист і довідник.", None),
    "homebrew": (None, "Свої класи, закляття й предмети для D&D 5e.", None),
    "lol": (None, "Статистика Arena для своєї компанії.", None),
    "media": (None, "Файли через Telegram-бота, перегляд у вебі.", None),
    "stats": (None, "Панель власника: сервіси, сервер, аналітика й помилки.", None),
    "home": (None, "Чи є світло вдома, графік відключень, заряд EcoFlow і тривоги.", None),
}

PAGE = """<!doctype html><html lang="uk"><head><meta charset="utf-8">
<link rel="stylesheet" href="{root}/css/fonts.css">{fonts}
<link rel="stylesheet" href="{root}/css/tokens.css">
<link rel="stylesheet" href="{root}/css/components.css">{project}
<style>
  html, body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; }}
  .og {{ box-sizing: border-box; width: 1200px; height: 630px; padding: 88px 96px; display: grid; grid-template-columns: 200px 1fr;
        gap: 56px; align-items: center; position: relative;
        background: radial-gradient(1100px 420px at 20% -160px, color-mix(in srgb, var(--accent) 24%, transparent), transparent 72%), var(--bg); }}
  .og img {{ width: 200px; height: 200px; }}
  .og h1 {{ font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--display-tracking);
           font-size: 84px; line-height: 92px; margin: 0 0 20px; color: var(--ink); }}
  .og p {{ margin: 0; font: 400 34px/46px var(--font-sans); color: var(--ink-muted); max-width: 760px; }}
  .og .host {{ position: absolute; left: 96px; bottom: 64px; font: 500 26px/32px var(--font-mono); color: var(--accent-text); }}
  .og .host b {{ color: var(--ink); font-weight: 500; }}
  .og::after {{ content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: var(--accent); }}
</style></head><body>
<div class="og">
  <img src="{mark}" alt="">
  <div><h1>{name}</h1><p>{tagline}</p></div>
  <div class="host">{host}</div>
</div></body></html>"""


def browser():
    for c in [os.environ.get("BROWSER", ""),
              r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
              r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
              "chromium", "chromium-browser", "google-chrome", "msedge"]:
        if c and (Path(c).exists() or shutil.which(c)):
            return shutil.which(c) or c
    sys.exit("No headless Chromium found: set BROWSER to msedge/chrome/chromium.")


def render(exe, html, out):
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "og.html"
        page.write_text(html, encoding="utf-8")
        subprocess.run([exe, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                        "--window-size=1200,630", "--virtual-time-budget=8000", f"--user-data-dir={tmp}/profile",
                        f"--screenshot={out}", page.as_uri()], check=True, capture_output=True)


def main():
    exe = browser()
    root = ROOT.as_uri()
    family = json.loads((ROOT / "tokens/projects.json").read_text(encoding="utf-8"))["projects"]
    jobs = [("voronin", "voronin.app", "assets/icons/iv-app-icon.svg", None, False, ROOT / "assets/icons/og.png")]
    for p in family:
        if p["slug"] == "id":
            continue  # id shares voronin.app's image (assets/icons/og.png)
        jobs.append((p["slug"], p["name"], p["icons"] + "/icon.svg", p["host"], bool(p.get("fonts")), ROOT / p["icons"] / "og.png"))
    for slug, name, mark, host, has_fonts, out in jobs:
        title, tagline, fixed_host = TAGLINES[slug]
        host = fixed_host or host
        sub, _, rest = host.partition(".")
        host_html = f"<b>{sub}</b>.{rest}" if rest else host
        html = PAGE.format(
            root=root, mark=f"{root}/{mark}", name=title or name, tagline=tagline, host=host_html,
            fonts=f'\n<link rel="stylesheet" href="{root}/css/projects/{slug}-fonts.css">' if has_fonts else "",
            project=f'\n<link rel="stylesheet" href="{root}/css/projects/{slug}.css">' if (ROOT / f"css/projects/{slug}.css").exists() else "")
        render(exe, html, out)
        print("wrote", out.relative_to(ROOT).as_posix(), out.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
