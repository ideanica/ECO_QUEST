#!/usr/bin/env python3
"""Generate scenic vector backgrounds for ECO QUEST."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "backgrounds"
OUT.mkdir(parents=True, exist_ok=True)

O = "#26352B"

SPIN_CSS = '''<style>
@keyframes rotor-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.rotor{transform-origin:0 0;animation:rotor-spin 7s linear infinite}
@media (prefers-reduced-motion:reduce){.rotor{animation:none}}
</style>'''

def wrap(w, h, body, vb=None):
    vb = vb or f"0 0 {w} {h}"
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" '
            f'preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round">{SPIN_CSS}{body}</svg>\n')

def cloud(x, y, s=1.0, op=1.0):
    return f'''<g transform="translate({x} {y}) scale({s})" opacity="{op}">
  <path d="M0 32c-14 0-24-10-24-22 0-11 8-19 19-21 4-16 18-27 36-27 16 0 30 10 34 24 13-2 23 8 23 21 0 14-10 25-25 25H0Z" fill="#FFFFFF"/>
  <path d="M-4 30c14 3 30 3 46-2" stroke="#DDF3D8" stroke-width="5"/>
</g>'''

def tree(x, y, s=1.0, kind="round"):
    if kind == "pine":
        return f'''<g transform="translate({x} {y}) scale({s})">
  <rect x="-7" y="-20" width="14" height="34" rx="5" fill="#8B5E3C" stroke="{O}" stroke-width="4"/>
  <path d="M0 -132 42 -62H22L52 -12H-52L-22 -62H-42L0 -132Z" fill="#3E9E62" stroke="{O}" stroke-width="5"/>
  <path d="M0 -104 16 -74M-8 -50 8 -26M10 -50 20 -34" stroke="#8FD07A" stroke-width="4"/>
</g>'''
    return f'''<g transform="translate({x} {y}) scale({s})">
  <rect x="-8" y="-46" width="16" height="60" rx="6" fill="#8B5E3C" stroke="{O}" stroke-width="4.5"/>
  <circle cx="-28" cy="-68" r="30" fill="#4FAF65" stroke="{O}" stroke-width="5"/>
  <circle cx="28" cy="-70" r="30" fill="#63B95D" stroke="{O}" stroke-width="5"/>
  <circle cx="0" cy="-98" r="34" fill="#7BCB6C" stroke="{O}" stroke-width="5"/>
  <path d="M-18 -102c5-10 14-16 24-18M24 -66c8-2 14-8 16-16" stroke="#C7F0A9" stroke-width="4.5"/>
</g>'''

def bush(x, y, s=1.0, color="#63B95D"):
    return f'''<g transform="translate({x} {y}) scale({s})">
  <circle cx="-20" cy="-14" r="18" fill="{color}" stroke="{O}" stroke-width="4"/>
  <circle cx="8" cy="-22" r="24" fill="#7BCB6C" stroke="{O}" stroke-width="4"/>
  <circle cx="30" cy="-10" r="15" fill="{color}" stroke="{O}" stroke-width="4"/>
</g>'''

def turbine(x, y, s=1.0, rot=0):
    delay = -round((rot % 360) / 360 * 7, 2)
    return f'''<g transform="translate({x} {y}) scale({s})">
  <path d="M-4 0 0 -150h8L14 0H-4Z" fill="#F4F6F3" stroke="#5D6B75" stroke-width="4"/>
  <g transform="translate(0 -150)">
    <g class="rotor" style="animation-delay:{delay}s">
      <path d="M0 0C-8 -28 -6 -66 -2 -92 4 -66 6 -28 0 0Z" fill="#FFFFFF" stroke="#5D6B75" stroke-width="4"/>
      <path d="M0 0C-8 -28 -6 -66 -2 -92 4 -66 6 -28 0 0Z" fill="#FFFFFF" stroke="#5D6B75" stroke-width="4" transform="rotate(120)"/>
      <path d="M0 0C-8 -28 -6 -66 -2 -92 4 -66 6 -28 0 0Z" fill="#FFFFFF" stroke="#5D6B75" stroke-width="4" transform="rotate(240)"/>
    </g>
  </g>
  <circle cx="0" cy="-150" r="8" fill="#FFC857" stroke="{O}" stroke-width="4"/>
</g>'''

def house(x, y, s=1.0, wall="#FFF7E6", roof="#E2724E", solar=True):
    solar_svg = ""
    if solar:
        solar_svg = f'''<g transform="translate(98 -84) skewX(-28)">
  <rect x="0" y="0" width="46" height="30" rx="3" fill="#3D6FA8" stroke="{O}" stroke-width="3.5"/>
  <path d="M15 0v30M30 0v30M0 10h46M0 20h46" stroke="#8ED8EF" stroke-width="2.6"/>
</g>'''
    return f'''<g transform="translate({x} {y}) scale({s})">
  <rect x="0" y="-78" width="118" height="92" rx="8" fill="{wall}" stroke="{O}" stroke-width="5"/>
  <path d="M-14 -76 58 -140 132 -76Z" fill="{roof}" stroke="{O}" stroke-width="5"/>
  <rect x="20" y="-54" width="30" height="30" rx="5" fill="#8ED8EF" stroke="{O}" stroke-width="4"/>
  <path d="M35 -54v30M20 -39h30" stroke="{O}" stroke-width="3"/>
  <rect x="68" y="-50" width="30" height="64" rx="5" fill="#8B5E3C" stroke="{O}" stroke-width="4"/>
  <circle cx="78" cy="-18" r="3" fill="#FFC857"/>
  {solar_svg}
</g>'''

def flower(x, y, c="#FFC857"):
    return f'''<g transform="translate({x} {y})">
  <path d="M0 0v-18" stroke="#246B45" stroke-width="3"/>
  <circle cx="0" cy="-22" r="6" fill="{c}" stroke="{O}" stroke-width="2.5"/>
  <circle cx="0" cy="-22" r="2" fill="#F29B3E"/>
</g>'''

# 1. Cover landscape (1600x900)
cover = f'''
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD3EF"/><stop offset="0.58" stop-color="#CDEFF7"/><stop offset="1" stop-color="#EAF8E2"/></linearGradient>
  <linearGradient id="hillA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDD8C"/><stop offset="1" stop-color="#63B95D"/></linearGradient>
  <linearGradient id="hillB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FC46A"/><stop offset="1" stop-color="#3E9E62"/></linearGradient>
  <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AD57E"/><stop offset="1" stop-color="#4FAF65"/></linearGradient>
  <linearGradient id="river" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#BDEBFA"/><stop offset="1" stop-color="#6EC4E8"/></linearGradient>
</defs>
<rect width="1600" height="900" fill="url(#sky)"/>
<circle cx="1310" cy="150" r="92" fill="#FFE58A"/><circle cx="1310" cy="150" r="70" fill="#FFD35C"/>
{cloud(250, 120, 1.9)}{cloud(760, 80, 1.35, .92)}{cloud(1130, 220, 1.15, .9)}{cloud(1480, 80, 1.3, .85)}
<!-- far hills -->
<path d="M0 520C220 420 380 460 620 450c260-12 400-100 640-80 180 14 260 70 340 96v180H0V520Z" fill="#BCE6D2"/>
<path d="M0 560c260-70 480-30 700-52 280-28 520-106 900-36v150H0V560Z" fill="#9AD8B5"/>
<!-- turbines -->
{turbine(900, 480, .95, 15)}{turbine(1015, 490, 1.1, 55)}{turbine(1115, 485, .8, 100)}
<!-- eco town -->
{house(880, 560, 1.15, "#FFF7E6", "#E2724E", True)}
{house(1010, 545, .85, "#FDF3D9", "#4F9FC8", True)}
{house(760, 560, .8, "#FFF7E6", "#E8A03B", True)}
{house(1120, 580, 1.0, "#F4EEDC", "#63B95D", True)}
<!-- hills mid -->
<path d="M0 640c300-110 560-60 820-70 240-10 480-70 780 10v320H0V640Z" fill="url(#hillA)"/>
<path d="M0 700c320-70 620-40 900-70 280-30 500 10 700 60v210H0V700Z" fill="url(#hillB)"/>
<!-- river -->
<path d="M1150 650c-150 10-320 10-450 40-120 28-220 80-300 140l-40 70h190c60-100 190-140 340-170 100-20 200-40 280-80Z" fill="url(#river)" stroke="#5BB8DA" stroke-width="4"/>
<path d="M820 720c40-6 84-16 128-22M720 760c30-4 62-10 94-16M660 800c26-4 52-8 78-14" stroke="#FFFFFF" stroke-width="5" opacity="0.65"/>
<!-- foreground meadow -->
<path d="M0 790c240-60 480-46 700-16 220 30 520 34 900-30v156H0V790Z" fill="url(#meadow)"/>
{tree(60, 800, 1.45)}{tree(180, 760, 1.05, "pine")}{tree(1180, 830, 1.35)}{tree(1260, 790, .95, "pine")}{tree(560, 840, 1.2)}{tree(1450, 850, 1.2)}
{bush(300, 860, 1.3)}{bush(1000, 860, 1.1)}{bush(700, 870, .9)}
{flower(240, 845)}{flower(280, 862, "#FF9EB5")}{flower(1020, 850, "#FF9EB5")}{flower(960, 870)}{flower(1300, 870)}{flower(110, 870, "#FF9EB5")}
<!-- path -->
<path d="M690 900c-10-70-60-110-90-160 120 30 260 36 390 10-70 50-100 100-110 150H690Z" fill="#F7E3B6" opacity="0.85"/>
<!-- small butterflies? keep simple leaves -->
<g opacity="0.9">
  <path d="M520 330c14-18 30-14 34 2-16 4-28 2-34-2Z" fill="#63B95D"/>
  <path d="M560 360c-10-16-26-16-32 0 14 6 26 4 32 0Z" fill="#FFC857"/>
</g>
'''

# 2. Soft hills strip
hills = f'''
<defs>
  <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF3D8"/><stop offset="1" stop-color="#FFF7E6"/></linearGradient>
</defs>
<rect width="1600" height="500" fill="url(#hsky)"/>
{cloud(240, 90, 1.2, .85)}{cloud(1180, 70, 1.5, .8)}
<path d="M0 330c240-90 480-90 720-40s520 110 880 30v180H0V330Z" fill="#A8DFA0"/>
<path d="M0 390c300-70 600-50 900-10s440 50 700 0v120H0V390Z" fill="#63B95D"/>
<path d="M0 450c340-50 680-30 980-6 260 20 440 16 620-14v70H0V450Z" fill="#3E9E62"/>
{tree(180, 420, .9)}{tree(1420, 430, 1.0)}{tree(760, 450, .7, "pine")}
'''

# 3. River scene (1000x620) used Level 2
river = f'''
<defs>
  <linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED8EF"/><stop offset="1" stop-color="#E5F7F1"/></linearGradient>
  <linearGradient id="rwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A5E3F5"/><stop offset="0.55" stop-color="#6EC4E8"/><stop offset="1" stop-color="#3F9FD0"/></linearGradient>
</defs>
<rect width="1000" height="620" fill="url(#rsky)"/>
{cloud(170, 70, 1.0, .9)}{cloud(760, 55, 1.2, .85)}
<path d="M0 260c160-90 320-80 480-40s340 60 520 20v110H0V260Z" fill="#A8DFA0"/>
<path d="M0 320c200-60 380-30 560 0s300 26 440 0v90H0V320Z" fill="#63B95D"/>
<!-- river banks -->
<path d="M0 360c160 0 260 50 300 130 30 60 20 100 0 130H0V360Z" fill="#8AD57E" stroke="{O}" stroke-width="5"/>
<path d="M1000 350c-180 20-280 70-330 150-30 50-20 90 0 120h330V350Z" fill="#6FC46A" stroke="{O}" stroke-width="5"/>
<!-- water -->
<path d="M250 380c140 40 360 40 500-10 130-46 200-40 250-20v270H120c20-60 40-110 80-150 20-18 36-50 50-90Z" fill="url(#rwater)"/>
<path d="M300 420c90 30 220 34 330 6M240 500c120 34 300 34 430 0M200 560c150 30 330 30 480-6M430 450c70 14 150 14 220-4" stroke="#E5F8FF" stroke-width="7" opacity="0.7"/>
<!-- reeds/rocks -->
<path d="M70 500c6-50 10-86 2-128M94 510c10-54 6-92 22-128M124 520c0-40 6-70 22-96" stroke="#246B45" stroke-width="7"/>
<ellipse cx="160" cy="548" rx="46" ry="24" fill="#C5CCD2" stroke="{O}" stroke-width="5"/>
<ellipse cx="230" cy="586" rx="30" ry="16" fill="#AAB6BF" stroke="{O}" stroke-width="5"/>
<ellipse cx="880" cy="544" rx="52" ry="26" fill="#C5CCD2" stroke="{O}" stroke-width="5"/>
<ellipse cx="806" cy="588" rx="32" ry="16" fill="#AAB6BF" stroke="{O}" stroke-width="5"/>
<!-- bank trees -->
{tree(90, 360, 1.15)}{tree(196, 356, .8, "pine")}{tree(920, 370, 1.2)}{tree(820, 360, .75, "pine")}{bush(760, 400, .9)}{bush(300, 392, .8)}
'''

# 4. Forest scene (1000x620) Level 3
forest = f'''
<defs>
  <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEFF7"/><stop offset="0.55" stop-color="#EAF8E2"/><stop offset="1" stop-color="#FFF7E6"/></linearGradient>
  <linearGradient id="fground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDD8C"/><stop offset="1" stop-color="#4FA95A"/></linearGradient>
  <radialGradient id="sunray" cx="0.75" cy="0.1" r="0.8"><stop offset="0" stop-color="#FFF3A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFF3A8" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1000" height="620" fill="url(#fsky)"/>
<rect width="1000" height="620" fill="url(#sunray)"/>
<circle cx="790" cy="92" r="62" fill="#FFE58A"/><circle cx="790" cy="92" r="44" fill="#FFD35C"/>
{cloud(180, 72, 1.05, .9)}{cloud(520, 50, .8, .85)}
<!-- distant forest -->
<path d="M0 330c90-80 180-70 260-10 70-90 180-80 250-10 80-100 210-90 290 0 80-90 190-70 260 10v90H0V330Z" fill="#9AD8B5"/>
<path d="M0 380c140-60 260-40 390 0 140-60 280-50 420 10 80-30 130-20 190 0v90H0V380Z" fill="#6FC46A"/>
<!-- clearing ground -->
<path d="M0 460c220-40 460-40 680-6 130 20 220 40 320 70v96H0V460Z" fill="url(#fground)"/>
<path d="M300 620c20-70 70-110 170-126 110-18 220 0 300 50 30 20 44 48 50 76H300Z" fill="#C8A26A" opacity="0.55"/>
<!-- big framing trees -->
{tree(80, 520, 1.75)}{tree(920, 510, 1.8)}{tree(200, 470, 1.1, "pine")}{tree(820, 470, 1.05, "pine")}
<!-- small trees / stumps left/right -->
{tree(290, 520, .7)}{tree(740, 524, .72)}
{bush(420, 560, .85)}{bush(640, 556, .75)}
{flower(360, 580, "#FFC857")}{flower(480, 596, "#FF9EB5")}{flower(660, 584)}{flower(590, 600, "#FF9EB5")}
<!-- birds -->
<path d="M430 150c10-10 20-10 28 0 8-10 18-10 28 0M600 118c8-8 16-8 22 0 6-8 14-8 22 0" stroke="#5D6B75" stroke-width="4"/>
'''

# 5. Town scene for Level 1 & materials
town = f'''
<defs>
  <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED8EF"/><stop offset="1" stop-color="#EAF8E2"/></linearGradient>
  <linearGradient id="tgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AD57E"/><stop offset="1" stop-color="#4FA95A"/></linearGradient>
</defs>
<rect width="1000" height="620" fill="url(#tsky)"/>
{cloud(160, 70, 1.1, .9)}{cloud(690, 54, .9, .85)}
{turbine(860, 360, .95, 20)}{turbine(940, 380, .75, 70)}
<path d="M0 360c180-60 320-40 480-20s320 30 520-20v110H0V360Z" fill="#9AD8B5"/>
<path d="M0 410c200-40 420-30 620-6 160 20 280 20 380-10v100H0V410Z" fill="#6FC46A"/>
{house(160, 480, 1.35, "#FFF7E6", "#E2724E", True)}
{house(420, 460, 1.05, "#FDF3D9", "#4F9FC8", True)}
{house(620, 490, 1.25, "#FFF7E6", "#E8A03B", True)}
<!-- school-ish building -->
<g transform="translate(790 420)">
  <rect x="0" y="-80" width="170" height="120" rx="10" fill="#FFF7E6" stroke="{O}" stroke-width="5"/>
  <path d="M-12 -80 85 -140 182 -80Z" fill="#E2724E" stroke="{O}" stroke-width="5"/>
  <rect x="62" y="-42" width="46" height="82" rx="6" fill="#8B5E3C" stroke="{O}" stroke-width="4"/>
  <rect x="18" y="-58" width="30" height="28" rx="5" fill="#8ED8EF" stroke="{O}" stroke-width="4"/>
  <rect x="122" y="-58" width="30" height="28" rx="5" fill="#8ED8EF" stroke="{O}" stroke-width="4"/>
  <rect x="36" y="-140" width="98" height="16" rx="5" fill="#FFC857" stroke="{O}" stroke-width="4"/>
</g>
<!-- road + path -->
<path d="M0 560c220-20 480-12 720 6 120 10 200 24 280 54H0v-60Z" fill="#AAB6BF"/>
<path d="M60 590h70M190 590h70M320 590h70M450 590h70M580 590h70M710 590h70M840 590h70" stroke="#FFF7E6" stroke-width="7"/>
{tree(80, 520, 1.2)}{tree(320, 530, .9)}{tree(960, 540, 1.1)}{bush(240, 552, .8)}{bush(560, 556, .75)}
<!-- recycling bins in distance -->
<g transform="translate(300 552)"><rect x="0" y="-24" width="34" height="32" rx="5" fill="#3E9E62" stroke="{O}" stroke-width="4"/><rect x="-4" y="-30" width="42" height="10" rx="4" fill="#2F7D46" stroke="{O}" stroke-width="4"/></g>
<g transform="translate(342 558)"><rect x="0" y="-24" width="34" height="32" rx="5" fill="#F2B544" stroke="{O}" stroke-width="4"/><rect x="-4" y="-30" width="42" height="10" rx="4" fill="#B4771B" stroke="{O}" stroke-width="4"/></g>
<g transform="translate(384 552)"><rect x="0" y="-24" width="34" height="32" rx="5" fill="#E0584F" stroke="{O}" stroke-width="4"/><rect x="-4" y="-30" width="42" height="10" rx="4" fill="#A52F2B" stroke="{O}" stroke-width="4"/></g>
'''

# 6. Eco house for Level 4
house_bg = f'''
<defs>
  <linearGradient id="hsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED8EF"/><stop offset="1" stop-color="#FFF3D2"/></linearGradient>
  <linearGradient id="hgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AD57E"/><stop offset="1" stop-color="#4FA95A"/></linearGradient>
</defs>
<rect width="1000" height="620" fill="url(#hsky2)"/>
<circle cx="840" cy="100" r="66" fill="#FFE58A"/><circle cx="840" cy="100" r="46" fill="#FFD35C"/>
{cloud(170, 80, 1.1, .9)}{cloud(530, 56, .8, .85)}
{turbine(150, 380, 1.0, 15)}{turbine(930, 380, .9, 55)}
<path d="M0 400c180-60 360-40 540-10s300 20 460-20v90H0V400Z" fill="#9AD8B5"/>
<path d="M0 470c240-46 480-30 720 0 120 14 200 14 280 0v150H0V470Z" fill="url(#hgrass)"/>
<!-- big eco house -->
<g transform="translate(250 440) scale(1.55)">
  <rect x="0" y="-96" width="200" height="118" rx="10" fill="#FFF7E6" stroke="{O}" stroke-width="5"/>
  <path d="M-16 -94 100 -176 216 -94Z" fill="#E2724E" stroke="{O}" stroke-width="5"/>
  <g transform="translate(106 -146) skewX(-34)">
    <rect x="0" y="0" width="86" height="44" rx="4" fill="#3D6FA8" stroke="{O}" stroke-width="4"/>
    <path d="M28 0v44M57 0v44M0 15h86M0 30h86" stroke="#8ED8EF" stroke-width="3.4"/>
  </g>
  <rect x="26" y="-64" width="46" height="42" rx="6" fill="#8ED8EF" stroke="{O}" stroke-width="4"/>
  <path d="M49 -64v42M26 -43h46" stroke="{O}" stroke-width="3.4"/>
  <rect x="128" y="-66" width="44" height="44" rx="6" fill="#8ED8EF" stroke="{O}" stroke-width="4"/>
  <path d="M150 -66v44M128 -44h44" stroke="{O}" stroke-width="3.4"/>
  <rect x="86" y="-52" width="36" height="74" rx="6" fill="#8B5E3C" stroke="{O}" stroke-width="4"/>
  <circle cx="95" cy="-14" r="3.5" fill="#FFC857"/>
  <!-- leaf planter -->
  <rect x="176" y="-6" width="34" height="26" rx="6" fill="#D99732" stroke="{O}" stroke-width="4"/>
  <path d="M193 -6c0-16 8-26 20-30-2 16-8 24-20 30Z" fill="#63B95D" stroke="{O}" stroke-width="3.5"/>
</g>
<!-- yard -->
{tree(80, 520, 1.2)}{tree(900, 520, 1.25)}{bush(520, 552, .95)}{bush(760, 558, .8)}
{flower(420, 568)}{flower(470, 580, "#FF9EB5")}{flower(640, 578)}{flower(700, 570, "#FF9EB5")}
<!-- path -->
<path d="M430 620c20-50 50-84 110-100 44-12 72-10 110 10 40 22 60 54 70 90H430Z" fill="#F7E3B6" opacity="0.85"/>
'''

# 7. Forest plant board (1000x460) for spot choices
plant_board = f'''
<defs>
  <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEFF7"/><stop offset="1" stop-color="#EAF8E2"/></linearGradient>
</defs>
<rect width="1000" height="460" fill="url(#psky)"/>
{cloud(160, 60, .8, .9)}{cloud(820, 50, .9, .85)}
<path d="M0 230c140-60 280-60 420-10s320 50 500-10v90H0V230Z" fill="#9AD8B5"/>
<path d="M0 290c200-50 400-40 600 0s280 30 400 0v170H0V290Z" fill="#6FC46A"/>
{tree(80, 400, 1.25)}{tree(930, 400, 1.3)}{tree(210, 380, .8, "pine")}{tree(800, 384, .8, "pine")}
<!-- three plots -->
<g opacity="0.95">
  <ellipse cx="280" cy="398" rx="120" ry="38" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
  <ellipse cx="280" cy="390" rx="92" ry="24" fill="#A66D45"/>
  <ellipse cx="500" cy="410" rx="120" ry="38" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
  <ellipse cx="500" cy="402" rx="92" ry="24" fill="#A66D45"/>
  <ellipse cx="720" cy="398" rx="120" ry="38" fill="#8B5E3C" stroke="{O}" stroke-width="5"/>
  <ellipse cx="720" cy="390" rx="92" ry="24" fill="#A66D45"/>
</g>
{bush(560, 370, .7)}{bush(180, 360, .7)}{flower(880, 420)}{flower(360, 430, "#FF9EB5")}
'''

for name, content in {
    "bg-cover.svg": wrap(1600, 900, cover),
    "bg-hills.svg": wrap(1600, 500, hills),
    "bg-river.svg": wrap(1000, 620, river),
    "bg-forest.svg": wrap(1000, 620, forest),
    "bg-town.svg": wrap(1000, 620, town),
    "bg-house.svg": wrap(1000, 620, house_bg),
    "bg-forest-plant.svg": wrap(1000, 460, plant_board),
}.items():
    (OUT / name).write_text(content, encoding="utf-8")
print("Generated backgrounds:", sorted(p.name for p in OUT.glob("*.svg")))
