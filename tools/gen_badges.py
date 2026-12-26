#!/usr/bin/env python3
"""Generate five achievement badge SVGs for ECO QUEST."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "badges"
OUT.mkdir(parents=True, exist_ok=True)
O = "#26352B"

def badge(name, c1, c2, c3, icon_svg, title):
    content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 240" width="220" height="240" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs>
  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>
  <linearGradient id="inner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c3}"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
</defs>
<ellipse cx="110" cy="228" rx="66" ry="9" fill="{O}" opacity="0.15"/>
<path d="M40 120 18 214l48-22 22 34 22-66Z" fill="{c2}" stroke="{O}" stroke-width="6"/>
<path d="M180 120 202 214l-48-22-22 34-22-66Z" fill="{c1}" stroke="{O}" stroke-width="6"/>
<path d="M110 12 196 58v84c0 50-38 80-86 96-48-16-86-46-86-96V58L110 12Z" fill="url(#ring)" stroke="{O}" stroke-width="7"/>
<path d="M110 30 178 68v72c0 38-28 62-68 78-40-16-68-40-68-78V68L110 30Z" fill="url(#inner)" stroke="#FFFFFF" stroke-width="5" opacity="0.95"/>
<circle cx="110" cy="108" r="54" fill="#FFFFFF" opacity="0.6"/>
{icon_svg}
<rect x="38" y="166" width="144" height="32" rx="16" fill="{c2}" stroke="{O}" stroke-width="5"/>
<text x="110" y="188" text-anchor="middle" font-family="Verdana, 'Trebuchet MS', sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">{title}</text>
</svg>\n'''
    (OUT / name).write_text(content, encoding="utf-8")

# Trash Hero: recycling arrows + bin
badge("badge-trash-hero.svg", "#63B95D", "#2E8544", "#DDF3D8", f'''
<g transform="translate(110 106)">
  <path d="M-40 34h80l-8-48H-32l-8 48Z" fill="#63B95D" stroke="{O}" stroke-width="5"/>
  <path d="M-46 -14h92M-12 -20v-10h24v10M-24 0l-4 24M0 0v24M24 0l4 24" stroke="{O}" stroke-width="4.5"/>
  <path d="M-32 -34c8-14 24-22 40-18M32 -30c8 8 12 18 10 28M-36 18c-4-10-2-20 4-28" stroke="#FFC857" stroke-width="7"/>
</g>
''', "TRASH HERO")

# River Protector: water drop + leaf/wave
badge("badge-river-protector.svg", "#58B7E0", "#2B7DAE", "#DDF3F8", f'''
<g transform="translate(110 106)">
  <path d="M0 -50c22 30 40 48 40 68a40 40 0 0 1-80 0c0-20 18-38 40-68Z" fill="#8ED8EF" stroke="{O}" stroke-width="5.5"/>
  <path d="M-34 26c18 10 38 10 58 0M-24 40c14 8 30 8 44 0" stroke="#FFFFFF" stroke-width="5"/>
  <path d="M18 6c-16 0-26 8-26 22 0 4 1 7 3 10 2-10 8-15 17-19-6 5-9 10-10 18 12 1 19-7 16-31Z" fill="#63B95D" stroke="{O}" stroke-width="4"/>
</g>
''', "RIVER PROTECTOR")

# Green Guardian: tree
badge("badge-green-guardian.svg", "#5DB86A", "#1F6C40", "#E7F7DF", f'''
<g transform="translate(110 108)">
  <rect x="-9" y="10" width="18" height="42" rx="6" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
  <circle cx="-22" cy="-2" r="24" fill="#4FAF65" stroke="{O}" stroke-width="5"/>
  <circle cx="22" cy="-2" r="24" fill="#63B95D" stroke="{O}" stroke-width="5"/>
  <circle cx="0" cy="-28" r="28" fill="#7BCB6C" stroke="{O}" stroke-width="5"/>
  <path d="M-14 -30c4-8 12-14 22-16M18 -2c6-2 10-6 12-12" stroke="#D9F5C4" stroke-width="4"/>
</g>
''', "GREEN GUARDIAN")

# Energy Saver: bulb + bolt
badge("badge-energy-saver.svg", "#FFC857", "#D98E22", "#FFF4D6", f'''
<g transform="translate(110 108)">
  <path d="M0 -46c-24 0-42 17-42 38 0 14 8 24 16 32 4 4 6 9 6 14h40c0-5 2-10 6-14 8-8 16-18 16-32 0-21-18-38-42-38Z" fill="#FFE06A" stroke="{O}" stroke-width="5.5"/>
  <path d="M-16 38h32M-12 48h24" stroke="{O}" stroke-width="5"/>
  <path d="M6 -30 18 -28 4 -6h12L-6 26l4-18-14 2 12-18-10 2 10-24Z" fill="#F29B3E" stroke="{O}" stroke-width="3"/>
  <path d="M-28 -28c4-8 12-14 20-16" stroke="#FFFFFF" stroke-width="4.5"/>
</g>
''', "ENERGY SAVER")

# Eco Master: earth + leaves + star
badge("badge-eco-master.svg", "#8E6FD8", "#4B3AA0", "#EFE9FF", f'''
<g transform="translate(110 108)">
  <circle cx="0" cy="0" r="46" fill="#8ED8EF" stroke="{O}" stroke-width="5.5"/>
  <path d="M-42 -8c12 2 22-4 30-14 6 10 16 14 28 10 8-4 18-4 26 2-2 14-8 26-18 34-16 8-34 8-48 0-10-8-16-19-18-32Z" fill="#63B95D" stroke="{O}" stroke-width="4.5"/>
  <path d="M-14 -28c4 6 10 10 18 10M-22 18c10 4 20 4 30 0" stroke="#C7F0A9" stroke-width="4"/>
  <path d="M0 -72c4 10 8 14 18 16-10 2-14 6-18 16-4-10-8-14-18-16 10-2 14-6 18-16Z" fill="#FFC857" stroke="{O}" stroke-width="4"/>
  <path d="M-36 -52c14 0 22 8 22 22-14 0-22-8-22-22ZM36 -52c-14 0-22 8-22 22 14 0 22-8 22-22Z" fill="#7BCB6C" stroke="{O}" stroke-width="4"/>
</g>
''', "ECO MASTER")

print("Generated 5 badges in", OUT)
