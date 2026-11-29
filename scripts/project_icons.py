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
HEX = "256,106 386,181 386,331 256,406 126,331 126,181"
HEX16 = "8,2.2 13.1,5.1 13.1,10.9 8,13.8 2.9,10.9 2.9,5.1"

PROJECTS = {
    "dnd": {
        "accent": "#c2323d",
        "glyph": lambda a: f'<polygon points="{HEX}" fill="none" stroke="{FROST}" stroke-width="44" stroke-linejoin="miter"/>'
                           f'<polygon points="256,190 179,322 333,322" fill="{a}"/>',
        "glyph16": lambda a: f'<polygon points="{HEX16}" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<polygon points="8,5.4 5.1,10.3 10.9,10.3" fill="{a}"/>',
    },
    "homebrew": {
        "accent": "#d1a654",
        "glyph": lambda a: f'<polygon points="{HEX}" fill="none" stroke="{FROST}" stroke-width="44" stroke-linejoin="miter"/>'
                           f'<rect x="236" y="184" width="40" height="144" fill="{a}"/><rect x="184" y="236" width="144" height="40" fill="{a}"/>',
        "glyph16": lambda a: f'<polygon points="{HEX16}" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<rect x="7.25" y="5.2" width="1.5" height="5.6" fill="{a}"/><rect x="5.2" y="7.25" width="5.6" height="1.5" fill="{a}"/>',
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
        "glyph": lambda a: f'<rect x="130" y="156" width="252" height="200" fill="none" stroke="{FROST}" stroke-width="44"/>'
                           f'<polygon points="152,334 230,236 282,298 310,268 360,334" fill="{a}"/><rect x="298" y="194" width="34" height="34" fill="{a}"/>',
        "glyph16": lambda a: f'<rect x="2.75" y="3.75" width="10.5" height="8.5" fill="none" stroke="{FROST}" stroke-width="1.5"/>'
                             f'<polygon points="3.5,11.5 6.6,7.6 8.7,10 9.9,8.8 12.5,11.5" fill="{a}"/><rect x="9.6" y="5" width="1.6" height="1.6" fill="{a}"/>',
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
