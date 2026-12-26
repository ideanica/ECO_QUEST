#!/usr/bin/env python3
"""Generate 2D cartoon object illustrations (transparent 160x160 SVGs)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "objects"
OUT.mkdir(parents=True, exist_ok=True)

O = "#26352B"  # outline

def wrap(body: str, vb="0 0 160 160", w=160, h=160) -> str:
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" '
            f'fill="none" stroke-linecap="round" stroke-linejoin="round">{body}</svg>\n')

def shadow(cx=80, cy=148, rx=44, ry=7):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{O}" opacity="0.14"/>'

files = {}

# 1. Apple core (organic)
files["obj-apple.svg"] = wrap(f'''
{shadow()}
<defs>
  <linearGradient id="apRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2635A"/><stop offset="1" stop-color="#D43E3C"/></linearGradient>
  <linearGradient id="apFlesh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D6"/><stop offset="1" stop-color="#F6DFA8"/></linearGradient>
</defs>
<path d="M62 34c-20 4-34 22-34 48 0 26 12 44 24 48 6 2 10-2 8-10-4-12-4-24 2-32 4-5 10-8 20-8s16 3 20 8c6 8 6 20 2 32-2 8 2 12 8 10 12-4 24-22 24-48 0-26-14-44-34-48-8-2-16-2-20 0-4-2-12-2-20 0Z" fill="url(#apRed)" stroke="{O}" stroke-width="5"/>
<path d="M62 46c-12 6-20 22-20 44 0 20 8 34 16 38 5 2 8-2 6-8-3-10-3-22 3-30 5-7 12-10 13-10s8 3 13 10c6 8 6 20 3 30-2 6 1 10 6 8 8-4 16-18 16-38 0-22-8-38-20-44-5-2-11-2-13 0-2-2-8-2-13 0Z" fill="url(#apFlesh)" stroke="{O}" stroke-width="4.5"/>
<path d="M76 60c4 0 7 3 7 7s-3 8-7 8-8-4-8-8 4-7 8-7Z" fill="#8B5E3C" stroke="{O}" stroke-width="3"/>
<path d="M84 56c2-6 7-10 14-12" stroke="{O}" stroke-width="4.5"/>
<path d="M86 50c8-10 20-10 26-8-2 8-10 16-24 14" fill="#63B95D" stroke="{O}" stroke-width="4"/>
''')

# 2. Banana peel (organic)
files["obj-banana.svg"] = wrap(f'''
{shadow()}
<defs><linearGradient id="ban" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE06A"/><stop offset="1" stop-color="#F4BD2E"/></linearGradient></defs>
<path d="M80 28c7 0 12 5 12 12 0 10-3 22-6 34 26 2 46 16 50 34 2 8-6 12-13 7-18-12-36-18-51-20l-8 1c-15 2-33 8-51 20-7 5-15 1-13-7 4-18 24-32 50-34-3-12-6-24-6-34 0-7 5-12 12-12 8 0 16 0 24 0Z" fill="url(#ban)" stroke="{O}" stroke-width="5"/>
<path d="M80 74c-16 0-32 6-45 19M80 74c16 0 32 6 45 19M80 74v35" stroke="#C98F16" stroke-width="4.5"/>
<path d="M76 24c0-6 3-10 8-12 3 4 2 9 0 12" fill="#8B5E3C" stroke="{O}" stroke-width="4"/>
<path d="M126 102c4 1 7 4 8 8" stroke="{O}" stroke-width="4"/>
<ellipse cx="52" cy="56" rx="7" ry="4" transform="rotate(-35 52 56)" fill="#FFF0A8" opacity="0.7"/>
''')

# 3. Dry leaf (organic)
files["obj-leaf.svg"] = wrap(f'''
{shadow(80,150,38,6)}
<defs><linearGradient id="drleaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8A347"/><stop offset="1" stop-color="#C46B2A"/></linearGradient></defs>
<path d="M80 16c34 6 54 34 48 70-4 24-24 44-48 54-24-10-44-30-48-54-6-36 14-64 48-70Z" fill="url(#drleaf)" stroke="{O}" stroke-width="5"/>
<path d="M80 30v104M80 52 56 72M80 52l24 20M80 78 52 98M80 78l28 20M80 104 60 120M80 104l20 16" stroke="#8B4A1B" stroke-width="3.6"/>
<path d="M80 126c2 8 0 14-6 20" stroke="{O}" stroke-width="4.5"/>
''')

# 4. Vegetable scraps (organic)
files["obj-veggie.svg"] = wrap(f'''
{shadow()}
<defs><linearGradient id="car" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFAB4C"/><stop offset="1" stop-color="#F07B2C"/></linearGradient></defs>
<path d="M104 48c4-14 14-24 26-28-2 14-8 24-18 32M104 48c14 0 28 4 38 14-12 8-26 8-38 2M104 48c-8 0-14-2-20-6 8-2 14-2 20 2" fill="#63B95D" stroke="{O}" stroke-width="4.5"/>
<path d="M60 62c10-10 30-8 44 6 12 14 12 32 0 44-12 14-34 20-46 12-10-8-10-44 2-62Z" fill="url(#car)" stroke="{O}" stroke-width="5"/>
<path d="M70 78c8-4 18 0 24 8M62 98c8-2 16 2 20 8M84 64c4 2 8 6 10 10" stroke="#C85F1B" stroke-width="3.6"/>
<path d="M120 96c10-6 22-4 30 4-8 8-20 12-32 8-4-4-3-9 2-12Z" fill="#8FD07A" stroke="{O}" stroke-width="4.5"/>
''')

# 5. Plastic bottle (inorganic)
files["obj-bottle.svg"] = wrap(f'''
{shadow()}
<defs>
  <linearGradient id="pb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BDEBFA"/><stop offset="1" stop-color="#6EC4E8"/></linearGradient>
</defs>
<rect x="67" y="14" width="26" height="16" rx="5" fill="#3D8FC4" stroke="{O}" stroke-width="5"/>
<path d="M70 30h20c2 10 10 18 14 28 3 8 4 18 4 28v38c0 8-6 14-14 14H64c-8 0-14-6-14-14V86c0-10 1-20 4-28 4-10 12-18 16-28Z" fill="url(#pb1)" stroke="{O}" stroke-width="5"/>
<rect x="54" y="76" width="52" height="30" rx="6" fill="#EAF8FD" stroke="{O}" stroke-width="4"/>
<path d="M62 88h36M62 96h24" stroke="#3D8FC4" stroke-width="4"/>
<path d="M64 58c-2 8-4 14-4 22M64 52c0-4 1-8 2-12" stroke="#FFFFFF" stroke-width="4" opacity="0.8"/>
''')

# 6. Can (inorganic)
files["obj-can.svg"] = wrap(f'''
{shadow()}
<defs><linearGradient id="cn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9DEE2"/><stop offset="0.35" stop-color="#FFFFFF"/><stop offset="0.7" stop-color="#C5CCD2"/><stop offset="1" stop-color="#9BA5AD"/></linearGradient></defs>
<rect x="50" y="28" width="60" height="104" rx="10" fill="url(#cn)" stroke="{O}" stroke-width="5"/>
<ellipse cx="80" cy="30" rx="30" ry="9" fill="#E8ECEF" stroke="{O}" stroke-width="5"/>
<ellipse cx="80" cy="30" rx="18" ry="4.5" fill="#AFB8BF" stroke="{O}" stroke-width="3"/>
<rect x="50" y="54" width="60" height="52" fill="#E0584F" stroke="{O}" stroke-width="4"/>
<path d="M82 62c-12 0-20 8-20 18 0 3 1 5 2 7 2-8 7-12 14-15-5 4-8 8-9 15 11 1 17-6 13-25Z" fill="#FFF7E6"/>
<path d="M60 118h40" stroke="{O}" stroke-width="3.5" opacity="0.4"/>
''')

# 7. Cardboard box (inorganic)
files["obj-box.svg"] = wrap(f'''
{shadow()}
<defs><linearGradient id="bx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9A468"/><stop offset="1" stop-color="#B67C43"/></linearGradient></defs>
<path d="M28 56 80 34l52 22-52 22-52-22Z" fill="#E7B87D" stroke="{O}" stroke-width="5"/>
<path d="M28 56v58l52 24V78L28 56Z" fill="url(#bx)" stroke="{O}" stroke-width="5"/>
<path d="M132 56v58l-52 24V78l52-22Z" fill="#C68B50" stroke="{O}" stroke-width="5"/>
<path d="M80 34 64 24l-40 24 8 10 48-20Z" fill="#E0AF73" stroke="{O}" stroke-width="4"/>
<path d="M80 34 96 24l40 24-8 10-48-20Z" fill="#D6A164" stroke="{O}" stroke-width="4"/>
<path d="M104 80v22M104 91h-10" stroke="#FFF3D2" stroke-width="5"/>
<path d="M80 34v10" stroke="{O}" stroke-width="4"/>
''')

# 8. Newspaper (inorganic)
files["obj-newspaper.svg"] = wrap(f'''
{shadow()}
<g transform="rotate(-6 80 80)">
<rect x="28" y="34" width="104" height="92" rx="8" fill="#F4F1E6" stroke="{O}" stroke-width="5"/>
<rect x="38" y="44" width="84" height="16" rx="4" fill="#3D8FC4"/>
<rect x="38" y="68" width="38" height="28" rx="4" fill="#BEE6C6" stroke="{O}" stroke-width="3.5"/>
<path d="M44 88c5-10 12-16 22-18-4 8-9 14-16 18M52 76l14 12" stroke="#246B45" stroke-width="3.6"/>
<path d="M84 70h36M84 79h36M84 88h28M38 106h82M38 114h60" stroke="#8B8F8A" stroke-width="3.6"/>
</g>
''')

# 9. Battery (B3)
files["obj-battery.svg"] = wrap(f'''
{shadow(80,150,34,6)}
<circle cx="80" cy="80" r="66" fill="#FFE5E1" opacity="0.55"/>
<g transform="rotate(18 80 80)">
<rect x="48" y="34" width="64" height="94" rx="10" fill="#3E4750" stroke="{O}" stroke-width="5"/>
<rect x="48" y="34" width="64" height="28" rx="10" fill="#E0A63A" stroke="{O}" stroke-width="5"/>
<rect x="66" y="22" width="28" height="14" rx="4" fill="#D9DEE2" stroke="{O}" stroke-width="5"/>
<path d="M96 36h16" stroke="#FFFFFF" stroke-width="5" opacity="0.55"/>
<rect x="48" y="70" width="64" height="34" fill="#E0584F" stroke="{O}" stroke-width="4"/>
<path d="M85 76 72 94h9l-4 16 14-20h-9l3-14Z" fill="#FFF7E6" stroke="#8B2A25" stroke-width="2"/>
<path d="M58 54v8M54 58h8" stroke="#FFF7E6" stroke-width="3.6"/>
</g>
''')

# 10. Fluorescent / CFL lamp (B3)
files["obj-lamp.svg"] = wrap(f'''
{shadow(80,150,38,6)}
<defs><radialGradient id="glow" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#FFF6B8"/><stop offset="1" stop-color="#FFE06A" stop-opacity="0.2"/></radialGradient></defs>
<circle cx="80" cy="62" r="54" fill="url(#glow)"/>
<path d="M80 34c-18 0-30 12-30 26 0 8 4 14 4 20 0 5-6 8-6 15 0 8 7 12 14 9 3-2 4-5 3-8-2-4-5-6-5-11 0-7 6-11 6-19 0-5-2-8-2-11 0-6 6-10 16-10s16 4 16 10c0 3-2 6-2 11 0 8 6 12 6 19 0 5-3 7-5 11-1 3 0 6 3 8 7 3 14-1 14-9 0-7-6-10-6-15 0-6 4-12 4-20 0-14-12-26-30-26Z" fill="#F7FBFF" stroke="{O}" stroke-width="5"/>
<path d="M80 108v22" stroke="{O}" stroke-width="5"/>
<rect x="64" y="122" width="32" height="20" rx="5" fill="#AAB6BF" stroke="{O}" stroke-width="5"/>
<path d="M70 128h20M70 135h20" stroke="#5D6B75" stroke-width="3.4"/>
<path d="M52 62c0-8 4-15 10-20M108 62c0-8-4-15-10-20" stroke="#FFFFFF" stroke-width="4"/>
''')

# 11. Paint can (B3)
files["obj-paint.svg"] = wrap(f'''
{shadow()}
<path d="M40 56h80l-6 78c-1 7-6 10-13 10H59c-7 0-12-3-13-10l-6-78Z" fill="#DDE3E6" stroke="{O}" stroke-width="5"/>
<ellipse cx="80" cy="56" rx="40" ry="10" fill="#F2F5F6" stroke="{O}" stroke-width="5"/>
<path d="M50 70c8 6 14 18 12 30-2 8 4 12 10 8 6-4 14-4 18 2 4 5 12 5 14-2 2-10 0-20-6-28" fill="#E0584F"/>
<path d="M56 104c10-4 22-4 30 2 8-6 18-4 24 2l-4 26c-1 5-4 8-9 8H59c-5 0-8-3-9-8l-4-26 10-4Z" fill="#E0584F" opacity="0.9"/>
<path d="M80 96v36" stroke="{O}" stroke-width="0"/>
<circle cx="80" cy="116" r="12" fill="#FFF7E6" stroke="{O}" stroke-width="3.6"/>
<path d="M80 107v18M71 116h18" stroke="{O}" stroke-width="4"/>
<path d="M70 44c2-10 8-16 18-18" stroke="{O}" stroke-width="5"/>
<path d="M58 60c6-24 34-34 54-22" stroke="{O}" stroke-width="5"/>
''')

# 12. Medicine bottle (B3)
files["obj-medicine.svg"] = wrap(f'''
{shadow()}
<rect x="58" y="22" width="44" height="18" rx="5" fill="#3D8FC4" stroke="{O}" stroke-width="5"/>
<path d="M62 40h36v12c10 6 16 18 16 30v40c0 8-6 14-14 14H60c-8 0-14-6-14-14V82c0-12 6-24 16-30V40Z" fill="#F2B65B" stroke="{O}" stroke-width="5"/>
<rect x="46" y="82" width="68" height="38" rx="6" fill="#FFF7E6" stroke="{O}" stroke-width="4"/>
<path d="M80 89v24M68 101h24" stroke="#E0584F" stroke-width="7"/>
<path d="M56 60c-2 6-4 12-4 18" stroke="#FFFFFF" stroke-width="4" opacity="0.7"/>
<ellipse cx="122" cy="132" rx="18" ry="10" transform="rotate(-24 122 132)" fill="#63B95D" stroke="{O}" stroke-width="4"/>
<path d="M110 138l24-12" stroke="#FFF7E6" stroke-width="3.4"/>
''')

# Extras for level scenes ---------------------------------------------------
files["obj-fish.svg"] = wrap(f'''
<ellipse cx="46" cy="112" rx="34" ry="7" fill="{O}" opacity="0.12"/>
<path d="M26 70c14-22 52-26 76-8 10-14 24-20 34-18-4 12-6 26 0 40 4 10 2 20-4 28-12 2-24-4-32-14-24 16-60 12-74-10-4-6-4-12 0-18Z" fill="#4FA8D8" stroke="{O}" stroke-width="5" transform="translate(0,6)"/>
<path d="M108 66l24-14c-4 12-4 26 0 38l-24-14" fill="#FFC857" stroke="{O}" stroke-width="4.5" transform="translate(0,6)"/>
<path d="M74 54l18 14-4 30-16 8" fill="#8ED8EF" stroke="{O}" stroke-width="4" transform="translate(0,6)"/>
<circle cx="58" cy="76" r="5" fill="#26352B"/><circle cx="56" cy="74" r="1.8" fill="#FFFFFF"/>
<path d="M42 88c4 2 9 2 12 0" stroke="{O}" stroke-width="3.6"/>
<path d="M72 50c8 12 8 28 0 40M86 52c8 12 8 24 0 36" stroke="#BDEBFA" stroke-width="3.4"/>
''')

files["obj-lily.svg"] = wrap(f'''
<circle cx="80" cy="86" r="58" fill="#4FAF65" stroke="{O}" stroke-width="5"/>
<path d="M80 86 58 38A58 58 0 0 1 102 38L80 86Z" fill="#DDF3D8" stroke="{O}" stroke-width="4"/>
<path d="M80 86 136 64a58 58 0 0 1-16 54L80 86Z" fill="#63B95D" stroke="{O}" stroke-width="4"/>
<circle cx="80" cy="86" r="14" fill="#DDF3D8" opacity="0.6"/>
<path d="M42 82c8-6 16-6 24 0M96 104c8-4 16-2 22 4" stroke="#2F8B4C" stroke-width="4"/>
<g transform="translate(104,42)">
  <ellipse cx="0" cy="-18" rx="10" ry="17" fill="#FFB7C8" stroke="{O}" stroke-width="4"/>
  <ellipse cx="17" cy="-6" rx="10" ry="17" transform="rotate(72 17 -6)" fill="#FFB7C8" stroke="{O}" stroke-width="4"/>
  <ellipse cx="-17" cy="-6" rx="10" ry="17" transform="rotate(-72 -17 -6)" fill="#FFB7C8" stroke="{O}" stroke-width="4"/>
  <ellipse cx="0" cy="14" rx="10" ry="17" fill="#FFD7E1" stroke="{O}" stroke-width="4"/>
  <circle cx="0" cy="0" r="8" fill="#FFC857" stroke="{O}" stroke-width="3.6"/>
</g>
''')

files["obj-bag.svg"] = wrap(f'''
<ellipse cx="80" cy="150" rx="42" ry="6" fill="{O}" opacity="0.14"/>
<path d="M48 46c-6-16 2-28 14-28 10 0 16 8 18 20 2-12 8-20 18-20 12 0 20 12 14 28" stroke="{O}" stroke-width="5"/>
<path d="M34 46c0-6 5-10 11-10h70c6 0 11 4 11 10l8 82c1 10-6 18-16 18H42c-10 0-17-8-16-18l8-82Z" fill="#F2F5F6" stroke="{O}" stroke-width="5"/>
<path d="M50 60c-2 20-4 44-2 70M108 60c2 20 4 44 2 70" stroke="#C2CED6" stroke-width="4"/>
<path d="M64 92c8-6 20-6 28 0" stroke="#C2CED6" stroke-width="4"/>
''')

files["obj-tire.svg"] = wrap(f'''
<ellipse cx="80" cy="146" rx="58" ry="9" fill="{O}" opacity="0.14"/>
<circle cx="80" cy="82" r="60" fill="#3B4248" stroke="{O}" stroke-width="5"/>
<circle cx="80" cy="82" r="34" fill="#F2F5F6" stroke="{O}" stroke-width="5"/>
<circle cx="80" cy="82" r="14" fill="#C5CCD2" stroke="{O}" stroke-width="4"/>
<path d="M43 44c8-10 18-18 30-22M50 116c10 12 22 20 36 22M116 50c8 8 14 18 16 30M112 114c-10 12-22 18-34 20" stroke="#68737B" stroke-width="5"/>
<g fill="#8B959C"><circle cx="80" cy="48" r="3.4"/><circle cx="108" cy="64" r="3.4"/><circle cx="108" cy="100" r="3.4"/><circle cx="80" cy="116" r="3.4"/><circle cx="52" cy="100" r="3.4"/><circle cx="52" cy="64" r="3.4"/></g>
''')

files["obj-drum.svg"] = wrap(f'''
<ellipse cx="80" cy="150" rx="40" ry="7" fill="{O}" opacity="0.14"/>
<ellipse cx="80" cy="42" rx="36" ry="12" fill="#F2C14E" stroke="{O}" stroke-width="5"/>
<path d="M44 42v82c0 8 16 16 36 16s36-8 36-16V42" fill="#E0A63A" stroke="{O}" stroke-width="5"/>
<path d="M44 60c0 8 16 14 36 14s36-6 36-14M44 102c0 8 16 14 36 14s36-6 36-14" stroke="{O}" stroke-width="4" opacity="0.55"/>
<rect x="56" y="72" width="48" height="34" rx="4" fill="#E0584F" stroke="{O}" stroke-width="3.6"/>
<path d="M80 78 68 94h9l-3 9 15-13h-9l4-12Z" fill="#FFF7E6" stroke="#8B2A25" stroke-width="2"/>
<path d="M60 36c-4-6-4-12 0-18M80 33c-4-8-4-15 0-22M100 36c-4-6-4-12 0-18" stroke="#8ED8EF" stroke-width="4" opacity="0.8"/>
''')

files["obj-seedling.svg"] = wrap(f'''
<ellipse cx="80" cy="142" rx="42" ry="10" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
<ellipse cx="80" cy="138" rx="28" ry="6" fill="#A66D45"/>
<path d="M80 136V74" stroke="{O}" stroke-width="5"/>
<path d="M80 96c-22 0-36-12-38-30 20-2 36 8 38 30Z" fill="#63B95D" stroke="{O}" stroke-width="4.5"/>
<path d="M80 82c20 0 34-12 36-30-20-2-34 8-36 30Z" fill="#8FD07A" stroke="{O}" stroke-width="4.5"/>
<path d="M52 78c10 4 20 10 28 18M108 64c-10 4-18 8-28 18" stroke="#246B45" stroke-width="3.4"/>
<path d="M80 134c-8 0-14-2-18-6M80 134c8 0 14-2 18-6" stroke="#6B452A" stroke-width="4"/>
''')

files["obj-tree.svg"] = wrap(f'''
<ellipse cx="80" cy="150" rx="30" ry="7" fill="{O}" opacity="0.16"/>
<path d="M70 146c2-22 0-44-6-62l14 8c2-14 2-28 2-42 0 14 0 28 2 42l14-8c-6 18-8 40-6 62H70Z" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
<circle cx="48" cy="64" r="26" fill="#63B95D" stroke="{O}" stroke-width="5"/>
<circle cx="112" cy="64" r="26" fill="#4FAF65" stroke="{O}" stroke-width="5"/>
<circle cx="80" cy="42" r="30" fill="#7CCB6E" stroke="{O}" stroke-width="5"/>
<circle cx="80" cy="82" r="26" fill="#63B95D" stroke="{O}" stroke-width="5"/>
<path d="M62 40c4-8 12-12 20-14M100 76c6-2 10-6 12-12" stroke="#C7F0A9" stroke-width="4" opacity="0.8"/>
''')

files["obj-watering-can.svg"] = wrap(f'''
<ellipse cx="76" cy="146" rx="42" ry="7" fill="{O}" opacity="0.14"/>
<path d="M30 68h72c6 0 10 4 10 10l-6 58c-1 6-6 10-12 10H52c-6 0-11-4-12-10l-8-58c0-6 4-10 8-10Z" fill="#4FA8D8" stroke="{O}" stroke-width="5"/>
<path d="M112 76c18 2 30 14 38 32l-12 8c-8-16-18-24-32-26" fill="#8ED8EF" stroke="{O}" stroke-width="5"/>
<ellipse cx="138" cy="110" rx="12" ry="7" transform="rotate(28 138 110)" fill="#63B95D" stroke="{O}" stroke-width="4"/>
<path d="M112 76c14 4 26 14 32 28" stroke="{O}" stroke-width="4" opacity="0.35"/>
<path d="M36 92c-14 4-22 14-24 28M42 92c-12 6-20 18-22 34" stroke="#8ED8EF" stroke-width="5" opacity="0.9"/>
<path d="M46 66c-6-14 0-28 12-34 8 10 8 22 0 34" fill="none" stroke="{O}" stroke-width="5"/>
<path d="M84 42c0-14 10-24 24-26-2 14-10 24-24 26Z" fill="#63B95D" stroke="{O}" stroke-width="4.5"/>
<path d="M84 42c-10-10-12-22-8-34 12 6 18 18 16 32" fill="#8FD07A" stroke="{O}" stroke-width="4.5"/>
''')

files["obj-sun.svg"] = wrap(f'''
<circle cx="80" cy="80" r="34" fill="#FFC857" stroke="#B4771B" stroke-width="5"/>
<path d="M80 18v14M80 128v14M18 80h14M128 80h14M36 36l10 10M114 114l10 10M124 36l-10 10M46 114l-10 10" stroke="#F0A82E" stroke-width="7"/>
<path d="M64 78c2-4 6-6 10-4M90 74c4-2 8 0 10 4" stroke="{O}" stroke-width="4"/>
<path d="M66 92c8 8 20 8 28 0" stroke="{O}" stroke-width="4.5"/>
<circle cx="62" cy="88" r="5" fill="#F29B3E" opacity="0.6"/><circle cx="98" cy="88" r="5" fill="#F29B3E" opacity="0.6"/>
''')

files["obj-cloud.svg"] = wrap(f'''
<path d="M40 112c-16 0-26-12-26-26 0-13 9-23 22-25 4-20 22-34 44-34 20 0 37 12 42 30 16-2 28 10 28 25 0 16-12 30-30 30H40Z" fill="#FFFFFF" stroke="{O}" stroke-width="5"/>
<path d="M52 96c16 4 34 4 52-2" stroke="#DDF3D8" stroke-width="5"/>
''')

files["obj-mulch.svg"] = wrap(f'''
<ellipse cx="80" cy="112" rx="62" ry="26" fill="#C98F5A" stroke="{O}" stroke-width="5"/>
<path d="M32 104c14-12 32-16 48-6M60 90c16-10 38-10 54 2M44 122c20 4 42 2 68-6M86 102c12-4 24-4 34 2" stroke="#8B5E3C" stroke-width="4"/>
<path d="M84 88c0-20 12-34 30-38-2 20-12 34-30 38Z" fill="#63B95D" stroke="{O}" stroke-width="4.5"/>
<path d="M84 88c-14-6-22-18-22-32 14 4 22 16 22 32Z" fill="#8FD07A" stroke="{O}" stroke-width="4.5"/>
''')

for name, content in files.items():
    (OUT / name).write_text(content, encoding="utf-8")
print(f"Generated {len(files)} object illustrations in {OUT}")
