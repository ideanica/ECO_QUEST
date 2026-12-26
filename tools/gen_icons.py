#!/usr/bin/env python3
"""Generate the flat vector UI icon set for ECO QUEST (48x48 SVGs)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

C = {
    "forest": "#246B45", "leaf": "#63B95D", "mint": "#DDF3D8", "sky": "#8ED8EF",
    "cream": "#FFF7E6", "yellow": "#FFC857", "brown": "#8B5E3C", "dark": "#26352B",
    "white": "#FFFFFF", "red": "#E0584F", "blue": "#3D8FC4", "orange": "#F29B3E",
    "warm": "#F6E3BE",
}

def svg(body: str, extra: str = "") -> str:
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" '
            f'fill="none" stroke-linecap="round" stroke-linejoin="round" {extra}>{body}</svg>\n')

def w(name: str, content: str):
    (OUT / name).write_text(content, encoding="utf-8")

icons = {}

# --- Navigation icons -------------------------------------------------------
icons["home.svg"] = f'''
<path d="M7 22.5 24 8l17 14.5" stroke="{C['forest']}" stroke-width="3.2"/>
<path d="M11 21v17.5a1.5 1.5 0 0 0 1.5 1.5H20v-10h8v10h7.5a1.5 1.5 0 0 0 1.5-1.5V21" fill="{C['mint']}" stroke="{C['forest']}" stroke-width="3.2"/>
<path d="M21.5 40V30.5h5V40" stroke="{C['forest']}" stroke-width="2.4"/>'''

icons["guide.svg"] = f'''
<rect x="7" y="7" width="34" height="34" rx="9" fill="{C['blue']}"/>
<path d="M24 15v18M24 15c-3-2.5-7-2.5-10-1.5v16c3-1 7-1 10 1.5 3-2.5 7-2.5 10-1.5v-16c-3-1-7-1-10 1.5Z" fill="{C['cream']}" stroke="{C['cream']}" stroke-width="2.6"/>'''

icons["learn.svg"] = f'''
<path d="M5 13.5c5.5-3 11.5-3 19 0 7.5-3 13.5-3 19 0v22c-5.5-3-11.5-3-19 0-7.5-3-13.5-3-19 0v-22Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="2.8"/>
<path d="M24 13.5v22" stroke="{C['brown']}" stroke-width="2.8"/>
<path d="M10 20c3-1 6-1 9 0M10 26c3-1 6-1 9 0M29 20c3-1 6-1 9 0M29 26c3-1 6-1 9 0" stroke="{C['brown']}" stroke-width="2.2"/>'''

icons["map.svg"] = f'''
<path d="M6 12 18 7l12 5 12-5v29l-12 5-12-5-12 5V12Z" fill="{C['mint']}" stroke="{C['forest']}" stroke-width="3"/>
<path d="M18 7v29M30 12v29" stroke="{C['forest']}" stroke-width="2.6"/>
<path d="M24 16c-4 0-6.5 3-6.5 6.5 0 5 6.5 11 6.5 11s6.5-6 6.5-11C30.5 19 28 16 24 16Z" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="2.4"/>
<circle cx="24" cy="22.4" r="2.3" fill="{C['cream']}"/>'''

icons["reward.svg"] = f'''
<path d="M15 7h18v12a9 9 0 0 1-18 0V7Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="M15 11H8v4a6 6 0 0 0 7 5.9M33 11h7v4a6 6 0 0 1-7 5.9" stroke="{C['brown']}" stroke-width="3"/>
<path d="M24 28v7M16 41h16l-2-6H18l-2 6Z" fill="{C['orange']}" stroke="{C['brown']}" stroke-width="3"/>'''

icons["leaderboard.svg"] = f'''
<rect x="7" y="25" width="10" height="16" rx="2.5" fill="{C['sky']}" stroke="{C['blue']}" stroke-width="2.8"/>
<rect x="19" y="15" width="10" height="26" rx="2.5" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="2.8"/>
<rect x="31" y="21" width="10" height="20" rx="2.5" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="2.8"/>
<path d="M22 9l2-4 2 4M35 13l1.5-3 1.5 3" stroke="{C['yellow']}" stroke-width="2.6"/>'''

icons["quiz.svg"] = f'''
<rect x="8" y="6" width="32" height="36" rx="6" fill="{C['cream']}" stroke="{C['forest']}" stroke-width="3"/>
<path d="M17 15h14M17 22h9" stroke="{C['forest']}" stroke-width="2.8"/>
<path d="m16 32 3.5 3.5L27 28" stroke="{C['leaf']}" stroke-width="3.6"/>'''

icons["profile.svg"] = f'''
<circle cx="24" cy="16" r="8" fill="{C['sky']}" stroke="{C['forest']}" stroke-width="3"/>
<path d="M8 42c1.5-9 7.5-14 16-14s14.5 5 16 14" fill="{C['mint']}" stroke="{C['forest']}" stroke-width="3"/>'''

# --- Controls / utility -----------------------------------------------------
icons["play.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['white']}"/>
<path d="M19 14.5 34 24 19 33.5v-19Z" fill="{C['forest']}"/>'''

icons["pause.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['cream']}" stroke="{C['forest']}" stroke-width="3"/>
<rect x="16.5" y="14.5" width="5.5" height="19" rx="2" fill="{C['forest']}"/>
<rect x="26" y="14.5" width="5.5" height="19" rx="2" fill="{C['forest']}"/>'''

icons["close.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['cream']}" stroke="{C['red']}" stroke-width="3"/>
<path d="m17 17 14 14M31 17 17 31" stroke="{C['red']}" stroke-width="3.6"/>'''

icons["music-on.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['forest']}"/>
<path d="M19 31V15l14-3v16" stroke="{C['cream']}" stroke-width="3.2"/>
<circle cx="15.5" cy="31" r="4.2" fill="{C['cream']}"/>
<circle cx="29.5" cy="28" r="4.2" fill="{C['cream']}"/>
<path d="M35 13c3 1.5 5 4 5 7M36 20c1.2.8 2 2 2 3.5" stroke="{C['cream']}" stroke-width="2.2"/>'''

icons["music-off.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['brown']}"/>
<path d="M19 31V15l14-3v16" stroke="{C['cream']}" stroke-width="3.2"/>
<circle cx="15.5" cy="31" r="4.2" fill="{C['cream']}"/>
<circle cx="29.5" cy="28" r="4.2" fill="{C['cream']}"/>
<path d="m33 15 9 9m0-9-9 9" stroke="{C['yellow']}" stroke-width="3"/>'''

icons["sound-on.svg"] = f'''
<path d="M7 19h8l10-8v26l-10-8H7V19Z" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="3"/>
<path d="M31 17c4 4 4 10 0 14M36 12c7 7 7 17 0 24" stroke="{C['forest']}" stroke-width="3"/>'''

icons["sound-off.svg"] = f'''
<path d="M7 19h8l10-8v26l-10-8H7V19Z" fill="{C['warm']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="m31 18 10 12m0-12L31 30" stroke="{C['brown']}" stroke-width="3"/>'''

icons["reset.svg"] = f'''
<path d="M39 24a15 15 0 1 1-4.4-10.6" stroke="{C['forest']}" stroke-width="3.4"/>
<path d="M39 9v9h-9" stroke="{C['forest']}" stroke-width="3.4"/>
<path d="M24 15v9l6 4" stroke="{C['leaf']}" stroke-width="3"/>'''

icons["arrow-left.svg"] = f'''
<path d="M20 10 8 24l12 14M9 24h31" stroke="{C['forest']}" stroke-width="4"/>'''

icons["arrow-right.svg"] = f'''
<path d="m28 10 12 14-12 14M39 24H8" stroke="{C['forest']}" stroke-width="4"/>'''

icons["settings.svg"] = f'''
<circle cx="24" cy="24" r="7" fill="{C['mint']}" stroke="{C['forest']}" stroke-width="3.2"/>
<path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M37.5 10.5 34 14M14 34l-3.5 3.5" stroke="{C['forest']}" stroke-width="3.4"/>'''

icons["info.svg"] = f'''
<circle cx="24" cy="24" r="19" fill="{C['sky']}" stroke="{C['blue']}" stroke-width="3"/>
<circle cx="24" cy="15" r="2.6" fill="{C['blue']}"/>
<path d="M22 22h4v12h-4z" fill="{C['blue']}"/>'''

icons["lock.svg"] = f'''
<rect x="9" y="21" width="30" height="21" rx="6" fill="{C['warm']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="M15 21v-5a9 9 0 0 1 18 0v5" stroke="{C['brown']}" stroke-width="3.4"/>
<circle cx="24" cy="30" r="3.2" fill="{C['brown']}"/>
<path d="M24 31v5" stroke="{C['brown']}" stroke-width="3"/>'''

icons["check.svg"] = f'''
<path d="m9 25 10 10L39 13" stroke="{C['forest']}" stroke-width="5"/>'''

icons["check-circle.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['leaf']}"/>
<path d="m14 24.5 7 7L34 17" stroke="{C['white']}" stroke-width="4.4"/>'''

icons["x-circle.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['red']}"/>
<path d="m16 16 16 16M32 16 16 32" stroke="{C['white']}" stroke-width="4.4"/>'''

icons["clock.svg"] = f'''
<circle cx="24" cy="25" r="17" fill="{C['cream']}" stroke="{C['forest']}" stroke-width="3.4"/>
<path d="M24 15v10l7 4" stroke="{C['forest']}" stroke-width="3.4"/>
<path d="M18 6h12" stroke="{C['forest']}" stroke-width="3.4"/>'''

icons["star.svg"] = f'''
<path d="m24 5 5.9 12 13.1 1.9-9.5 9.2 2.2 13.1L24 35l-11.7 6.2 2.2-13.1L5 18.9 18.1 17 24 5Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="2.8"/>'''

icons["star-empty.svg"] = f'''
<path d="m24 5 5.9 12 13.1 1.9-9.5 9.2 2.2 13.1L24 35l-11.7 6.2 2.2-13.1L5 18.9 18.1 17 24 5Z" fill="{C['warm']}" stroke="{C['brown']}" stroke-width="2.8" opacity="0.65"/>'''

icons["target.svg"] = f'''
<circle cx="24" cy="24" r="18" fill="{C['cream']}" stroke="{C['red']}" stroke-width="3"/>
<circle cx="24" cy="24" r="11" fill="{C['white']}" stroke="{C['red']}" stroke-width="3"/>
<circle cx="24" cy="24" r="4.5" fill="{C['red']}"/>'''

icons["leaf.svg"] = f'''
<path d="M39 8C22 8 10 16 10 29c0 4 2 8 5 10 3-13 11-19 20-22-8 5-14 11-17 21 14 1 22-8 21-30Z" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="3"/>'''

icons["water.svg"] = f'''
<path d="M24 5c7 10 13 17 13 25a13 13 0 0 1-26 0C11 22 17 15 24 5Z" fill="{C['sky']}" stroke="{C['blue']}" stroke-width="3"/>
<path d="M17 30c0 3 2.5 5.5 6 6" stroke="{C['white']}" stroke-width="3"/>'''

icons["energy.svg"] = f'''
<path d="M27 5 11 27h11l-2 16 17-24H26l1-14Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="3"/>'''

icons["warning.svg"] = f'''
<path d="M24 7 44 40H4L24 7Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="M24 18v11" stroke="{C['brown']}" stroke-width="4"/>
<circle cx="24" cy="35" r="2.4" fill="{C['brown']}"/>'''

icons["recycle.svg"] = f'''
<path d="M24 7 32 20h-6l-2-4-4 6h-8L24 7Z" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="2.6"/>
<path d="m39 30-8 13-7-12h6l2 4 4-7 3 2Z" fill="{C['forest']}" stroke="{C['forest']}" stroke-width="2.2"/>
<path d="M14 43 6 30l14-1-3 5-4-1 3 7 2-7 4 10h-8Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="2.2"/>'''

icons["tap.svg"] = f'''
<path d="M19 38V22a3 3 0 0 1 6 0v-8a3 3 0 0 1 6 0v9a3 3 0 0 1 5 2.3V31c0 6-4 11-10 11h-2c-4 0-8-2-10-6l-5-8a3 3 0 0 1 5-3l5 5" fill="{C['cream']}" stroke="{C['forest']}" stroke-width="2.8"/>
<path d="M12 9c4 2 7 5 8 9" stroke="{C['sky']}" stroke-width="3"/>'''

icons["drag.svg"] = f'''
<path d="M24 6v36M10 16l14-10 14 10M10 32l14 10 14-10" stroke="{C['forest']}" stroke-width="3.6"/>'''

icons["question.svg"] = f'''
<circle cx="24" cy="24" r="20" fill="{C['sky']}"/>
<path d="M17 18c0-4 3-7 7-7s7 2.5 7 6.5c0 5-7 5.5-7 10" stroke="{C['forest']}" stroke-width="4"/>
<circle cx="24" cy="35" r="2.6" fill="{C['forest']}"/>'''

icons["sparkle.svg"] = f'''
<path d="M22 4c1.5 9 5 12.5 14 14-9 1.5-12.5 5-14 14-1.5-9-5-12.5-14-14 9-1.5 12.5-5 14-14Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="2.4"/>
<path d="M38 28c.8 4.5 2.5 6.2 7 7-4.5.8-6.2 2.5-7 7-.8-4.5-2.5-6.2-7-7 4.5-.8 6.2-2.5 7-7Z" fill="{C['leaf']}" stroke="{C['forest']}" stroke-width="2"/>'''

icons["medal.svg"] = f'''
<path d="m14 5 8 14M34 5l-8 14" stroke="{C['blue']}" stroke-width="4"/>
<circle cx="24" cy="29" r="13" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="m24 21 2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L16 27l5.6-.7L24 21Z" fill="{C['brown']}"/>'''

icons["trophy.svg"] = f'''
<path d="M15 7h18v12a9 9 0 0 1-18 0V7Z" fill="{C['yellow']}" stroke="{C['brown']}" stroke-width="3"/>
<path d="M15 11H8v4a6 6 0 0 0 7 5.9M33 11h7v4a6 6 0 0 1-7 5.9" stroke="{C['brown']}" stroke-width="3"/>
<path d="M24 28v7M16 41h16l-2-6H18l-2 6Z" fill="{C['orange']}" stroke="{C['brown']}" stroke-width="3"/>'''

icons["trash.svg"] = f'''
<path d="M11 15h26l-2.5 25a3 3 0 0 1-3 2.6H16.5a3 3 0 0 1-3-2.6L11 15Z" fill="{C['mint']}" stroke="{C['forest']}" stroke-width="3"/>
<path d="M8 15h32M18 15V9h12v6M19 22v14M29 22v14" stroke="{C['forest']}" stroke-width="3"/>'''

# Larger bin illustrations (200x220) used on Game Level 1
bins = {
"bin-organik.svg": ("#F2B544", "#B4771B", "#FFF3D2", "leaf"),
"bin-anorganik.svg": ("#3E9E62", "#1F6C40", "#E3F6E7", "recycle"),
"bin-b3.svg": ("#E0584F", "#A52F2B", "#FFE5E1", "warning"),
}
def emblem(kind, fill, stroke, bg):
    if kind == "leaf":
        return f'<path d="M100 66c-18 0-32 12-32 30 0 5 1.5 9 4 12 2-14 10-22 22-26-8 6-13 13-15 24 18 2 27-9 21-40Z" fill="{bg}" stroke="{fill}" stroke-width="4"/>'
    if kind == "recycle":
        return f'<path d="M100 62 116 88h-10l-4-7-7 10H79l21-29Z" fill="{bg}"/><path d="m129 105-14 22-12-20h10l4 7 7-12 5 3Z" fill="{bg}"/><path d="M83 127 68 103l24-2-5 9-8-1 5 12 3-12 7 18H83Z" fill="{bg}"/>'
    return f'<path d="M100 64 128 114H72l28-50Z" fill="{bg}"/><path d="M100 84v17" stroke="{fill}" stroke-width="6"/><circle cx="100" cy="109" r="4" fill="{fill}"/>'

for fname, (fill, dark, bg, kind) in bins.items():
    w(fname, f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="200" height="220">
  <ellipse cx="100" cy="205" rx="72" ry="10" fill="#26352B" opacity="0.14"/>
  <path d="M46 74h108l-11 120a14 14 0 0 1-14 12H71a14 14 0 0 1-14-12L46 74Z" fill="{fill}" stroke="{dark}" stroke-width="5"/>
  <path d="M62 98h76l-8 92a6 6 0 0 1-6 5H76a6 6 0 0 1-6-5l-8-92Z" fill="{bg}" opacity="0.92"/>
  <rect x="34" y="56" width="132" height="24" rx="12" fill="{fill}" stroke="{dark}" stroke-width="5"/>
  <rect x="80" y="40" width="40" height="16" rx="8" fill="{dark}"/>
  {emblem(kind, dark, dark, fill)}
  <path d="M74 122h52M72 150h56M74 178h52" stroke="{fill}" stroke-width="4" opacity="0.35"/>
</svg>\n''')

for name, body in icons.items():
    w(name, svg(body))

print(f"Generated {len(icons)} icons + {len(bins)} bins in {OUT}")
