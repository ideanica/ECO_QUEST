#!/usr/bin/env python3
"""Generate Eco Guardian and fox mascot character SVGs (transparent, 4 expressions each)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "characters"
OUT.mkdir(parents=True, exist_ok=True)
O = "#26352B"

GUARDIAN_DEFS = f'''
<defs>
  <linearGradient id="gSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9CFAB"/><stop offset="1" stop-color="#EDB185"/></linearGradient>
  <linearGradient id="gHoodie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BCB6C"/><stop offset="1" stop-color="#4FA95A"/></linearGradient>
  <linearGradient id="gCap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4FB05C"/><stop offset="1" stop-color="#2E8544"/></linearGradient>
  <linearGradient id="gBag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2BE58"/><stop offset="1" stop-color="#D99732"/></linearGradient>
  <linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3E2B"/><stop offset="1" stop-color="#3E2A1C"/></linearGradient>
</defs>
'''

def guardian_face(expr: str) -> str:
    if expr == "happy":
        return f'''
<ellipse cx="152" cy="142" rx="11" ry="14" fill="#26352B"/><circle cx="148" cy="137" r="3.6" fill="#FFFFFF"/>
<ellipse cx="208" cy="142" rx="11" ry="14" fill="#26352B"/><circle cx="204" cy="137" r="3.6" fill="#FFFFFF"/>
<path d="M138 122c8-5 18-5 26 0M196 122c8-5 18-5 26 0" stroke="{O}" stroke-width="5"/>
<path d="M150 170c8 12 52 12 60 0" fill="#8B3A2E" stroke="{O}" stroke-width="5"/>
<path d="M164 182c10 6 22 6 32 0" fill="#F28B82"/>
<ellipse cx="132" cy="164" rx="10" ry="6" fill="#F29B8E" opacity="0.55"/><ellipse cx="228" cy="164" rx="10" ry="6" fill="#F29B8E" opacity="0.55"/>'''
    if expr == "cheer":
        return f'''
<path d="M136 142c8-10 24-10 32 0M192 142c8-10 24-10 32 0" stroke="{O}" stroke-width="6"/>
<path d="M140 168c8 20 72 20 80 0Z" fill="#8B3A2E" stroke="{O}" stroke-width="5"/>
<path d="M156 184c14 8 34 8 48 0" fill="#F28B82"/>
<ellipse cx="130" cy="162" rx="11" ry="6.5" fill="#F29B8E" opacity="0.6"/><ellipse cx="230" cy="162" rx="11" ry="6.5" fill="#F29B8E" opacity="0.6"/>'''
    if expr == "thinking":
        return f'''
<ellipse cx="152" cy="142" rx="11" ry="14" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<ellipse cx="208" cy="142" rx="11" ry="14" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<circle cx="157" cy="138" r="6" fill="#26352B"/><circle cx="212" cy="138" r="6" fill="#26352B"/>
<circle cx="155" cy="136" r="2" fill="#FFFFFF"/><circle cx="210" cy="136" r="2" fill="#FFFFFF"/>
<path d="M138 118c8-4 18-4 26 2M194 114c9-2 18 0 24 6" stroke="{O}" stroke-width="5"/>
<path d="M172 174c6-3 12-3 18 0" stroke="{O}" stroke-width="5"/>
<path d="M166 184c6 2 12 2 18-2" stroke="{O}" stroke-width="4"/>
<ellipse cx="130" cy="162" rx="9" ry="5.5" fill="#F29B8E" opacity="0.45"/>'''
    # surprised
    return f'''
<ellipse cx="152" cy="140" rx="15" ry="18" fill="#FFFFFF" stroke="{O}" stroke-width="4.5"/>
<ellipse cx="208" cy="140" rx="15" ry="18" fill="#FFFFFF" stroke="{O}" stroke-width="4.5"/>
<circle cx="154" cy="142" r="6.5" fill="#26352B"/><circle cx="206" cy="142" r="6.5" fill="#26352B"/>
<circle cx="152" cy="139" r="2.2" fill="#FFFFFF"/><circle cx="204" cy="139" r="2.2" fill="#FFFFFF"/>
<path d="M134 112c8-7 20-7 28-2M192 110c10-5 20-5 28 2" stroke="{O}" stroke-width="5"/>
<ellipse cx="180" cy="178" rx="12" ry="15" fill="#8B3A2E" stroke="{O}" stroke-width="5"/>
<path d="M228 102c7 7 9 15 4 22-6-5-8-13-4-22Z" fill="#8ED8EF" stroke="{O}" stroke-width="3.5"/>'''

def guardian_arms(expr: str) -> str:
    # returns arm layers drawn in front of torso
    if expr in ("cheer", "happy"):
        wave = "M262 254c22-18 46-46 54-78" if expr == "cheer" else "M262 262c26-8 46-22 52-44"
        return f'''
<path d="M104 248c-26 20-40 52-34 84 4 18 28 18 32 0 4-22 12-42 26-54" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="74" cy="332" r="17" fill="#3E342C" stroke="{O}" stroke-width="5"/>
<path d="{wave}" stroke="{O}" stroke-width="36" opacity="0"/>
<path d="M250 244c28-14 44-38 54-62 8-16 32-8 28 10-8 32-28 62-56 82-16 12-36-8-26-30Z" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="328" cy="182" r="19" fill="#3E342C" stroke="{O}" stroke-width="5"/>
<path d="M314 190c8 8 20 8 28 0M320 176c2-4 8-6 12-4" stroke="#5D5147" stroke-width="3.6"/>'''
    if expr == "thinking":
        return f'''
<path d="M104 248c-26 20-40 52-34 84 4 18 28 18 32 0 4-22 12-42 26-54" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="74" cy="332" r="17" fill="#3E342C" stroke="{O}" stroke-width="5"/>
<path d="M252 250c18 18 22 46 8 70-8 14-28 8-24-8 4-16 2-28-10-40" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="252" cy="324" r="18" fill="#F9CFAB" stroke="{O}" stroke-width="5"/>
<path d="M242 316c6-4 14-4 20 0M248 328c4 2 8 2 12 0" stroke="{O}" stroke-width="3.6"/>'''
    # surprised: both hands up near cheeks
    return f'''
<path d="M104 248c-30 10-50 28-58 52-8 18 14 32 26 16 12-16 26-26 46-30" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="64" cy="310" r="18" fill="#F9CFAB" stroke="{O}" stroke-width="5"/>
<path d="M250 248c30 10 50 28 58 52 8 18-14 32-26 16-12-16-26-26-46-30" fill="url(#gHoodie)" stroke="{O}" stroke-width="5"/>
<circle cx="296" cy="310" r="18" fill="#F9CFAB" stroke="{O}" stroke-width="5"/>
<path d="M54 302v12M64 298v16M286 298v16M296 302v12" stroke="{O}" stroke-width="3.6"/>'''

def guardian(expr: str) -> str:
    thinking_bubble = ""
    if expr == "thinking":
        thinking_bubble = f'''
<circle cx="300" cy="108" r="9" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<circle cx="322" cy="82" r="14" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<ellipse cx="316" cy="38" rx="34" ry="24" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<text x="316" y="47" text-anchor="middle" font-family="Verdana, sans-serif" font-size="26" font-weight="700" fill="{O}">?</text>'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 520" width="380" height="520" fill="none" stroke-linecap="round" stroke-linejoin="round">
{GUARDIAN_DEFS}
<ellipse cx="180" cy="494" rx="100" ry="16" fill="{O}" opacity="0.14"/>
<!-- backpack -->
<rect x="82" y="236" width="196" height="166" rx="42" fill="url(#gBag)" stroke="{O}" stroke-width="6"/>
<path d="M104 274h152" stroke="{O}" stroke-width="5" opacity="0.4"/>
<rect x="134" y="322" width="92" height="54" rx="16" fill="#F7D787" stroke="{O}" stroke-width="5"/>
<path d="M154 344h52" stroke="{O}" stroke-width="5" opacity="0.5"/>
<!-- legs -->
<rect x="138" y="392" width="38" height="68" rx="14" fill="#F0B387" stroke="{O}" stroke-width="5"/>
<rect x="186" y="392" width="38" height="68" rx="14" fill="#F0B387" stroke="{O}" stroke-width="5"/>
<path d="M138 430h38M186 430h38" stroke="#FFFFFF" stroke-width="12"/>
<path d="M130 462h54c6 0 10 12 4 18h-64c-8 0-10-14 6-18Z" fill="#3E9E62" stroke="{O}" stroke-width="5"/>
<path d="M176 462h54c16 4 14 18 6 18h-64c-6-6-2-18 4-18Z" fill="#3E9E62" stroke="{O}" stroke-width="5"/>
<path d="M132 474h50M178 474h50" stroke="#DDF3D8" stroke-width="4"/>
<!-- shorts -->
<path d="M126 356h108l6 46c1 8-4 12-12 12h-34l-14-30-14 30h-34c-8 0-13-4-12-12l6-46Z" fill="#2F4A3C" stroke="{O}" stroke-width="5"/>
<path d="M180 372v28" stroke="{O}" stroke-width="4" opacity="0.5"/>
<!-- hoodie body -->
<path d="M122 228c18-12 98-12 116 0 18 12 22 34 20 60l-8 88c-1 10-8 14-18 14H128c-10 0-17-4-18-14l-8-88c-2-26 2-48 20-60Z" fill="url(#gHoodie)" stroke="{O}" stroke-width="6"/>
<path d="M138 320h84v38c0 8-6 12-14 12h-56c-8 0-14-4-14-12v-38Z" fill="#63B95D" stroke="{O}" stroke-width="4.5" opacity="0.9"/>
<path d="M146 240c6 8 6 16 0 24M214 240c-6 8-6 16 0 24" stroke="#FFF7E6" stroke-width="5"/>
<circle cx="180" cy="282" r="24" fill="#FFF7E6" stroke="{O}" stroke-width="4.5"/>
<path d="M188 268c-14 0-23 8-23 20 0 3 1 5 2 7 2-8 7-13 15-16-5 4-8 8-9 15 11 1 17-6 15-26Z" fill="#3E9E62"/>
<!-- neck -->
<rect x="162" y="196" width="36" height="32" rx="12" fill="#EDB185" stroke="{O}" stroke-width="5"/>
<!-- head -->
<circle cx="116" cy="150" r="17" fill="#F2B88F" stroke="{O}" stroke-width="5"/>
<circle cx="244" cy="150" r="17" fill="#F2B88F" stroke="{O}" stroke-width="5"/>
<ellipse cx="180" cy="140" rx="70" ry="76" fill="url(#gSkin)" stroke="{O}" stroke-width="6"/>
<!-- hair -->
<path d="M112 126c-2-44 28-74 68-74s70 30 68 74c-16-14-34-20-48-16-8-14-24-22-40-20-18 2-34 14-48 36Z" fill="url(#gHair)" stroke="{O}" stroke-width="5"/>
<!-- cap -->
<path d="M108 104c8-38 34-58 72-58s64 20 72 58c-20-8-44-12-72-12s-52 4-72 12Z" fill="url(#gCap)" stroke="{O}" stroke-width="6"/>
<path d="M244 104c26 4 46 12 58 25-24 10-52 8-72-3" fill="#3E9E62" stroke="{O}" stroke-width="6"/>
<circle cx="180" cy="66" r="17" fill="#FFF7E6" stroke="{O}" stroke-width="4.5"/>
<path d="M186 57c-9 0-15 5-15 13 0 2 0 4 1 5 2-5 5-9 10-11-3 3-5 6-6 10 8 1 12-4 10-17Z" fill="#3E9E62"/>
<!-- face + front details -->
{guardian_face(expr)}
<!-- arms -->
{guardian_arms(expr)}
{thinking_bubble}
</svg>
'''

for expr in ["happy", "cheer", "thinking", "surprised"]:
    (OUT / f"guardian-{expr}.svg").write_text(guardian(expr), encoding="utf-8")

# --- Fox mascot --------------------------------------------------------------
FOX_DEFS = f'''
<defs>
  <linearGradient id="fxOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A64A"/><stop offset="1" stop-color="#E8802F"/></linearGradient>
  <linearGradient id="fxCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E8"/><stop offset="1" stop-color="#F7E3BC"/></linearGradient>
  <linearGradient id="fxBand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#63B95D"/><stop offset="1" stop-color="#3E9652"/></linearGradient>
</defs>
'''

def fox_face(expr: str) -> str:
    if expr == "happy":
        return f'''
<ellipse cx="116" cy="128" rx="9" ry="12" fill="{O}"/><circle cx="113" cy="124" r="3" fill="#FFFFFF"/>
<ellipse cx="184" cy="128" rx="9" ry="12" fill="{O}"/><circle cx="181" cy="124" r="3" fill="#FFFFFF"/>
<path d="M104 110c8-4 16-4 24 0M172 110c8-4 16-4 24 0" stroke="{O}" stroke-width="4.5"/>
<path d="M150 140c6 0 10 4 10 8 0 4-4 6-10 6s-10-2-10-6c0-4 4-8 10-8Z" fill="{O}"/>
<path d="M132 156c8 14 28 14 36 0" fill="none" stroke="{O}" stroke-width="5"/>
<path d="M141 158c6 6 12 6 18 0" fill="#E0584F"/>
<ellipse cx="98" cy="146" rx="10" ry="6" fill="#F9A78F" opacity="0.55"/><ellipse cx="202" cy="146" rx="10" ry="6" fill="#F9A78F" opacity="0.55"/>'''
    if expr == "cheer":
        return f'''
<path d="M100 128c8-11 24-11 32 0M168 128c8-11 24-11 32 0" stroke="{O}" stroke-width="6"/>
<path d="M150 144c6 0 10 3 10 7 0 3-4 5-10 5s-10-2-10-5c0-4 4-7 10-7Z" fill="{O}"/>
<path d="M126 154c10 22 38 22 48 0Z" fill="#8B3A2E" stroke="{O}" stroke-width="5"/>
<path d="M140 170c8 6 14 6 22 0" fill="#F28B82"/>
<ellipse cx="94" cy="144" rx="11" ry="6.5" fill="#F9A78F" opacity="0.6"/><ellipse cx="206" cy="144" rx="11" ry="6.5" fill="#F9A78F" opacity="0.6"/>'''
    if expr == "thinking":
        return f'''
<ellipse cx="116" cy="128" rx="10" ry="13" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<ellipse cx="184" cy="128" rx="10" ry="13" fill="#FFFFFF" stroke="{O}" stroke-width="4"/>
<circle cx="120" cy="124" r="5.5" fill="{O}"/><circle cx="188" cy="124" r="5.5" fill="{O}"/>
<path d="M104 108c8-3 16-2 24 2M172 106c8-2 16 0 22 4" stroke="{O}" stroke-width="4.5"/>
<path d="M150 140c6 0 10 4 10 8 0 4-4 6-10 6s-10-2-10-6c0-4 4-8 10-8Z" fill="{O}"/>
<path d="M138 162c4-4 8-4 12 0s8 4 12 0" stroke="{O}" stroke-width="4.5"/>'''
    return f'''
<ellipse cx="116" cy="126" rx="13" ry="16" fill="#FFFFFF" stroke="{O}" stroke-width="4.5"/>
<ellipse cx="184" cy="126" rx="13" ry="16" fill="#FFFFFF" stroke="{O}" stroke-width="4.5"/>
<circle cx="116" cy="128" r="5.5" fill="{O}"/><circle cx="184" cy="128" r="5.5" fill="{O}"/>
<path d="M102 102c8-6 18-6 26-2M170 100c10-4 20-4 28 2" stroke="{O}" stroke-width="4.5"/>
<path d="M150 140c6 0 10 4 10 8 0 4-4 6-10 6s-10-2-10-6c0-4 4-8 10-8Z" fill="{O}"/>
<ellipse cx="150" cy="166" rx="10" ry="12" fill="#8B3A2E" stroke="{O}" stroke-width="4.5"/>
<path d="M218 92c5 6 6 12 2 18-5-4-6-11-2-18Z" fill="#8ED8EF" stroke="{O}" stroke-width="3"/>'''

def fox(expr: str) -> str:
    bubble = ""
    if expr == "thinking":
        bubble = f'''
<circle cx="250" cy="86" r="7" fill="#FFFFFF" stroke="{O}" stroke-width="3.5"/>
<circle cx="268" cy="60" r="11" fill="#FFFFFF" stroke="{O}" stroke-width="3.5"/>
<ellipse cx="256" cy="24" rx="28" ry="20" fill="#FFFFFF" stroke="{O}" stroke-width="3.5"/>
<text x="256" y="32" text-anchor="middle" font-family="Verdana, sans-serif" font-size="22" font-weight="700" fill="{O}">?</text>'''
    paw = ""
    if expr in ("happy", "cheer"):
        paw = f'''
<path d="M204 210c18-10 30-28 34-48" fill="none" stroke="{O}" stroke-width="30" opacity="0"/>
<path d="M196 200c14-10 26-28 30-46 4-14 26-10 24 6-4 24-18 44-38 56-12 6-24-6-16-16Z" fill="url(#fxOrange)" stroke="{O}" stroke-width="5"/>
<path d="M238 164c-6 0-10 4-10 10" stroke="#FFF8E8" stroke-width="5"/>'''
    elif expr == "thinking":
        paw = f'''
<path d="M202 206c14 6 26 14 30 28 4 12-8 20-18 12-12-8-22-14-34-16" fill="url(#fxOrange)" stroke="{O}" stroke-width="5"/>
<path d="M216 236c4 4 10 6 16 4" stroke="{O}" stroke-width="4"/>'''
    else:
        paw = f'''
<path d="M198 206c18 0 36 6 50 16 10 8 2 24-12 18-16-6-28-10-42-10" fill="url(#fxOrange)" stroke="{O}" stroke-width="5"/>'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" fill="none" stroke-linecap="round" stroke-linejoin="round">
{FOX_DEFS}
<ellipse cx="150" cy="278" rx="92" ry="14" fill="{O}" opacity="0.14"/>
<!-- tail -->
<path d="M66 250c-26-22-36-64-14-92 18-22 44-14 48 12 4 22-6 42-18 58 20-8 42-6 60 4 12 8 8 24-8 24H78c-4 0-8-2-12-6Z" fill="url(#fxOrange)" stroke="{O}" stroke-width="6"/>
<path d="M82 230c14 2 28 6 40 14-18 8-40 6-54-4 4-6 8-10 14-10Z" fill="url(#fxCream)" stroke="{O}" stroke-width="4.5"/>
<!-- body -->
<path d="M100 190c10-18 90-18 100 0 14 18 18 48 8 68-8 14-26 18-58 18s-50-4-58-18c-10-20-6-50 8-68Z" fill="url(#fxOrange)" stroke="{O}" stroke-width="6"/>
<path d="M122 198c8-10 48-10 56 0 10 18 12 38 4 52-8 12-24 16-32 16s-24-4-32-16c-8-14-6-34 4-52Z" fill="url(#fxCream)" stroke="{O}" stroke-width="4.5"/>
<!-- bandana -->
<path d="M96 180c36 18 72 18 108 0l-6 26c-32 12-64 12-96 0l-6-26Z" fill="url(#fxBand)" stroke="{O}" stroke-width="5.5"/>
<path d="M150 202c4 12 10 20 22 24-2-12-8-20-18-26" fill="#4FA95A" stroke="{O}" stroke-width="4.5"/>
<circle cx="150" cy="206" r="6" fill="#DDF3D8" stroke="{O}" stroke-width="3.5"/>
<!-- ears -->
<path d="M72 100 56 22c28 4 52 20 66 42" fill="url(#fxOrange)" stroke="{O}" stroke-width="6"/>
<path d="M74 86 66 42c16 6 28 16 36 30" fill="#FFD9C4"/>
<path d="M228 100 244 22c-28 4-52 20-66 42" fill="url(#fxOrange)" stroke="{O}" stroke-width="6"/>
<path d="M226 86 234 42c-16 6-28 16-36 30" fill="#FFD9C4"/>
<!-- head -->
<path d="M74 118c0-34 30-58 76-58s76 24 76 58c0 26-14 48-38 58-12 6-24 8-38 8s-26-2-38-8c-24-10-38-32-38-58Z" fill="url(#fxOrange)" stroke="{O}" stroke-width="6"/>
<path d="M86 132c18-12 40-16 64-12 24-4 46 0 64 12-12 30-34 44-64 44s-52-14-64-44Z" fill="url(#fxCream)"/>
<path d="M86 132c18-12 40-16 64-12 24-4 46 0 64 12" stroke="{O}" stroke-width="4" opacity="0.35"/>
<!-- face -->
{fox_face(expr)}
<!-- front paws -->
{paw}
<path d="M108 250c8 4 18 6 28 6M192 250c-8 4-18 6-28 6" stroke="{O}" stroke-width="4.5" opacity="0.5"/>
{bubble}
</svg>
'''

for expr in ["happy", "cheer", "thinking", "surprised"]:
    (OUT / f"mascot-{expr}.svg").write_text(fox(expr), encoding="utf-8")

print("Generated 8 character SVGs in", OUT)
