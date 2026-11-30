"""Writes the SVG icons of every project in the voronin.app family into assets/projects/<slug>/.

Grammar shared with the IV mark: the dark tile (512, radius 112, inner line), one stroke weight
(44 of 512), flat cuts, one part of the glyph in the project's accent and the rest in frost.
Small sizes (16 and 32 px) are drawn on their own 16 px grid, not scaled down.

    python scripts/project_icons.py        # then render the PNGs: see README "Як змінювати"
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FROST = "#e6ecf5"
TILE = '<rect width="512" height="512" rx="112" fill="#0c111b"/><rect x="16" y="16" width="480" height="480" rx="98" fill="none" stroke="#243046" stroke-width="4"/>'
TILE16 = '<rect width="16" height="16" rx="3" fill="#0c111b"/>'
# Optical size: the same width as IV (about 265 of 512), the same stroke.
HEX = "256,128 366.9,192 366.9,320 256,384 145.1,320 145.1,192"
HEX16 = "8,3 12.33,5.5 12.33,10.5 8,13 3.67,10.5 3.67,5.5"

PROJECTS = {
    "dnd": {
        "accent": "#c2323d",
        "glyph": lambda a: f'<polygon points="{HEX}" fill="none" stroke="{FROST}" stroke-width="44" stroke-linejoin="miter"/>'
                           f'<polygon points="256,200 190,312 322,312" fill="{a}"/>',
        "glyph16": lambda a: f'<polygon points="{HEX16}" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<polygon points="8,5.8 5.5,10 10.5,10" fill="{a}"/>',
    },
    "homebrew": {
        "accent": "#d1a654",
        "glyph": lambda a: f'<polygon points="{HEX}" fill="none" stroke="{FROST}" stroke-width="44" stroke-linejoin="miter"/>'
                           f'<rect x="236" y="196" width="40" height="120" fill="{a}"/><rect x="196" y="236" width="120" height="40" fill="{a}"/>',
        "glyph16": lambda a: f'<polygon points="{HEX16}" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<rect x="7.25" y="5.7" width="1.5" height="4.6" fill="{a}"/><rect x="5.7" y="7.25" width="4.6" height="1.5" fill="{a}"/>',
    },
    "lol": {
        "accent": "#a99bff",
        "glyph": lambda a: f'<g transform="translate(0 -14) rotate(-8 256 256)">'
                           f'<polygon points="148,322 148,170 206,240 256,150 306,240 364,170 364,322" fill="{FROST}"/>'
                           f'<rect x="148" y="342" width="216" height="44" fill="{a}"/></g>',
        "glyph16": lambda a: f'<polygon points="3,10.4 3,4.6 5.3,7.2 8,3.4 10.7,7.2 13,4.6 13,10.4" fill="{FROST}"/>'
                             f'<rect x="3" y="11.4" width="10" height="1.8" fill="{a}"/>',
    },
    "media": {
        "accent": "#ff9a62",
        "glyph": lambda a: f'<rect x="150" y="172" width="212" height="168" fill="none" stroke="{FROST}" stroke-width="44"/>'
                           f'<polygon points="172,318 236,236 280,290 304,264 340,318" fill="{a}"/><rect x="290" y="206" width="28" height="28" fill="{a}"/>',
        "glyph16": lambda a: f'<rect x="2.75" y="3.75" width="10.5" height="8.5" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<polygon points="3.5,11.5 6.6,7.6 8.7,10 9.9,8.8 12.5,11.5" fill="{a}"/><rect x="9.6" y="5" width="1.6" height="1.6" fill="{a}"/>',
    },
    "home": {
        "accent": "#7aa7ff",
        "glyph": lambda a: f'<path d="M156 362V236L256 150L356 236V362Z" fill="none" stroke="{FROST}" stroke-width="44" stroke-linejoin="miter"/>'
                           f'<rect x="224" y="262" width="64" height="64" fill="{a}"/>',
        "glyph16": lambda a: f'<path d="M3.25 13V8.3L8 4.2L12.75 8.3V13Z" fill="none" stroke="{FROST}" stroke-width="1.5" stroke-linejoin="miter"/>'
                             f'<rect x="6.8" y="8.6" width="2.4" height="2.4" fill="{a}"/>',
    },
    "stats": {
        "accent": "#6ad7e5",
        "glyph": lambda a: f'<rect x="156" y="258" width="44" height="104" fill="{FROST}"/><rect x="234" y="202" width="44" height="160" fill="{FROST}"/>'
                           f'<rect x="312" y="150" width="44" height="212" fill="{a}"/>',
        "glyph16": lambda a: f'<rect x="3" y="9" width="2.2" height="4" fill="{FROST}"/><rect x="6.9" y="6.5" width="2.2" height="6.5" fill="{FROST}"/>'
                             f'<rect x="10.8" y="4" width="2.2" height="9" fill="{a}"/>',
    },
}


def svg(view, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}">{body}</svg>\n'


for slug, p in PROJECTS.items():
    d = ROOT / "assets" / "projects" / slug
    d.mkdir(parents=True, exist_ok=True)
    a = p["accent"]
    g = p["glyph"](a)
    g16 = p["glyph16"](a)
    (d / "icon.svg").write_text(svg("0 0 512 512", TILE + g), encoding="utf-8", newline="\n")
    (d / "icon-square.svg").write_text(svg("0 0 512 512", '<rect width="512" height="512" fill="#0c111b"/>' + g), encoding="utf-8", newline="\n")
    (d / "favicon-16.svg").write_text(svg("0 0 16 16", TILE16 + g16), encoding="utf-8", newline="\n")
    (d / "favicon-32.svg").write_text(svg("0 0 32 32", f'<rect width="32" height="32" rx="7" fill="#0c111b"/><g transform="scale(2)">{g16}</g>'), encoding="utf-8", newline="\n")
    (d / "telegram-avatar.svg").write_text(svg("0 0 640 640", f'<rect width="640" height="640" fill="#0c111b"/><circle cx="320" cy="320" r="232" fill="none" stroke="#243046" stroke-width="4"/><g transform="translate(64 64)">{g}</g>'), encoding="utf-8", newline="\n")
    print("wrote", d.relative_to(ROOT))

# «Дім» family group in Telegram: the bot's house inverted (accent field, solid house, a lit four-pane
# window), so the group and the bot are told apart in the chat list but read as one family.
home = ROOT / "assets" / "projects" / "home"
(home / "telegram-group-avatar.svg").write_text(svg("0 0 640 640",
    '<rect width="640" height="640" fill="#7aa7ff"/><circle cx="320" cy="320" r="232" fill="none" stroke="#0a1a33" stroke-opacity=".22" stroke-width="4"/>'
    '<g transform="translate(64 64)"><path d="M134 384V226L256 121L378 226V384Z" fill="#0a1a33"/><g fill="#e6ecf5">'
    '<rect x="215" y="257" width="36" height="36"/><rect x="261" y="257" width="36" height="36"/>'
    '<rect x="215" y="303" width="36" height="36"/><rect x="261" y="303" width="36" height="36"/></g></g>'), encoding="utf-8", newline="\n")
print("wrote", (home / "telegram-group-avatar.svg").relative_to(ROOT))
