"""Builds themes/eras.css: one full-screen background scene per era."""
import random, sys, urllib.parse

def svg(body, w, h, extra=""):
    s = f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}' {extra}>{body}</svg>"
    return "url(\"data:image/svg+xml," + urllib.parse.quote(s, safe=" =:/'(),;-.#") .replace("#", "%23") + "\")"

def noise(r, g, b, a, freq=".8", oct=3, size=300, seed=1):
    return svg(f"<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{oct}' seed='{seed}' stitchTiles='stitch'/>"
               f"<feColorMatrix values='0 0 0 0 {r} 0 0 0 0 {g} 0 0 0 0 {b} 0 0 0 {a} 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/>", size, size)

def veins(color, a, seed):  # marble veins
    return svg(f"<filter id='m'><feTurbulence type='turbulence' baseFrequency='.004 .012' numOctaves='5' seed='{seed}'/>"
               f"<feColorMatrix values='0 0 0 0 {color[0]} 0 0 0 0 {color[1]} 0 0 0 0 {color[2]} 0 0 0 -{a*3} {a*1.6}'/></filter>"
               f"<rect width='100%' height='100%' filter='url(#m)'/>", 900, 900)

R = random.Random(4)
stars = "".join(f"<circle cx='{R.uniform(0,500):.0f}' cy='{R.uniform(0,500):.0f}' r='{R.choice([.5,.6,.8,1,1.2,1.6])}' fill='#fff' opacity='{R.uniform(.3,1):.2f}'/>" for _ in range(170))
STARS = svg(stars, 500, 500)
petals = "".join(f"<ellipse cx='{R.uniform(0,600):.0f}' cy='{R.uniform(0,600):.0f}' rx='5' ry='3' transform='rotate({R.randint(0,180)} {0} {0})' fill='#e79bb0' opacity='{R.uniform(.35,.7):.2f}'/>".replace("{0}", "0") for _ in range(0))
blossoms = ""
for _ in range(26):
    x, y, a = R.uniform(0, 600), R.uniform(0, 600), R.randint(0, 180)
    blossoms += f"<ellipse cx='{x:.0f}' cy='{y:.0f}' rx='6' ry='3.4' transform='rotate({a} {x:.0f} {y:.0f})' fill='#e48aa4' opacity='{R.uniform(.3,.65):.2f}'/>"
BLOSSOMS = svg(blossoms, 600, 600)
poppies = "".join(f"<circle cx='{R.uniform(0,700):.0f}' cy='{R.uniform(380,700):.0f}' r='{R.uniform(3,7):.1f}' fill='#b3261e' opacity='{R.uniform(.5,.9):.2f}'/>" for _ in range(40))

S = {}
M = {}  # mood: dark scenes flip the text colours

# ---- Birth of the universe: starfield and nebula
M["cosmos"] = "dark"
S["cosmos"] = f"""{STARS} 0 0/500px 500px,{STARS} 170px 230px/340px 340px,
 radial-gradient(ellipse 50% 40% at 75% 30%,rgba(140,80,255,.45),transparent 70%),
 radial-gradient(ellipse 45% 35% at 20% 75%,rgba(40,140,255,.35),transparent 70%),
 radial-gradient(ellipse 30% 25% at 55% 60%,rgba(255,90,160,.18),transparent 70%),
 #04050d"""

# ---- Cave age: rock wall with ochre handprints and animal paintings
hand = "<g fill='#c0582a' opacity='.55'><path d='M0 0c-6-24-4-44 4-44s6 20 6 28c0-20 2-46 10-46s8 26 6 46c2-20 6-42 14-40s4 24 0 42c4-14 10-28 16-24s-4 22-12 36c-8 16-20 24-36 22S2 14 0 0z'/></g>"
bison = ("<g fill='none' stroke='#2a1408' stroke-width='5' stroke-linecap='round' opacity='.5'><path d='M0 40c10-30 50-40 90-30s60 0 80 20c10 10 6 30-6 38-14 8-40 4-60 6s-50 6-70 0S-6 56 0 40z' fill='#8a3a18' fill-opacity='.45'/>"
         "<path d='M20 70l-6 40M50 74l4 38M130 70l-4 40M150 64l8 40M168 34c10-6 16-18 12-28'/></g>")
deer = "<g fill='none' stroke='#2a1408' stroke-width='4' stroke-linecap='round' opacity='.45'><path d='M0 30c30-10 70-10 90 0M10 30l-4 40M80 30l6 40M90 0l0 20c0 8-4 12-10 10M90 0l-14-16M90 0l12-18M90 4l16-6'/></g>"
cave = svg(f"<g transform='translate(120 160) rotate(-12)'>{hand}</g><g transform='translate(640 520) rotate(18)'>{hand}</g>"
           f"<g transform='translate(330 300)'>{bison}</g><g transform='translate(90 560)'>{deer}</g><g transform='translate(700 160) scale(.8)'>{deer}</g>", 900, 760)
M["stone"] = "dark"
S["stone"] = f"""{cave} 0 0/900px 760px,{noise(.22,.12,.05,.5,'.02',4,600,3)},{noise(.1,.05,.02,.35)},
 radial-gradient(ellipse 70% 60% at 50% 45%,#6b4127,#3a2213 60%,#140a04)"""

# ---- First farms: fields and furrows under a pale sky
fields = svg("<path d='M0 300C200 250 400 280 600 240s300 10 400 0V600H0z' fill='#d8b25a'/><path d='M0 380c250-40 500-10 1000-60V600H0z' fill='#c79a3e'/>"
             "<path d='M0 470c300-30 600 20 1000-30V600H0z' fill='#7f8f3a'/>"
             "<g stroke='#a87e2c' stroke-width='2' opacity='.6' fill='none'><path d='M0 410c250-36 500-8 1000-58M0 440c250-34 500-6 1000-56M0 520c300-26 600 16 1000-26M0 550c300-24 600 14 1000-24'/></g>"
             "<circle cx='820' cy='140' r='50' fill='#fff2c0' opacity='.8'/>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
M["farms"] = "light"
S["farms"] = f"{fields} center bottom/cover no-repeat,linear-gradient(#b9d6e6,#e8eedf 60%)"

# ---- Ancient Egypt: papyrus fibres, sun and pyramids
pyr = svg("<circle cx='760' cy='170' r='70' fill='#e3a63a' opacity='.55'/><path d='M120 600L380 270 640 600z' fill='#c99a52'/><path d='M380 270L640 600H470z' fill='#a8783a'/>"
          "<path d='M560 600L740 380 920 600z' fill='#c99a52'/><path d='M740 380L920 600H810z' fill='#a8783a'/><path d='M0 560c200-30 500 10 1000-20V600H0z' fill='#d9b877'/>", 1000, 600,
          "preserveAspectRatio='xMidYMax slice' opacity='.55'")
M["egypt"] = "light"
S["egypt"] = f"""{pyr} center bottom/cover no-repeat,
 repeating-linear-gradient(90deg,rgba(140,100,40,.08) 0 2px,transparent 2px 9px),
 repeating-linear-gradient(0deg,rgba(140,100,40,.07) 0 3px,transparent 3px 13px),
 {noise(.55,.4,.15,.25,'.6',3,300,5)},linear-gradient(#efdcaa,#e2c584)"""

# ---- Bronze Age and Troy: sunset over the walls of Troy
troy = svg("<path d='M0 600V430h60v-30h30v30h60v-60h40v-20h30v20h40v60h90v-40h30v40h90v-70h30v-20h30v20h30v70h80v-30h30v30h120v-50h40v50h170V600z' fill='#3a1a0c'/>"
           "<g fill='#3a1a0c'><path d='M820 330h40v-40h20v40h20v70h-80z'/></g>", 1000, 600, "preserveAspectRatio='xMidYMax slice' opacity='.85'")
M["bronze"] = "dark"
S["bronze"] = f"{troy} center bottom/cover no-repeat,radial-gradient(circle at 70% 60%,#f2b35b,transparent 35%),linear-gradient(#2a1630,#8a3a28 55%,#d9783a)"

# ---- Ancient Greece: marble with Aegean blue meander bands and columns
meander = svg("<path d='M0 4h40v32H8V12h24v16H16v-8' fill='none' stroke='#1d4f91' stroke-width='4'/>", 40, 40)
cols = svg("".join(f"<g transform='translate({x} 0)' fill='#fff' stroke='#c9c4b8' stroke-width='2'><rect x='0' y='120' width='60' height='420'/><rect x='-10' y='100' width='80' height='20'/><rect x='-10' y='540' width='80' height='20'/>"
                   "<path d='M15 120v420M30 120v420M45 120v420' stroke='#ddd8cc'/></g>" for x in (60, 900)), 1000, 600, "preserveAspectRatio='xMidYMid slice' opacity='.7'")
M["greece"] = "light"
S["greece"] = f"""{meander} 0 0/40px 40px repeat-x,{meander} 0 100%/40px 40px repeat-x,{cols} center/cover no-repeat,
 {veins((.55,.55,.6), .5, 11)},linear-gradient(#f7f6f2,#e9eef3)"""

# ---- Ancient China and India: rice paper, ink-wash mountains, red sun
mnt = svg("<circle cx='780' cy='150' r='60' fill='#c8342a' opacity='.75'/>"
          "<path d='M0 600V380c80-60 140-150 220-80 60-120 140-130 200-20 40-40 80-30 120 20 70-100 160-140 240-20 80-40 160-10 220 40V600z' fill='#7d8a8c' opacity='.35'/>"
          "<path d='M0 600V460c100-40 180-110 280-40 80-60 150-80 230 0 90-60 180-50 260 10 80-30 160-20 230 20V600z' fill='#3b4446' opacity='.45'/>", 1000, 600,
          "preserveAspectRatio='xMidYMax slice'")
M["asia"] = "light"
S["asia"] = f"{mnt} center bottom/cover no-repeat,{noise(.45,.4,.3,.12,'.9',2,300,2)},linear-gradient(#f6efe0,#ece2cc)"

# ---- Bible era: desert dunes at dusk
dunes = svg("<circle cx='300' cy='250' r='80' fill='#ffe3a3' opacity='.8'/><path d='M0 420c150-60 300-40 460 10s340-20 540-40V600H0z' fill='#d79a5b'/>"
            "<path d='M0 500c200-40 380-10 560 20s300-30 440-40V600H0z' fill='#b9743e'/>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
M["bible"] = "light"
S["bible"] = f"{dunes} center bottom/cover no-repeat,linear-gradient(#f3d9b0,#f1c58a 60%,#e9a86a)"

# ---- Rome: veined marble with imperial red edges and laurel
laurel = svg("<g fill='none' stroke='#8b6a1a' stroke-width='3' opacity='.35'><path d='M200 360c-110-40-150-170-80-260'/><path d='M200 360c110-40 150-170 80-260'/></g>"
             + "".join(f"<ellipse cx='{x}' cy='{y}' rx='16' ry='7' fill='#8b6a1a' opacity='.3' transform='rotate({a} {x} {y})'/>" for x, y, a in
                       [(110, 300, 40), (88, 250, 60), (82, 200, 80), (90, 150, 100), (290, 300, -40), (312, 250, -60), (318, 200, -80), (310, 150, -100)]), 400, 400)
M["rome"] = "light"
S["rome"] = f"""linear-gradient(90deg,#8b1a1a 0 14px,transparent 14px calc(100% - 14px),#8b1a1a 0),{laurel} right 4vw bottom 6vh/min(40vw,420px) no-repeat,
 {veins((.45,.4,.38), .55, 21)},linear-gradient(135deg,#f5f0e8,#e6ddd2)"""

# ---- Fall of Rome: smoke and embers
M["fall"] = "dark"
S["fall"] = f"""{noise(.5,.5,.5,.5,'.006',4,800,9)},radial-gradient(ellipse 80% 40% at 50% 110%,rgba(255,110,30,.55),transparent 70%),
 linear-gradient(#1a1b1f,#2c2a2a 60%,#3a2418)"""

# ---- China's Northern and Southern dynasties: bamboo ink painting
bamboo = svg("<g stroke='#2f3a33' stroke-linecap='round' fill='none' opacity='.35'><path d='M120 600V0M180 600V60' stroke-width='14'/><path d='M120 120h-1M120 260h-1M120 420h-1M180 200h-1M180 360h-1' stroke='#f4efe2' stroke-width='16'/></g>"
             "<g fill='#2f3a33' opacity='.3'><path d='M120 260c40-20 90-20 130-10-40 10-90 20-130 10zM180 200c-40-20-90-30-140-20 40 15 100 30 140 20zM120 420c50-10 100 0 140 20-50 0-100-10-140-20z'/></g>", 400, 600)
M["nwei"] = "light"
S["nwei"] = f"{bamboo} left 2vw bottom/auto 100% no-repeat,{bamboo} right -60px top/auto 80% no-repeat,{noise(.45,.4,.3,.12,'.9',2,300,2)},#f4efe2"

# ---- Vikings: northern lights over a dark sea, longship
ship = svg("<path d='M330 470c40 30 300 30 340 0l-20 40H350z' fill='#05090d'/><path d='M500 470V300' stroke='#05090d' stroke-width='6'/>"
           "<path d='M440 320h120v120H440z' fill='#1b2f3a' stroke='#05090d' stroke-width='3'/><path d='M440 350h120M440 380h120M440 410h120' stroke='#8a2a20' stroke-width='10'/>"
           "<path d='M330 470c-20-10-30-40-10-60M670 470c20-10 30-40 10-60' stroke='#05090d' stroke-width='8' fill='none'/>"
           "<path d='M0 500c100-10 200 10 300 0s200-10 400 0 200 10 300 0V600H0z' fill='#06121b'/>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
M["vikings"] = "dark"
S["vikings"] = f"""{ship} center bottom/cover no-repeat,{STARS} 0 0/500px 500px,
 radial-gradient(ellipse 60% 25% at 35% 25%,rgba(60,255,170,.35),transparent 70%),
 radial-gradient(ellipse 40% 20% at 70% 18%,rgba(120,90,255,.3),transparent 70%),
 linear-gradient(#071a26,#0b2a36 60%,#0a1a22)"""

# ---- Medieval Europe: parchment with an illuminated border and fleur-de-lis
fleur = svg("<path d='M30 8c6 8 6 18 0 26-6-8-6-18 0-26zM30 34c-4-10-18-12-20-2 6-2 12 0 14 6M30 34c4-10 18-12 20-2-6-2-12 0-14 6M22 38h16M30 38v10' fill='none' stroke='#7a2a2a' stroke-width='2' opacity='.18'/>", 60, 60)
M["medieval"] = "light"
S["medieval"] = f"""linear-gradient(90deg,#1f3f7a 0 10px,#c9a43a 10px 13px,transparent 13px calc(100% - 13px),#c9a43a 0 calc(100% - 10px),#8b1a1a 0),
 {fleur} 0 0/60px 60px,{noise(.5,.35,.15,.25,'.7',3,300,8)},radial-gradient(ellipse at center,#f3e6c4 50%,#d9c08c)"""

# ---- Mongols, samurai, medieval Asia: washi with waves and blossoms
M["medasia"] = "light"
S["medasia"] = f"""{BLOSSOMS} 0 0/600px 600px,
 radial-gradient(circle at 50% 100%,transparent 40%,rgba(31,79,122,.18) 40% 46%,transparent 46% 56%,rgba(31,79,122,.12) 56% 62%,transparent 62%) 0 100%/60px 30px repeat-x,
 {noise(.5,.4,.4,.1,'.9',2,300,4)},linear-gradient(#fbf1ee,#f2e4df)"""

# ---- Aztecs, Maya, Inca: jungle and a stepped temple
temple = svg("<path d='M300 600V520h400v80zM340 520v-70h320v70zM380 450v-70h240v70zM420 380v-70h160v70zM460 310v-60h80v60z' fill='#0d2416'/>"
             "<path d='M480 600V250h40v350' fill='#132e1d'/>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
fret = svg("<path d='M0 20h10V4h20v16h-8v-8h-4v12H0' fill='none' stroke='#d8b24a' stroke-width='3'/>", 40, 24)
M["americas"] = "dark"
S["americas"] = f"""{fret} 0 0/40px 24px repeat-x,{temple} center bottom/cover no-repeat,{noise(.1,.35,.15,.35,'.015',4,700,6)},
 radial-gradient(ellipse at 50% 30%,#2f6b3e,#123a22 60%,#08190f)"""

# ---- Renaissance: fresco plaster with a sepia sketch of ideal proportions
sketch = svg("<g fill='none' stroke='#7a4a20' stroke-width='1.4' opacity='.32'><circle cx='300' cy='300' r='220'/><rect x='110' y='110' width='380' height='380'/>"
             "<path d='M300 80v440M80 300h440M110 110l380 380M490 110L110 490'/><circle cx='300' cy='300' r='120'/><path d='M300 180l104 180H196z'/></g>", 600, 600)
M["renaissance"] = "light"
S["renaissance"] = f"{sketch} right -80px center/min(60vw,640px) no-repeat,{noise(.6,.42,.25,.3,'.012',4,700,12)},{noise(.5,.4,.3,.15)},#efdcbc"

# ---- Tudors: dark linenfold oak panelling with a red velvet glow
panel = svg("<rect x='6' y='6' width='108' height='188' rx='4' fill='none' stroke='#120804' stroke-width='3'/>"
            "<path d='M30 20c-8 20-8 140 0 160M60 20c-8 20-8 140 0 160M90 20c-8 20-8 140 0 160' stroke='#5a3518' stroke-width='5' fill='none' opacity='.6'/>", 120, 200)
M["tudor"] = "dark"
S["tudor"] = f"{panel} 0 0/120px 200px,radial-gradient(ellipse at 50% 40%,rgba(140,20,40,.35),transparent 70%),{noise(.25,.13,.05,.4,'.02 .3',2,400,7)},#2b170b"

# ---- Age of exploration: old sea chart (uses the map drawings)
M["explore"] = "light"
S["explore"] = "var(--compass) right -60px bottom -60px/340px no-repeat,var(--serpent) left 3vw top 12vh/min(30vw,340px) no-repeat,var(--chart) 0 0/1200px 1400px,var(--grain),radial-gradient(ellipse at center,#f1e5c8 55%,#d6bd8c)"

# ---- 1600s and 1700s royalty: gilded baroque damask
damask = svg("<g fill='#b8902f' opacity='.22'><path d='M40 4c10 14 24 20 24 36S50 66 40 76C30 66 16 56 16 40S30 18 40 4z'/><circle cx='40' cy='40' r='6' fill='#f4ead7'/>"
             "<path d='M0 80c8-8 20-8 28 0-8 8-20 8-28 0zM52 80c8-8 20-8 28 0-8 8-20 8-28 0z'/></g>", 80, 80)
M["stuart"] = "light"
S["stuart"] = f"{damask} 0 0/80px 80px,{damask} 40px 40px/80px 80px,radial-gradient(ellipse at center,#f6eedc 40%,#e2cfa2)"

# ---- American and French Revolutions: parchment, script lines, stars and stripes edge
script = svg("".join(f"<path d='M20 {y}c40-6 80 6 120 0s80 6 120 0 80-6 120 0 80 6 120 0' stroke='#5a3e22' stroke-width='1.2' fill='none' opacity='.16'/>" for y in range(30, 400, 26)), 520, 400)
circle_stars = "".join(f"<text x='{200+150*__import__('math').cos(i*0.4833):.0f}' y='{205+150*__import__('math').sin(i*0.4833):.0f}' font-size='26' fill='#1f3f7a' opacity='.22' text-anchor='middle'>★</text>" for i in range(13))
M["georgian"] = "light"
S["georgian"] = f"""linear-gradient(90deg,#1f3f7a 0 8px,#f4ead2 8px 12px,#a8342a 12px 18px,transparent 18px),
 {svg(circle_stars, 400, 400)} right 3vw top 14vh/min(34vw,360px) no-repeat,{script} 0 0/520px 400px,{noise(.5,.35,.15,.22,'.7',3,300,8)},#f1e4c6"""

# ---- Regency: pastel striped wallpaper with tiny sprigs
sprig = svg("<g fill='#9a6fa8' opacity='.35'><circle cx='20' cy='20' r='3'/><circle cx='15' cy='16' r='2'/><circle cx='25' cy='16' r='2'/><path d='M20 23v8' stroke='#6f8f5a' stroke-width='1.5'/></g>", 40, 60)
M["regency"] = "light"
S["regency"] = f"{sprig} 10px 0/80px 60px,repeating-linear-gradient(90deg,#f6eef4 0 40px,#ebdcef 40px 44px,#f6eef4 44px 76px,#dfeee8 76px 80px)"

# ---- Victorian: dark damask wallpaper and coal smoke
M["victorian"] = "dark"
S["victorian"] = f"""{noise(.4,.4,.4,.35,'.005',4,800,13)},{damask} 0 0/80px 80px,{damask} 40px 40px/80px 80px,
 radial-gradient(ellipse at 50% 30%,#2f3b33,#18201b 70%)"""

# ---- Civil War and Wild West: desert sunset with mesas and cactus
mesa = svg("<path d='M0 600V470h120l30-70h180l30 70h160V600zM620 600V430l40-60h160l40 60h140V600z' fill='#6e2e1e'/>"
           "<path d='M540 600V500c0-10 16-10 16 0v-30c0-10 14-10 14 0v40c0 10 10 10 10 0v-20c0-10 14-10 14 0v30c0 14-24 16-24 16V600z' fill='#3a1a10'/>"
           "<path d='M0 560c300-20 700 10 1000-10V600H0z' fill='#4a1e12'/>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
M["westciv"] = "light"
S["westciv"] = f"{mesa} center bottom/cover no-repeat,radial-gradient(circle at 50% 75%,#ffe0a0,transparent 30%),linear-gradient(#f7c98a,#f0a066 55%,#d9704a)"

# ---- Edwardian and the Titanic: calm grey-blue sea, liner on the horizon, art nouveau curves
liner = svg("<path d='M420 470h300l-20 30H440z' fill='#1c2430'/><path d='M450 450h240v20H450z' fill='#e8e4da'/><g fill='#d9a441'><rect x='480' y='410' width='18' height='40'/><rect x='530' y='410' width='18' height='40'/><rect x='580' y='410' width='18' height='40'/><rect x='630' y='410' width='18' height='40'/></g>"
            "<path d='M0 500h1000v100H0z' fill='#6f8796'/><g fill='none' stroke='#7a8f6a' stroke-width='2' opacity='.5'><path d='M0 100c120 0 160 120 80 160s-20 160 60 120'/><path d='M1000 80c-120 0-160 120-80 160s20 160-60 120'/></g>", 1000, 600, "preserveAspectRatio='xMidYMax slice'")
M["edwardian"] = "light"
S["edwardian"] = f"{liner} center bottom/cover no-repeat,linear-gradient(#e6ebe4,#c9d6d8 75%)"

# ---- World War I: muddy sepia, barbed wire, poppies
wire = svg("<path d='M0 520c80-30 160 30 240 0s160 30 240 0 160 30 240 0 160 30 280 0' stroke='#1a140c' stroke-width='3' fill='none'/>"
           "<g stroke='#1a140c' stroke-width='2'>" + "".join(f"<path d='M{x} 505l10 20M{x+10} 505l-10 20'/>" for x in range(40, 1000, 80)) + "</g>"
           "<g stroke='#1a140c' stroke-width='6'><path d='M120 600V470M480 600V480M840 600V470'/></g>" + poppies, 1000, 700, "preserveAspectRatio='xMidYMax slice'")
M["ww1"] = "dark"
S["ww1"] = f"{wire} center bottom/cover no-repeat,{noise(.4,.3,.15,.4,'.01',4,700,14)},linear-gradient(#5c5040,#3a3024 60%,#241c12)"

# ---- Roaring Twenties: art deco black and gold
deco = svg("<g fill='none' stroke='#d4af37' stroke-width='1.5' opacity='.5'><path d='M60 120A60 60 0 0 1 0 60M60 120A60 60 0 0 0 120 60M60 120A40 40 0 0 1 20 80M60 120A40 40 0 0 0 100 80M60 120A20 20 0 0 1 40 100M60 120A20 20 0 0 0 80 100'/>"
           "<path d='M60 120V60M60 120L20 70M60 120L100 70'/></g>", 120, 120)
M["twenties"] = "dark"
S["twenties"] = f"{deco} 0 0/120px 120px,radial-gradient(ellipse at 50% 0%,rgba(212,175,55,.25),transparent 60%),#0d0c0a"

# ---- World War II: newsreel grey with searchlights
M["ww2"] = "dark"
S["ww2"] = f"""{noise(1,1,1,.12,'.9',2,240,3)},
 conic-gradient(from 160deg at 20% 110%,transparent 0 10deg,rgba(255,255,230,.12) 10deg 16deg,transparent 16deg),
 conic-gradient(from 190deg at 80% 110%,transparent 0 6deg,rgba(255,255,230,.1) 6deg 12deg,transparent 12deg),
 linear-gradient(#20241d,#2e3528 60%,#3d4232)"""

# ---- 1950s and 1960s: atomic-age boomerangs and starbursts
atomic = svg("<g opacity='.55'><path d='M20 60c30-40 70-40 90-10-30-10-60 0-90 10z' fill='#f08a5d'/><path d='M150 150c20-30 60-30 80 0-25-10-55-10-80 0z' fill='#3fb7b0'/>"
             "<g stroke='#2b2b2b' stroke-width='1.5'><path d='M200 50v24M188 62h24M191 53l18 18M209 53l-18 18'/><path d='M60 170v16M52 178h16'/></g>"
             "<circle cx='120' cy='110' r='5' fill='#f2c14e'/></g>", 260, 220)
M["postwar"] = "light"
S["postwar"] = f"{atomic} 0 0/260px 220px,linear-gradient(135deg,#e9f6f2,#fbefdc)"

# ---- 1970s to 1990s: neon synthwave sunset and grid
grid = svg("<g stroke='#ff4fd8' stroke-width='1.5' opacity='.6'>" + "".join(f"<path d='M500 0L{x} 300'/>" for x in range(-1500, 2600, 125)) +
           "".join(f"<path d='M0 {y}H1000'/>" for y in (8, 20, 38, 62, 95, 140, 200, 280)) + "</g>", 1000, 300, "preserveAspectRatio='none'")
sun = svg("<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffd36b'/><stop offset='1' stop-color='#ff3f8e'/></linearGradient></defs>"
          "<circle cx='200' cy='200' r='160' fill='url(#g)'/><g fill='#2a0a3a'><rect y='230' width='400' height='8'/><rect y='262' width='400' height='12'/><rect y='300' width='400' height='16'/><rect y='340' width='400' height='60'/></g>", 400, 400)
M["late20"] = "dark"
S["late20"] = f"{grid} center bottom/100% 38% no-repeat,{sun} center 62%/min(46vw,420px) no-repeat,{STARS} 0 0/500px 500px,linear-gradient(#12052a,#3a0d5a 55%,#2a0a3a 62%,#120318)"

# ---- 2000s to today: soft screen-glow gradient and pixels
pix = svg("<g fill='#5b7cfa' opacity='.18'><rect x='10' y='10' width='6' height='6'/><rect x='40' y='30' width='6' height='6'/><rect x='70' y='8' width='6' height='6'/></g>", 90, 50)
M["today"] = "light"
S["today"] = f"""{pix} 0 0/90px 50px,radial-gradient(circle at 15% 20%,rgba(120,160,255,.45),transparent 45%),
 radial-gradient(circle at 85% 70%,rgba(255,140,200,.4),transparent 45%),radial-gradient(circle at 60% 10%,rgba(110,230,210,.35),transparent 40%),#f6f7fb"""

# ------- build CSS
map_css = open(sys.argv[1]).read()
import re
defs = "\n".join(m.group(0) for m in re.finditer(r"  --(grain|chart|compass|serpent):url\(\"[^\n]*\"\);", map_css))
out = [open(sys.argv[2]).read().replace("/*MAPDEFS*/", defs)]
for k, v in S.items():
    out.append(f".scene[data-s={k}]{{background:{' '.join(v.split())}}}")
dark = ",".join(f"body[data-scene={k}]" for k, m in M.items() if m == "dark")
out.append(f"{dark}{{color-scheme:dark}}")
open(sys.argv[3], "w").write("\n".join(out) + "\n")
print(len(S), "scenes")
