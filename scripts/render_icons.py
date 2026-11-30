"""Renders a project's PNG icons from its SVGs with a headless Chromium browser (Edge on Windows).

    python scripts/render_icons.py home            # one project
    python scripts/render_icons.py dnd lol         # several

Writes into assets/projects/<slug>/: icon-192.png and icon-512.png (icon.svg, rounded tile,
transparent corners), apple-touch-icon.png 180 (icon-square.svg: iOS applies its own mask),
telegram-avatar.png 640 (telegram-avatar.svg: Telegram crops it to a circle); telegram-group-avatar.png 640
where the project has a group avatar (home).
"""
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from og_images import ROOT, browser  # noqa: E402

JOBS = [("icon.svg", "icon-192.png", 192), ("icon.svg", "icon-512.png", 512),
        ("icon-square.svg", "apple-touch-icon.png", 180), ("telegram-avatar.svg", "telegram-avatar.png", 640)]


def render(exe, svg: Path, out: Path, size: int) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "icon.html"
        page.write_text(f'<!doctype html><html><body style="margin:0;background:transparent">'
                        f'<img src="{svg.as_uri()}" width="{size}" height="{size}" style="display:block"></body></html>',
                        encoding="utf-8")
        subprocess.run([exe, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                        "--default-background-color=00000000", f"--window-size={size},{size}",
                        f"--user-data-dir={tmp}/profile", f"--screenshot={out}", page.as_uri()], check=True, capture_output=True)


def main() -> None:
    exe = browser()
    for slug in sys.argv[1:] or sys.exit(__doc__):
        d = ROOT / "assets" / "projects" / slug
        for src, name, size in JOBS + [("telegram-group-avatar.svg", "telegram-group-avatar.png", 640)]:
            if not (d / src).exists():
                continue
            render(exe, d / src, d / name, size)
            print("wrote", (d / name).relative_to(ROOT).as_posix())


if __name__ == "__main__":
    main()
