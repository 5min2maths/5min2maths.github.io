#!/usr/bin/env python3
"""Logos Pépite² (27.11, agent pepite) : 3 propositions en SVG, planche de comparaison, icônes de l'app.
Usage : python3 tools/logo/gen_logos.py [R6|A|B|C|G1…]   (variante appliquée à l'app ; R6 = logo actuel, 30.11)
Sorties :
  tools/logo/logo_A_pepite.svg, logo_B_carre.svg, logo_C_typo.svg (icônes 512) + logo_C_wordmark.svg ;
  tools/logo/planche.html → planche.png (Chromium sans interface) ;
  src/pwa/icon-192.png, icon-512.png (any), icon-maskable-192.png, icon-maskable-512.png (zone sûre), apple-touch-icon.png
  (180), favicon-32.png, favicon.svg, et les lignes const LOGO_MARK (icône miniature de l'en-tête) et LOGO_NUGGET (pépite seule) de src/curriculum.js.
Le « 2 » de l'exposant est un tracé (pas une police) : même rendu partout, favicon compris."""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
BLUE, GOLD, GOLD_D = "#2457d6", "#F2B705", "#E0A100"

# Pépite (27.11, 2e version après le retour de l'enseignant : « A ressemble à un diamant ») : bloc d'or organique,
# contour irrégulier en courbes (bosses et creux), dégradé or chaud, reflets doux, grains, ombre portée.
# Maths cachées (demande de l'enseignant) :
#  - la pépite s'inscrit EXACTEMENT dans un rectangle d'or : 160·φ × 160 (258,885 × 160), coin (142 ; 190) dans le cadre
#    512 ; le contour est normalisé sur ce rectangle (boîte englobante mesurée sur les courbes de Bézier) ;
#  - son reflet principal est une spirale d'or (quarts de cercle dans des carrés retirés d'un rectangle d'or, 8 carrés),
#    tracée dans un petit rectangle d'or 120 × 120/φ posé sur le haut de la pépite.
import math
PHI = (1 + 5 ** 0.5) / 2
RX, RY, RH = 142.0, 190.0, 160.0
RW = RH * PHI
# Points du contour (sens horaire) et direction de la tangente ; poignées = 0,36 × la corde.
# 4e version (27.11, « pomme de terre » à deux lobes refusée) : un seul bloc ramassé, roche martelée, arêtes et creux nets (poignées
# courtes = angles) ; troisième valeur = longueur des poignées (fraction de la corde).
_K = [((142, 300), (0.1, -1), .25), ((156, 240), (0.6, -1), .12), ((204, 200), (1, -0.4), .25), ((250, 190), (1, 0), .2),
      ((300, 194), (1, 0.15), .12), ((352, 200), (1, 0.4), .25), ((392, 232), (0.4, 1), .12), ((401, 276), (0, 1), .25),
      ((386, 318), (-0.5, 1), .12), ((352, 346), (-1, 0.3), .25), ((300, 350), (-1, 0), .2), ((270, 345), (-1, -0.2), .1),
      ((228, 350), (-1, 0.05), .25), ((176, 336), (-1, -0.6), .15), ((150, 322), (-0.5, -1), .12)]


def _bez():
    segs = []
    for i in range(len(_K)):
        (p0, t0, k0), (p3, t3, k3) = _K[i], _K[(i + 1) % len(_K)]
        dd = math.dist(p0, p3)
        n0, n3 = math.hypot(*t0), math.hypot(*t3)
        p1 = (p0[0] + t0[0] / n0 * dd * k0, p0[1] + t0[1] / n0 * dd * k0)
        p2 = (p3[0] - t3[0] / n3 * dd * k3, p3[1] - t3[1] / n3 * dd * k3)
        segs.append((p0, p1, p2, p3))
    pts_ = [tuple((1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * e[k] for k in (0, 1))
            for a, b, c, e in segs for t in [i / 400 for i in range(401)]]
    x0, x1 = min(p[0] for p in pts_), max(p[0] for p in pts_)
    y0, y1 = min(p[1] for p in pts_), max(p[1] for p in pts_)
    f = lambda p: (RX + (p[0] - x0) / (x1 - x0) * RW, RY + (p[1] - y0) / (y1 - y0) * RH)  # normalisation sur le rectangle d'or
    d = "M%.2f %.2f" % f(segs[0][0])
    for a, b, c, e in segs:
        d += " C%.2f %.2f %.2f %.2f %.2f %.2f" % (*f(b), *f(c), *f(e))
    return d + "Z"


NUG = _bez()


def spiral(x, y, w, n=8):
    """Spirale d'or (quarts de cercle) dans le rectangle d'or (x, y, w, w/φ) : carré retiré à gauche, en haut, à droite, en bas…"""
    h = w / PHI
    d, sq, arcs = f"M{x:.2f} {y + h:.2f}", [], []
    for k in range(n):
        if k % 4 == 0:
            s_ = h; sq.append((x, y, s_)); d += f" A{s_:.2f} {s_:.2f} 0 0 1 {x + s_:.2f} {y:.2f}"; x, w = x + s_, w - s_
        elif k % 4 == 1:
            s_ = w; sq.append((x, y, s_)); d += f" A{s_:.2f} {s_:.2f} 0 0 1 {x + s_:.2f} {y + s_:.2f}"; y, h = y + s_, h - s_
        elif k % 4 == 2:
            s_ = h; sq.append((x + w - s_, y, s_)); d += f" A{s_:.2f} {s_:.2f} 0 0 1 {x + w - s_:.2f} {y + s_:.2f}"; w = w - s_
        else:
            s_ = w; sq.append((x, y + h - s_, s_)); d += f" A{s_:.2f} {s_:.2f} 0 0 1 {x:.2f} {y + h - s_:.2f}"; h = h - s_
    return d, sq


def spiral_arcs(d):
    """Arcs séparés (pour une opacité qui varie le long de la spirale) : [« M x y A … », …]."""
    head, *parts = d.split(" A")
    cur, out = head[1:], []
    for a in parts:
        out.append(f"M{cur} A{a}")
        cur = " ".join(a.split()[-2:])
    return out


SPX, SPY, SPW = 186.0, 208.0, 118.0  # petit rectangle d'or du reflet : 118 × 72,93
SPIRAL, SQUARES = spiral(SPX, SPY, SPW)
DEFS = ('<defs>'
        # or poli (3e version) : bandes claires et sombres francches, lumière en haut à gauche
        '<linearGradient id="pgOr" x1="0" y1="0" x2=".75" y2="1">'
        '<stop offset="0" stop-color="#FFF1A8"/><stop offset=".14" stop-color="#FFD23F"/><stop offset=".3" stop-color="#C98E00"/>'
        '<stop offset=".42" stop-color="#FFE071"/><stop offset=".55" stop-color="#E8A800"/><stop offset=".68" stop-color="#9A6400"/>'
        '<stop offset=".8" stop-color="#E9AE12"/><stop offset=".92" stop-color="#8A5600"/><stop offset="1" stop-color="#5E3A00"/></linearGradient>'
        '<filter id="pgFlou" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>'
        '<filter id="pgFlou3" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="6"/></filter></defs>')

# Plans (facettes) sombres et clairs, arêtes, creux nets, éclats : dans le cadre 512 (coupés au contour de la pépite).
_DARK = [((300, 352), (334, 300), (404, 296), (404, 360)), ((140, 302), (196, 326), (244, 354), (140, 354)),
         ((262, 334), (298, 302), (334, 300), (300, 352)), ((370, 312), (404, 262), (404, 296), (334, 300))]
_LIGHT = [((156, 240), (222, 204), (262, 238), (198, 272)), ((298, 208), (372, 206), (352, 248), (312, 240)),
          ((198, 272), (262, 238), (298, 302), (238, 300))]
_RIDGES = [((198, 272), (262, 238)), ((262, 238), (312, 240)), ((298, 302), (334, 300)), ((334, 300), (370, 312))]
_DENTS = [((314, 264), (338, 257), (328, 273)), ((224, 314), (246, 307), (236, 320)), ((372, 248), (386, 242), (379, 259)),
          ((282, 222), (298, 226), (288, 232))]
_P = lambda P: " ".join(f"{x},{y}" for x, y in P)


# Silhouettes cassées (27.11, « fait patate encore ») : polygones irréguliers, segments très inégaux, 3–4 pointes émoussées
# (trait épais à joints ronds), 2–3 encoches concaves nettes, asymétriques ; silhouette visible ≈ 1,25 × plus large que
# haute ; φ n'est plus la boîte de la pépite mais le rectangle d'or exact du reflet (spirale, 118 × 72,93), commun aux 3.
SHAPES = {
    "A1": [(150, 262), (172, 226), (214, 196), (240, 178), (288, 186), (334, 170), (374, 158), (384, 196), (398, 240), (372, 266),
           (394, 300), (372, 338), (322, 352), (296, 324), (266, 354), (248, 380), (214, 352), (176, 336), (160, 300)],
    "A2": [(160, 250), (184, 204), (230, 186), (262, 168), (300, 182), (352, 176), (390, 206), (380, 236), (396, 268), (384, 318),
           (350, 350), (318, 356), (300, 338), (276, 366), (232, 358), (196, 340), (156, 316), (170, 288)],
    "A3": [(140, 276), (166, 236), (200, 214), (222, 184), (266, 190), (298, 166), (346, 180), (384, 172), (380, 214), (400, 252),
           (386, 290), (398, 326), (356, 344), (326, 334), (300, 362), (258, 350), (226, 372), (196, 346), (164, 330), (176, 304)],
}
# Pépite « réaliste » (27.11, photo de référence de l'enseignant) : filtres SVG. Bruit fractal → déplacement du contour
# (petites bosses) ; second bruit = carte de relief → éclairage diffus et spéculaire (lumière en haut à gauche) sur le
# dégradé or ; crevasses = bruit seuillé, brun sombre ; ombre portée. Deux niveaux de détail : complet (≥ 128 px) et
# simplifié (48 px, favicon : contour bosselé + 3 zones de lumière, sans bruit fin).
REAL_BLOB = "M150 268 C150 214 196 178 262 174 C330 170 390 204 394 262 C398 322 350 366 276 368 C200 370 150 330 150 268Z"
REAL_DEFS = (
    '<defs><radialGradient id="pgOrR" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFE98F"/><stop offset=".3" stop-color="#F4C232"/>'
    '<stop offset=".62" stop-color="#C98E10"/><stop offset=".85" stop-color="#8A5800"/><stop offset="1" stop-color="#5A3600"/></radialGradient>'
    '<filter id="pgReel" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">'
    '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n1"/>'
    '<feDisplacementMap in="SourceGraphic" in2="n1" scale="24" xChannelSelector="R" yChannelSelector="G" result="forme"/>'
    '<feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="3" seed="4" result="n2"/>'
    '<feColorMatrix in="n2" type="luminanceToAlpha" result="relief"/>'
    '<feDiffuseLighting in="relief" surfaceScale="14" diffuseConstant="1.3" lighting-color="#fff" result="diff"><feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting>'
    '<feSpecularLighting in="relief" surfaceScale="14" specularConstant="0.95" specularExponent="24" lighting-color="#FFE9A8" result="spec"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting>'
    '<feBlend in="forme" in2="diff" mode="multiply" result="lit"/><feComposite in="lit" in2="forme" operator="in" result="litIn"/>'
    '<feColorMatrix in="n2" type="matrix" values="0 0 0 0 .24  0 0 0 0 .13  0 0 0 0 0  -9 0 0 0 3.6" result="crev"/>'
    '<feComposite in="crev" in2="forme" operator="in" result="crevIn"/>'
    '<feComposite in="spec" in2="forme" operator="in" result="specIn"/>'
    '<feMerge><feMergeNode in="litIn"/><feMergeNode in="crevIn"/><feMergeNode in="specIn"/></feMerge></filter>'
    '<filter id="pgReelS" x="-20%" y="-20%" width="140%" height="140%">'
    '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n1"/>'
    '<feDisplacementMap in="SourceGraphic" in2="n1" scale="24" xChannelSelector="R" yChannelSelector="G"/></filter>'
    '<radialGradient id="pgOmbreR" cx=".32" cy=".25" r=".95"><stop offset=".35" stop-color="#3A2000" stop-opacity="0"/>'
    '<stop offset=".8" stop-color="#3A2000" stop-opacity=".45"/><stop offset="1" stop-color="#2A1600" stop-opacity=".7"/></radialGradient>'
    '<filter id="pgFlouR" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="9"/></filter></defs>')


def nugget_real(tr="", detail=True, explain=False):
    s = f'<g transform="{tr}">' + REAL_DEFS
    s += '<ellipse cx="288" cy="372" rx="120" ry="16" fill="#061237" opacity=".55" filter="url(#pgFlouR)"/>'
    s += f'<path d="{REAL_BLOB}" fill="url(#pgOrR)" filter="url(#{"pgReel" if detail else "pgReelS"})"/>'
    if detail:  # volume (ombre vers le bas à droite, même contour), grand reflet doux, spirale d'or discrète dedans
        s += f'<path d="{REAL_BLOB}" fill="url(#pgOmbreR)" filter="url(#pgReelS)"/>'
        s += f'<ellipse cx="{SPX + SPW * .45:.1f}" cy="{SPY + SPW / PHI * .5:.1f}" rx="{SPW * .48:.1f}" ry="{SPW / PHI * .4:.1f}" fill="#FFF6D6" opacity=".35" filter="url(#pgFlouR)"/>'
        A = spiral_arcs(SPIRAL)
        op = [.1, .3, .5, .6, .5, .35, .2, .1]
        s += "".join(f'<path d="{a}" fill="none" stroke="#FFF8D8" stroke-width="1.8" stroke-linecap="round" opacity="{op[k]}"/>' for k, a in enumerate(A))
    else:  # 3 zones de lumière, pas de bruit fin
        s += ('<ellipse cx="232" cy="230" rx="40" ry="22" fill="#FFF6D0" opacity=".75" filter="url(#pgFlouR)"/>'
              '<ellipse cx="330" cy="236" rx="22" ry="12" fill="#FFF6D0" opacity=".6"/><ellipse cx="300" cy="318" rx="28" ry="10" fill="#7A4E00" opacity=".35"/>')
    if explain:
        s += (f'<rect x="{SPX}" y="{SPY}" width="{SPW}" height="{SPW / PHI:.3f}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>'
              f'<path d="{SPIRAL}" fill="none" stroke="#fff" stroke-width="2.5"/>')
    return s + "</g>"


# A-mix (27.11, « fais le mélange » ; retouche finale : nodules moins nombreux et plus gros, creux plus profonds) : matière d'A-réaliste (contour bosselé, relief) + éclat d'A3. Le relief éclairé
# (gris) est recoloré par une table : brun-ambre #7A4E00 (creux) → ambre #C88A04 → or #F2B705 → jaune chaud #FFD84D
# (crêtes) ; aucun gris. Reflets spéculaires nets #FFF7D6 sur les crêtes, contraste renforcé ; creux profonds ambre.
MIX_DEFS = (
    '<defs><radialGradient id="pgOrM" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFE580"/><stop offset=".45" stop-color="#F7C21C"/>'
    '<stop offset="1" stop-color="#C88A04"/></radialGradient>'
    '<radialGradient id="pgOmbreM" cx=".32" cy=".25" r=".95"><stop offset=".4" stop-color="#7A4E00" stop-opacity="0"/>'
    '<stop offset=".85" stop-color="#7A4E00" stop-opacity=".45"/><stop offset="1" stop-color="#7A4E00" stop-opacity=".7"/></radialGradient>'
    '<filter id="pgMix" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">'
    '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n1"/>'
    '<feDisplacementMap in="SourceGraphic" in2="n1" scale="24" xChannelSelector="R" yChannelSelector="G" result="forme"/>'
    '<feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="2" seed="9" result="n2"/>'
    '<feColorMatrix in="n2" type="luminanceToAlpha" result="relief0"/><feGaussianBlur in="relief0" stdDeviation="2.2" result="relief"/>'
    '<feDiffuseLighting in="relief" surfaceScale="24" diffuseConstant=".95" lighting-color="#fff" result="diff"><feDistantLight azimuth="225" elevation="38"/></feDiffuseLighting>'
    '<feComponentTransfer in="diff" result="or"><feFuncR type="table" tableValues=".478 .784 .949 1 1"/>'
    '<feFuncG type="table" tableValues=".306 .541 .718 .847 .86"/><feFuncB type="table" tableValues="0 .016 .02 .1 .3"/></feComponentTransfer>'
    '<feComposite in="or" in2="forme" operator="in" result="orIn"/>'
    '<feSpecularLighting in="relief" surfaceScale="24" specularConstant="1.2" specularExponent="30" lighting-color="#FFF7D6" result="spec"><feDistantLight azimuth="225" elevation="55"/></feSpecularLighting>'
    '<feComponentTransfer in="spec" result="specN"><feFuncA type="linear" slope="1.6" intercept="-.4"/></feComponentTransfer>'
    '<feComposite in="specN" in2="forme" operator="in" result="specIn"/>'
    '<feColorMatrix in="n2" type="matrix" values="0 0 0 0 .478  0 0 0 0 .306  0 0 0 0 0  -8 0 0 0 3.9" result="creux"/>'
    '<feComposite in="creux" in2="forme" operator="in" result="creuxIn"/>'
    '<feMerge><feMergeNode in="orIn"/><feMergeNode in="creuxIn"/><feMergeNode in="specIn"/></feMerge></filter>'
    '<filter id="pgMixS" x="-20%" y="-20%" width="140%" height="140%">'
    '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="11" result="n1"/>'
    '<feDisplacementMap in="SourceGraphic" in2="n1" scale="24" xChannelSelector="R" yChannelSelector="G"/></filter>'
    '<filter id="pgFlouM" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="9"/></filter></defs>')


def nugget_mix(tr="", detail=True, explain=False):
    s = f'<g transform="{tr}">' + MIX_DEFS
    s += '<ellipse cx="290" cy="372" rx="120" ry="16" fill="#061237" opacity=".5" filter="url(#pgFlouM)"/>'
    if detail:
        s += f'<path d="{REAL_BLOB}" fill="url(#pgOrM)" filter="url(#pgMix)"/>'
        s += f'<path d="{REAL_BLOB}" fill="url(#pgOmbreM)" filter="url(#pgMixS)"/>'  # volume : ambre vers le bas à droite
        s += f'<ellipse cx="{SPX + SPW * .45:.1f}" cy="{SPY + SPW / PHI * .5:.1f}" rx="{SPW * .5:.1f}" ry="{SPW / PHI * .42:.1f}" fill="#FFF7D6" opacity=".28" filter="url(#pgFlouM)"/>'
        A = spiral_arcs(SPIRAL)
        op = [.12, .35, .6, .7, .6, .4, .22, .1]
        s += "".join(f'<path d="{a}" fill="none" stroke="#FFF7D6" stroke-width="1.8" stroke-linecap="round" opacity="{op[k]}"/>' for k, a in enumerate(A))
        for x, y, r in ((220, 214, 8), (352, 226, 6)):  # éclats étoilés discrets
            s += f'<path d="M{x} {y - r} L{x + r * .22} {y - r * .22} {x + r} {y} {x + r * .22} {y + r * .22} {x} {y + r} {x - r * .22} {y + r * .22} {x - r} {y} {x - r * .22} {y - r * .22}Z" fill="#fff" opacity=".95"/>'
    else:  # 48 px et favicon : silhouette bosselée jaune vif + 3 reflets
        s += f'<path d="{REAL_BLOB}" fill="url(#pgOrM)" filter="url(#pgMixS)"/>'
        s += f'<path d="{REAL_BLOB}" fill="url(#pgOmbreM)" filter="url(#pgMixS)"/>'
        s += ('<ellipse cx="228" cy="226" rx="44" ry="24" fill="#FFF7D6" opacity=".85" filter="url(#pgFlouM)"/>'
              '<ellipse cx="336" cy="234" rx="20" ry="10" fill="#FFF7D6" opacity=".8"/><ellipse cx="262" cy="322" rx="24" ry="8" fill="#FFF7D6" opacity=".5"/>')
    if explain:
        s += (f'<rect x="{SPX}" y="{SPY}" width="{SPW}" height="{SPW / PHI:.3f}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>'
              f'<path d="{SPIRAL}" fill="none" stroke="#fff" stroke-width="2.5"/>')
    return s + "</g>"


_D = lambda P: "M" + " L".join(f"{x} {y}" for x, y in P) + "Z"


def bez_path(K, f=lambda p: p):
    """Contour lissé : (point, tangente, poignée) ; petite poignée = angle / arête, grande = lobe arrondi."""
    d = ""
    for i in range(len(K)):
        (p0, t0, k0), (p3, t3, k3) = K[i], K[(i + 1) % len(K)]
        dd, n0, n3 = math.dist(p0, p3), math.hypot(*t0), math.hypot(*t3)
        p1 = (p0[0] + t0[0] / n0 * dd * k0, p0[1] + t0[1] / n0 * dd * k0)
        p2 = (p3[0] - t3[0] / n3 * dd * k3, p3[1] - t3[1] / n3 * dd * k3)
        d += ("M%.2f %.2f" % f(p0) if not i else "") + " C%.2f %.2f %.2f %.2f %.2f %.2f" % (*f(p1), *f(p2), *f(p3))
    return d + "Z"


# Style « objet de jeu » (27.11, retour au dessiné, gamification) : silhouettes compactes (largeur / hauteur ≈ 1,2),
# 3 à 5 lobes inégaux, 1–2 arêtes nettes, une encoche, pas de taille entre deux lobes.
GSHAPES = {
    "G1": [((162, 282), (0.2, -1), .35), ((188, 206), (1, -0.7), .35), ((250, 176), (1, 0), .3), ((300, 196), (1, 0.6), .15),
           ((334, 186), (1, -0.1), .3), ((384, 224), (0.3, 1), .35), ((372, 266), (-0.6, 0.8), .08), ((390, 306), (0, 1), .35),
           ((350, 358), (-1, 0.4), .35), ((270, 366), (-1, 0), .3), ((196, 350), (-1, -0.3), .05), ((170, 330), (-0.3, -1), .25)],
    "G2": [((166, 270), (0.1, -1), .35), ((206, 196), (1, -0.6), .35), ((268, 178), (1, 0.1), .35), ((330, 182), (1, -0.3), .08),
           ((372, 198), (0.5, 1), .1), ((392, 262), (0, 1), .35), ((372, 322), (-0.6, 1), .3), ((318, 360), (-1, 0.2), .3),
           ((282, 348), (-1, -0.4), .08), ((236, 366), (-1, 0.1), .3), ((184, 340), (-0.6, -1), .35)],
    "G3": [((160, 262), (0.3, -1), .3), ((194, 210), (1, -0.5), .3), ((232, 206), (1, 0.2), .08), ((262, 176), (1, -0.2), .3),
           ((318, 186), (1, 0.4), .3), ((356, 200), (1, 0.2), .08), ((390, 240), (0.2, 1), .35), ((378, 296), (-0.3, 1), .1),
           ((394, 330), (-0.5, 1), .25), ((330, 364), (-1, 0), .35), ((258, 350), (-1, -0.2), .08), ((204, 360), (-1, 0.1), .3),
           ((166, 318), (-0.3, -1), .3)],
}
def _golden(K):
    """27.11 (enseignant : retrouver φ dans G1) : contour normalisé sur le rectangle d'or RW × RH (boîte d'encombrement
    mesurée sur les courbes ; une affinité envoie les courbes de Bézier sur des courbes de Bézier)."""
    pts_ = []
    for i in range(len(K)):
        (p0, t0, k0), (p3, t3, k3) = K[i], K[(i + 1) % len(K)]
        dd, n0, n3 = math.dist(p0, p3), math.hypot(*t0), math.hypot(*t3)
        p1 = (p0[0] + t0[0] / n0 * dd * k0, p0[1] + t0[1] / n0 * dd * k0)
        p2 = (p3[0] - t3[0] / n3 * dd * k3, p3[1] - t3[1] / n3 * dd * k3)
        pts_ += [tuple((1 - t) ** 3 * p0[j] + 3 * (1 - t) ** 2 * t * p1[j] + 3 * (1 - t) * t * t * p2[j] + t ** 3 * p3[j] for j in (0, 1)) for t in [u / 300 for u in range(301)]]
    x0, x1 = min(p[0] for p in pts_), max(p[0] for p in pts_)
    y0, y1 = min(p[1] for p in pts_), max(p[1] for p in pts_)
    return lambda p: (RX + (p[0] - x0) / (x1 - x0) * RW, RY + (p[1] - y0) / (y1 - y0) * RH)


for _k, _v in GSHAPES.items():
    SHAPES[_k] = bez_path(_v, _golden(_v))


def nugget(tr="", sparkle=True, outline="#5A3A00", explain=False, shape=None):
    NUG = (SHAPES[shape] if isinstance(SHAPES[shape], str) else _D(SHAPES[shape])) if shape else globals()["NUG"]
    cid = "pgClip" + (shape or "")
    s = f'<g transform="{tr}">' + DEFS + f'<defs><clipPath id="{cid}"><path d="{NUG}"/></clipPath></defs>'
    if shape:  # pointes émoussées : contour épais à joints ronds, puis le métal
        s += f'<path d="{NUG}" fill="none" stroke="{outline}" stroke-width="16" stroke-linejoin="round"/>'
        s += f'<path d="{NUG}" fill="url(#pgOr)" stroke="url(#pgOr)" stroke-width="8" stroke-linejoin="round"/>'
        s += f'<g clip-path="url(#{cid})">'
        for q in (((160, 300), (214, 352), (250, 300)), ((372, 266), (394, 300), (340, 300)), ((296, 324), (322, 352), (300, 300))):
            s += f'<polygon points="{_P(q)}" fill="#3E2400" opacity=".35"/>'  # creux martelés le long des encoches
        for x, y, r in ((262, 316, 3), (318, 230, 2.5), (356, 300, 3), (214, 286, 2.5), (290, 344, 2)):
            s += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#3E2400" opacity=".6"/>'  # piqûres
        s += "</g>"
    s += '<ellipse cx="292" cy="364" rx="124" ry="16" fill="#061237" opacity=".5" filter="url(#pgFlou)"/>'  # ombre portée en bas à droite
    if not shape:
        s += f'<path d="{NUG}" fill="url(#pgOr)"/>'
    s += f'<g clip-path="url(#{cid})">'
    s += "".join(f'<polygon points="{_P(q)}" fill="#4A2C00" opacity=".38"/>' for q in _DARK)
    s += "".join(f'<polygon points="{_P(q)}" fill="#FFF3B8" opacity=".32"/>' for q in _LIGHT)
    s += "".join(f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="#FFF6CC" stroke-width="2.2" opacity=".75"/>' for a, b in _RIDGES)
    for q in _DENTS:
        s += f'<polygon points="{_P(q)}" fill="#3E2400" opacity=".6"/><line x1="{q[-1][0]}" y1="{q[-1][1]}" x2="{q[-2][0]}" y2="{q[-2][1]}" stroke="#FFE68A" stroke-width="2" opacity=".8"/>'
    s += f'<path d="{NUG}" transform="translate(-4 -6)" fill="none" stroke="#FFE08A" stroke-width="3.5" opacity=".6"/>'  # contre-jour, bord bas
    # reflet spéculaire principal (tache claire floue) où se fond la spirale d'or
    s += f'<ellipse cx="{SPX + SPW * .45:.1f}" cy="{SPY + SPW / PHI * .5:.1f}" rx="{SPW * .5:.1f}" ry="{SPW / PHI * .42:.1f}" fill="#FFFBE6" opacity=".55" filter="url(#pgFlou3)"/>'
    s += "</g>"
    if not shape:
        s += f'<path d="{NUG}" fill="none" stroke="{outline}" stroke-width="5" stroke-linejoin="round"/>'
    # spirale d'or : fine, opacité qui monte puis redescend le long du tracé (on la devine dans le reflet)
    A = spiral_arcs(SPIRAL)
    op = [.12, .4, .7, .85, .75, .55, .35, .15]
    s += "".join(f'<path d="{a}" fill="none" stroke="#FFF8D8" stroke-width="1.9" stroke-linecap="round" opacity="{op[k % len(op)]}"/>' for k, a in enumerate(A))
    if sparkle:  # éclats : petits, presque blancs, nets
        for x, y, r in ((214, 222, 7), (350, 220, 6), (236, 300, 4), (388, 276, 4)):
            s += f'<path d="M{x} {y - r} L{x + r * .25} {y - r * .25} {x + r} {y} {x + r * .25} {y + r * .25} {x} {y + r} {x - r * .25} {y + r * .25} {x - r} {y} {x - r * .25} {y - r * .25}Z" fill="#fff" opacity=".95"/>'
    if explain and shape in GSHAPES:  # φ : la boîte de la pépite (rectangle d'or) et la spirale du reflet
        s += (f'<rect x="{RX}" y="{RY}" width="{RW:.3f}" height="{RH}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 7"/>'
              + f'<path d="{SPIRAL}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/>'
              + "".join(f'<rect x="{a:.2f}" y="{b:.2f}" width="{c:.2f}" height="{c:.2f}" fill="none" stroke="#1d2b4f" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>' for a, b, c in SQUARES[:5]))
    elif explain and shape:  # φ : le rectangle d'or du reflet
        s += (f'<rect x="{SPX}" y="{SPY}" width="{SPW}" height="{SPW / PHI:.3f}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="7 5"/>'
              + f'<path d="{SPIRAL}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/>'
              + "".join(f'<rect x="{a:.2f}" y="{b:.2f}" width="{c:.2f}" height="{c:.2f}" fill="none" stroke="#1d2b4f" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>' for a, b, c in SQUARES[:5]))
    elif explain:
        s += (f'<rect x="{RX}" y="{RY}" width="{RW:.3f}" height="{RH}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 7"/>'
              + f'<path d="{SPIRAL}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/>'
              + "".join(f'<rect x="{a:.2f}" y="{b:.2f}" width="{c:.2f}" height="{c:.2f}" fill="none" stroke="#1d2b4f" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>' for a, b, c in SQUARES[:5]))
    return s + "</g>"


def two(x, y, h, color, w=None):
    """« 2 » tracé, coin supérieur gauche (x, y), hauteur h."""
    k = h / 90
    w = w or 16 * k * 1.15
    return (f'<path transform="translate({x} {y}) scale({k})" d="M6 24 C6 4 54 4 54 26 C54 44 22 58 5 86 L58 86" '
            f'fill="none" stroke="{color}" stroke-width="{w / k}" stroke-linecap="round" stroke-linejoin="round"/>')


def grid(color="#fff", op=".12", step=42.67):
    return (f'<defs><pattern id="pgGrille" width="{step}" height="{step}" patternUnits="userSpaceOnUse"><path d="M{step} 0H0V{step}" '
            f'fill="none" stroke="{color}" stroke-opacity="{op}" stroke-width="2"/></pattern></defs>')


def svg(inner, bg=True, rx=0):
    b = (f'{grid()}<rect width="512" height="512" rx="{rx}" fill="{BLUE}"/><rect width="512" height="512" rx="{rx}" fill="url(#pgGrille)"/>'
         if bg else "")
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">{b}{inner}</svg>'


# Contenu de chaque variante (sans fond), dans le cadre 512, centré pour tenir dans la zone sûre une fois réduit.
def tile(cx, cy, size, rot=8, grid=True):
    """² sur un bout de papier quadrillé (idée de l'enseignant, 27.11) : la pépite = le côté brillant, le ² = le côté
    scolaire. Carré arrondi crème, petits carreaux bleu clair, marge rouge discrète, ² à l'encre bleue de l'app."""
    x, y, c = cx - size / 2, cy - size / 2, size / 6
    g = "".join(f'<line x1="{x + i * c:.1f}" y1="{y:.1f}" x2="{x + i * c:.1f}" y2="{y + size:.1f}"/>' for i in range(1, 6))
    g += "".join(f'<line x1="{x:.1f}" y1="{y + i * c:.1f}" x2="{x + size:.1f}" y2="{y + i * c:.1f}"/>' for i in range(1, 6))
    return (f'<g transform="rotate({rot} {cx} {cy})"><rect x="{x + 4:.1f}" y="{y + 7:.1f}" width="{size}" height="{size}" rx="{size * .16:.1f}" fill="#061237" opacity=".3"/>'
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{size}" height="{size}" rx="{size * .16:.1f}" fill="#FFFDF5"/>'
            + (f'<g stroke="#B5C9F3" stroke-width="1.6">{g}</g>' if grid else "")
            + (f'<line x1="{x + c * 1.1:.1f}" y1="{y:.1f}" x2="{x + c * 1.1:.1f}" y2="{y + size:.1f}" stroke="#E0565B" stroke-width="2" opacity=".7"/>' if grid else "")
            + two(cx - size * .21, cy - size * .34, size * .64, BLUE, w=size * .16) + "</g>")


def content_A():
    return nugget("translate(232 314) scale(1.5) translate(-271 -270)") + tile(376, 128, 116)


def content_A_fav():
    """Favicon (16–32 px) : carré blanc sans quadrillage, plus grand, ² bien lisible."""
    return nugget("translate(222 318) scale(1.3) translate(-271 -270)", sparkle=False) + tile(372, 138, 170, rot=6, grid=False)


def content_B():
    card = ('<g transform="rotate(-6 256 268)"><rect x="106" y="118" width="300" height="300" rx="56" fill="#fff"/>'
            '<g stroke="#2457d6" stroke-opacity=".16" stroke-width="3">'
            + "".join(f'<line x1="{x}" y1="130" x2="{x}" y2="406"/>' for x in (166, 226, 286, 346))
            + "".join(f'<line x1="118" y1="{y}" x2="394" y2="{y}"/>' for y in (178, 238, 298, 358)) + "</g>"
            + nugget("translate(256 268) scale(.78) translate(-271 -270)") + "</g>")
    return card + two(396, 70, 86, GOLD)


def content_C():
    return ('<text x="96" y="410" font-family="Bricolage Grotesque" font-weight="800" font-size="380" fill="#fff">P</text>'
            + nugget("translate(372 158) scale(.5) translate(-271 -270)", sparkle=False, outline="#6b4a00")
            + two(352, 124, 62, "#3a2a00", w=13))


VARIANTS = {"A": ("logo_A_pepite", content_A, "Pépite d'or + ² en exposant"),
            "B": ("logo_B_carre", content_B, "Pépite dans un carré arrondi (« au carré »)"),
            "C": ("logo_C_typo", content_C, "Typographique : P + ² en pépite")}

WORDMARK_C = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 160" width="560" height="160">'
              '<text x="8" y="128" font-family="Bricolage Grotesque" font-weight="800" font-size="128" fill="#2457d6">Pépite</text>'
              + nugget("translate(486 52) scale(.3) translate(-271 -270)", sparkle=False, outline="#6b4a00")
              + two(474, 34, 34, "#3a2a00", w=7) + "</svg>")


def icon_any(c):
    return svg(c(), rx=112)


def icon_mask(c):
    return svg(f'<g transform="translate(256 256) scale(.8) translate(-256 -256)">{c()}</g>')


FONT = (ROOT / "docs/vendor/fonts/bricolage-var.woff2").as_uri()
CSS = f"@font-face{{font-family:'Bricolage Grotesque';font-weight:700 800;src:url({FONT}) format('woff2')}}"


def shot(html, w, h, out):
    d = HERE / "_tmp"; d.mkdir(exist_ok=True)  # Chromium (snap) ne voit pas /tmp
    if True:
        p = d / "p.html"
        p.write_text(f'<!doctype html><meta charset="utf-8"><style>{CSS}html,body{{margin:0;background:transparent}}svg{{display:block}}</style>{html}')
        subprocess.run(["nice", "timeout", "-k", "5", "60", "chromium", "--headless", "--disable-gpu", "--no-sandbox",
                        "--allow-file-access-from-files", "--hide-scrollbars", "--default-background-color=00000000",
                        "--virtual-time-budget=3000", f"--window-size={max(w, 500)},{h}", f"--screenshot={out}", p.as_uri()],
                       check=True, capture_output=True)
    if w < 500:
        Image.open(out).crop((0, 0, w, h)).save(out)


def render(svgtext, sizes, prefix):
    """SVG rendu à 1024 px puis réduit (antialiasing propre aux petites tailles)."""
    big = HERE / "_tmp" / "big.png"; big.parent.mkdir(exist_ok=True)
    shot(svgtext.replace('width="512" height="512"', 'width="1024" height="1024"'), 1024, 1024, big)
    im = Image.open(big).convert("RGBA")
    for s, out in sizes:
        im.resize((s, s), Image.LANCZOS).save(out)


# ============================================================================================================
# Variante R6 (30.11, référence VALIDÉE par l'enseignant le 29.11 : ~/Projets/5min2maths-presentation/pepite2/ref6.svg)
# Pépite plate à grandes facettes, tons chauds orange #F59E0B → jaune #FFD84D, reflets clairs, étincelles en étoile.
# Maths cachées, VRAIES (ref6 étirait sa spirale de 10 % : corrigé) :
#  - la pépite tient exactement dans un rectangle d'or 324 × 324/φ (≈ 200,243), coin (96 ; 158,878) dans le cadre 512 :
#    les points de ref6 sont recalés en hauteur (affinité verticale de rapport 200,243 / 182 autour de y = 259), le dessin
#    reste le même, mais l'étirement est désormais DANS les points et non plus appliqué à la spirale ;
#  - la spirale du reflet est LA spirale d'or de ce rectangle (carrés retirés successivement), non déformée ; on n'en
#    montre que la fin (à partir du 4e carré, rayon 47,3) : son œil tombe dans le grand reflet du haut, à gauche.
R6_W = 324.0
R6_H = R6_W / PHI
R6_SY = R6_H / 182.0
R6_X, R6_Y = 96.0, 259 - 91 * R6_SY
_Y6 = lambda y: 259 + (y - 259) * R6_SY


def _r6(s):
    """Recale les couples « x,y » de ref6 (coordonnées d'origine, avant étirement) dans le dessin final."""
    import re as _re
    return _re.sub(r"(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)", lambda m: f"{float(m.group(1)):g},{_Y6(float(m.group(2))):.1f}", s)


R6_OUT = _r6("96,300 120,236 170,200 236,186 262,168 330,178 384,206 420,250 414,300 380,334 300,350 214,346 150,336")
# facettes (points ref6) et dégradés (haut clair → bas orange brûlé)
R6_FACETS = [("170,200 236,186 262,168 330,178 300,232 206,242", "#FFE27A", "#FFC21A", (0, 0, 1, 1)),
             ("330,178 384,206 420,250 360,258 300,232", "#FFD84D", "#F59E0B", (0, 0, 1, 1)),
             ("96,300 120,236 170,200 206,242 160,292", "#FFC21A", "#F59E0B", (0, 0, 1, 1)),
             ("206,242 300,232 360,258 332,302 238,302", "#FFE58A", "#FFB300", (0, 0, .6, 1)),
             ("360,258 420,250 414,300 380,334 332,302", "#F59E0B", "#E07B00", (0, 0, 1, 1)),
             ("160,292 206,242 238,302 214,346 150,336 96,300", "#F7A600", "#E07B00", (1, 0, 0, 1)),
             ("238,302 332,302 380,334 300,350 214,346", "#E8890A", "#C96A00", (0, 0, 0, 1))]
# reflets (30.11 : plus francs que ref6 : plus blancs et plus opaques)
R6_GLOSS = [("M224,208 C238,205 250,198 262,190 C282,180 300,182 318,186 L312,198 C292,196 278,198 262,206 C252,213 242,218 228,221Z", "#FFFBE6", .95),
            ("M338,196 C356,206 372,222 392,240 L380,246 C364,230 350,218 332,210Z", "#FFFBE6", .85),
            ("M222,262 C250,256 286,258 320,266 C300,278 262,280 230,276Z", "#FFF4BF", .7),
            ("M118,262 C128,246 140,236 156,224 L162,232 C148,244 138,254 130,270Z", "#FFFBE6", .85)]
# étincelles en étoile posées sur les arêtes (x, y ref6, rayon long)
R6_SPARKS = [(262, 170, 30), (368, 232, 22), (206, 330, 18)]


def r6_spiral(n=12):
    """Spirale d'or du rectangle de la pépite, tournée d'un demi-tour (œil en haut à gauche, dans le reflet) : arcs séparés
    [(k, « M … A … »)] et carrés [(x, y, côté)] dans le cadre 512."""
    d, sq = spiral(R6_X, R6_Y, R6_W, n=n)
    cx, cy = 2 * R6_X + R6_W, 2 * R6_Y + R6_H  # demi-tour autour du centre : (x, y) → (cx − x, cy − y), sens de parcours conservé
    import re as _re
    rot = lambda s: _re.sub(r"(-?\d+\.\d+) (-?\d+\.\d+)$", lambda m: f"{cx - float(m.group(1)):.2f} {cy - float(m.group(2)):.2f}", s)
    arcs = []
    for k, a in enumerate(spiral_arcs(d)):
        mv, ar = a.split(" A")
        x, y = map(float, mv[1:].split())
        arcs.append((k, f"M{cx - x:.2f} {cy - y:.2f} A{rot(ar)}"))
    return arcs, [(cx - x - s, cy - y - s, s) for x, y, s in sq]


R6_ARCS, R6_SQ = r6_spiral()


def _star(x, y, r):
    """Étincelle en étoile (starburst) : 6 rayons longs, 6 courts, point central ; 2 tracés."""
    L = " ".join(f"M{x} {y}l{r * math.cos(a * math.pi / 3):.1f} {r * math.sin(a * math.pi / 3):.1f}" for a in range(6))
    S = " ".join(f"M{x} {y}l{r * .55 * math.cos((a + .5) * math.pi / 3):.1f} {r * .55 * math.sin((a + .5) * math.pi / 3):.1f}" for a in range(6))
    return (f'<path d="{L}" stroke-width="2.2"/><path d="{S}" stroke-width="1.4"/><circle cx="{x}" cy="{y}" r="{r * .16:.1f}" stroke="none"/>')


def nugget_r6(pre="pg6", spiral_=True, sparks=True, shadow=True, gloss=True, edge=True):
    """Pépite R6 détaillée (cadre 512) ; ids préfixés (pre) pour pouvoir en mettre deux dans une page."""
    gr = "".join(f'<linearGradient id="{pre}{i}" x1="{v[0]}" y1="{v[1]}" x2="{v[2]}" y2="{v[3]}"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
                 for i, (_, a, b, v) in enumerate(R6_FACETS))
    s = f'<defs>{gr}<clipPath id="{pre}c"><polygon points="{R6_OUT}"/></clipPath></defs>'
    if shadow:
        s += '<ellipse cx="262" cy="382" rx="150" ry="15" fill="#000" opacity=".11"/>'
    s += f'<g clip-path="url(#{pre}c)">' + "".join(f'<polygon points="{_r6(p)}" fill="url(#{pre}{i})"/>' for i, (p, *_) in enumerate(R6_FACETS))
    if gloss:
        s += "".join(f'<path d="{_r6(d)}" fill="{c}" opacity="{o}"/>' for d, c, o in R6_GLOSS)
    if spiral_:  # la fin de la spirale d'or (4e carré et suivants) ; le 4e arc, plus pâle, est coupé au contour
        op = {3: .5, 4: .75, 5: .9, 6: .95, 7: .9, 8: .75, 9: .6, 10: .45}
        s += "".join(f'<path d="{a}" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="{op[k]}"/>' for k, a in R6_ARCS if k in op)
    s += "</g>"
    if edge:
        s += f'<polygon points="{R6_OUT}" fill="none" stroke="#C96A00" stroke-width="1.5" stroke-linejoin="round" opacity=".6"/>'
    if sparks:
        s += '<g data-spk="" fill="#fff" stroke="#fff" stroke-linecap="round" opacity=".95">' + "".join(_star(x, round(_Y6(y), 1), r) for x, y, r in R6_SPARKS) + "</g>"
    return s


def nugget_r6_simple(ic=False):
    """Version simplifiée pour 16–32 px (favicon, mini-pépite NUG_IC) : 4 facettes en aplats, sans id ni dégradé (répétable
    dans une page), un reflet, contour brun plus épais (lisible sur fond blanc comme sur fond sombre), sans étincelles."""
    F = [("96,300 120,236 170,200 236,186 262,168 330,178 300,232 206,242 160,292", "#FFC82E"),  # haut + gauche
         ("330,178 384,206 420,250 360,258 300,232", "#FFB21A"),
         ("206,242 300,232 360,258 332,302 238,302", "#FFDB5C"),
         ("360,258 420,250 414,300 380,334 332,302 238,302 160,292", "#F59E0B"),
         ("96,300 160,292 238,302 332,302 380,334 300,350 214,346 150,336", "#D97706")]
    s = "".join(f'<polygon points="{_r6(p)}" fill="{c}"/>' for p, c in F)
    s += f'<path d="{_r6("M168,222 C206,206 240,206 262,192 C284,180 304,182 320,186 L314,202 C290,198 270,204 256,212 C230,226 200,226 176,238Z")}" fill="#FFF8DC" opacity=".95"/>'
    s += f'<polygon points="{R6_OUT}" fill="none" stroke="#9A4A00" stroke-width="{14 if ic else 10}" stroke-linejoin="round"/>'
    return s


R6_BG, R6_RING = "#fff4cc", "#F2B705"


# 30.11 (retour de l'enseignant : le ² manque) : « ² » tracé (two()) en exposant en haut à droite de la pépite, dans le
# disque ; la pépite (géométrie φ et spirale intactes) est réduite à 88 % et décalée en bas à gauche pour lui faire place.
# Trois couleurs proposées : brun (par défaut, le plus lisible sur le crème), or cerné de brun, bleu de l'app.
R6_SQ_STYLES = {"brun": ("#6B3E00", None), "or": ("#F2B705", "#7A4300"), "bleu": (BLUE, None)}
R6_SQ_DEFAUT = "bleu"  # 30.11 : choix de l'enseignant (² bleu de l'app)


def r6_sq(style=R6_SQ_DEFAUT):
    c, cerne = R6_SQ_STYLES[style]
    # 01.12 (choix de l'enseignant, variante « G » poussée à droite) : ² plus petit (h 100), détaché de la pépite et
    # entièrement dans le disque (bord du trait à 225,5 du centre, liseré d'or intérieur à 232,8) ; pépite inchangée.
    s = two(358, 96, 100, cerne, w=36) if cerne else ""
    return s + two(358, 96, 100, c, w=27)


def r6_inner(sq=R6_SQ_DEFAUT):
    """Contenu du disque (cadre 512) : pépite, et ² si sq (None = pépite seule, centrée)."""
    if not sq:
        return nugget_r6()
    return f'<g transform="translate(236 284) scale(.88) translate(-258 -262)">{nugget_r6()}</g>' + r6_sq(sq)


def r6_icon(bg="disc", sq=R6_SQ_DEFAUT):
    """Icône 512 : « disc » = disque crème cerclé d'or sur fond transparent (ref6, comme l'écran d'ouverture) ;
    « mask » = fond crème plein, cercle d'or et dessin dans la zone sûre (cercle de rayon 204,8) ; « bleu » = carré arrondi bleu (ref6_bleu)."""
    inner = r6_inner(sq)
    if bg == "bleu":
        return svg(f'<rect width="512" height="512" rx="110" fill="{BLUE}"/>' + inner, bg=False)
    disc = f'<circle cx="256" cy="256" r="240" fill="{R6_BG}" stroke="{R6_RING}" stroke-width="14.4"/>'
    if bg == "mask":  # tout le disque réduit à 196/240 : cercle de rayon 196 (bord extérieur 202 < 204,8)
        return svg(f'<rect width="512" height="512" fill="{R6_BG}"/><g transform="translate(256 256) scale(.8167) translate(-256 -256)">{disc}{inner}</g>', bg=False)
    return svg(disc + inner, bg=False)


def r6_explain():
    """Planche : rectangle d'or, carrés et spirale complète (vérification visuelle de φ)."""
    sq = "".join(f'<rect x="{a:.2f}" y="{b:.2f}" width="{c:.2f}" height="{c:.2f}" fill="none" stroke="#1d2b4f" stroke-width="1.2" stroke-dasharray="4 3" opacity=".7"/>' for a, b, c in R6_SQ[:7])
    full = "".join(f'<path d="{a}" fill="none" stroke="#2457d6" stroke-width="2.4"/>' for _, a in R6_ARCS)
    return (nugget_r6(pre="pgx") + f'<rect x="{R6_X}" y="{R6_Y:.3f}" width="{R6_W}" height="{R6_H:.3f}" fill="none" stroke="#2457d6" stroke-width="2.5" stroke-dasharray="9 7"/>' + sq + full)


def r6_fav_sq():
    """Essai de favicon avec ² (16–32 px) : pépite simplifiée en bas à gauche, ² brun épais en haut à droite."""
    return (f'<g transform="translate(222 300) scale(1.2) translate(-258 -262)">{nugget_r6_simple()}</g>' + two(352, 40, 190, "#6B3E00", w=56))


def main_r6():
    pwa = ROOT / "src/pwa"
    big, fav = r6_icon("disc"), svg(nugget_r6_simple(), bg=False).replace('viewBox="0 0 512 512"', 'viewBox="88 89 340 340"')
    (HERE / "logo_R6.svg").write_text(big + "\n")
    (HERE / "logo_R6_maskable.svg").write_text(r6_icon("mask") + "\n")
    (HERE / "logo_R6_bleu.svg").write_text(r6_icon("bleu") + "\n")
    for k in R6_SQ_STYLES:  # propositions de placement du ² (planche)
        (HERE / f"logo_R6_sq_{k}.svg").write_text(r6_icon("disc", k) + "\n")
        (HERE / f"logo_R6_sq_{k}_maskable.svg").write_text(r6_icon("mask", k) + "\n")
    (HERE / "logo_R6_sans_sq.svg").write_text(r6_icon("disc", None) + "\n")
    (HERE / "logo_R6_favicon_sq.svg").write_text(svg(r6_fav_sq(), bg=False) + "\n")
    (HERE / "logo_R6_favicon.svg").write_text(fav + "\n")
    (HERE / "logo_R6_phi.svg").write_text(svg(r6_explain(), bg=False) + "\n")
    render(big, [(512, pwa / "icon-512.png"), (192, pwa / "icon-192.png")], "any")
    render(r6_icon("mask"), [(512, pwa / "icon-maskable-512.png"), (192, pwa / "icon-maskable-192.png"), (180, pwa / "apple-touch-icon.png")], "mask")
    render(fav.replace('viewBox="88 89 340 340"', 'viewBox="88 89 340 340"'), [(32, pwa / "favicon-32.png")], "fav")
    (pwa / "favicon.svg").write_text(fav + "\n")
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">'
    # en-tête : pépite seule, sans étincelles fines ni spirale (illisibles à 34 px), cadrée sur la pépite (rapport 1,52)
    mark = svg(nugget_r6(pre="pgm", spiral_=False, sparks=False, shadow=False), bg=False).replace(
        head, '<svg class="logo-mark logo-nug" viewBox="92 150 332 218" aria-hidden="true" focusable="false">')
    nug = svg(nugget_r6(pre="pgn"), bg=False).replace(head, '<svg viewBox="0 0 512 512">')
    ic = svg(nugget_r6_simple(ic=True), bg=False).replace(head, '<svg class="nug-ic" viewBox="86 150 344 218" aria-hidden="true" focusable="false">')
    phi = '{ x: %s, y: %.3f, w: %s, h: %.3f, ou: "pepite" }' % (R6_X, R6_Y, R6_W, R6_H)
    import re
    cur = ROOT / "src/curriculum.js"
    t = cur.read_text()
    t = re.sub(r"^/\* Logo \(27\.11\).*$", "/* Logo (27.11) : icône en miniature dans l'en-tête (LOGO_MARK) et pépite seule (LOGO_NUGGET), SVG en ligne, décoratifs. Lignes générées par tools/logo/gen_logos.py (variante R6, 30.11 : référence ref6 validée par l'enseignant). */", t, count=1, flags=re.M)
    # 30.11 (enseignant : continuité avec l'écran de lancement d'Android, qui montre l'icône avec le ²) : le ² seul, cadre 512
    # de l'icône, posé par-dessus la pépite dans l'écran d'ouverture (showSplash).
    sq2 = '<svg class="splash-sq2" viewBox="0 0 512 512" aria-hidden="true" focusable="false">' + r6_sq() + '</svg>'
    if "const LOGO_SQ2 = " not in t:
        t = re.sub(r"^(const LOGO_NUGGET = '.*';)$", lambda m: m.group(1) + "\nconst LOGO_SQ2 = '';", t, count=1, flags=re.M)
    for k, v in (("LOGO_MARK", mark), ("LOGO_NUGGET", nug), ("NUG_IC", ic), ("LOGO_SQ2", sq2)):
        t, n = re.subn(r"^const " + k + r" = '.*';$", lambda m: "const " + k + " = '" + v + "';", t, count=1, flags=re.M)
        assert n == 1, k + " introuvable dans src/curriculum.js"
    t, n = re.subn(r"^const LOGO_PHI = .*;$", lambda m: "const LOGO_PHI = " + phi + ";", t, count=1, flags=re.M)
    assert n == 1
    cur.write_text(t)
    print("ok logos R6 ; LOGO_MARK %d, LOGO_NUGGET %d, NUG_IC %d caractères" % (len(mark), len(nug), len(ic)))


SIL_DEFAUT = "A3"
G_DEFAUT = "G1"


def main():
    choice = (sys.argv[1] if len(sys.argv) > 1 else "A").upper()
    if choice == "R6":  # 30.11 : référence ref6 validée (voir plus haut) ; ne régénère pas l'ancienne planche
        return main_r6()
    for k, (name, c, _) in VARIANTS.items():
        (HERE / f"{name}.svg").write_text(icon_any(c) + "\n")
        (HERE / f"{name}_maskable.svg").write_text(icon_mask(c) + "\n")
    (HERE / "logo_C_wordmark.svg").write_text(WORDMARK_C + "\n")
    # Planche : en grand, en icônes 48 px sur un faux écran d'accueil (masque rond d'Android), en-tête de l'app à 360 px.
    big = "".join(f'<figure><div class="big">{icon_any(c)}</div><figcaption><b>{k}</b> · {t}</figcaption></figure>'
                  for k, (n, c, t) in VARIANTS.items())
    apps = ['<i style="background:#e0565b"></i>', '<i style="background:#34a853"></i>', '<i style="background:#fbbc04"></i>',
            '<i style="background:#7e57c2"></i>', '<i style="background:#00897b"></i>']
    phones = ""
    for k, (n, c, t) in VARIANTS.items():
        ico = f'<span class="ic">{icon_mask(c)}</span>'
        cells = [f'<div class="app">{a}<small>App</small></div>' for a in apps[:3]]
        cells.insert(1, f'<div class="app">{ico}<small>Pépite²</small></div>')
        cells += [f'<div class="app">{a}<small>App</small></div>' for a in apps[3:]]
        phones += f'<div class="phone"><div class="wall">{"".join(cells)}</div><p>{k} · 48 px</p><div class="tiny"><span>{icon_any(content_A_fav if k == "A" else c)}</span><span>{icon_any(content_A_fav if k == "A" else c)}</span> favicon 32 / 16 px</div></div>'
    heads = ""
    for k, (n, c, t) in VARIANTS.items():
        mark = (f'<span class="mk mkA">{icon_any(content_A_fav)}</span>' if k == "A" else f'<span class="mk mkG">{svg(nugget(shape=G_DEFAUT, sparkle=False), bg=False).replace('viewBox="0 0 512 512"', 'viewBox="132 180 282 186"')}</span>' if k in "AB" else "")
        name = ("Pépite²" if k != "C" else
                f'Pépite<span class="mk2">{svg(nugget("translate(256 268) scale(1.3) translate(-271 -270)", sparkle=False, outline="#6b4a00") + two(214, 186, 160, "#3a2a00", w=24), bg=False)}</span>')
        heads += (f'<div><div class="head"><div class="brand">{mark}<b>{name}</b></div><span class="chip">🔥 <b>5</b> j</span>'
                  f'<span class="cl">11e</span><span>⚙️</span></div><p class="cap">{k} · en-tête à 360 px{" (pépite " + G_DEFAUT + ", choisi)" if k == "B" else ""}</p></div>')
    zoom = (f'<figure><div class="zoom">{icon_any(content_A)}</div><figcaption>A à 512 px : le reflet est une spirale d\'or</figcaption></figure>'
            f'<figure><div class="zoom">{svg(nugget("translate(232 314) scale(1.5) translate(-271 -270)", explain=True) + tile(376, 128, 116), rx=112)}</div>'
            f'<figcaption>Explication : rectangle d\'or {str(round(RW, 1)).replace(".", ",")} × {RH:.0f} (rapport φ ≈ 1,618) et carrés de la spirale</figcaption></figure>'
            f'<figure><div class="zoom2">{icon_any(content_C)}</div><figcaption>C : la même pépite porte le ²</figcaption></figure>')
    def cA(k, explain=False):
        return lambda: nugget("translate(236 300) scale(1.45) translate(-271 -270)", shape=k, explain=explain) + tile(378, 126, 116)
    cAf = lambda k: (lambda: nugget("translate(226 318) scale(1.36) translate(-271 -270)", sparkle=False, shape=k) + tile(372, 138, 170, rot=6, grid=False))
    cR = lambda: nugget_real("translate(240 300) scale(1.42) translate(-271 -270)") + tile(380, 122, 116)
    cRs = lambda: nugget_real("translate(232 318) scale(1.36) translate(-271 -270)", detail=False) + tile(372, 138, 170, rot=6, grid=False)
    cRx = lambda: nugget_real("translate(240 300) scale(1.42) translate(-271 -270)", explain=True) + tile(380, 122, 116)
    cM = lambda: nugget_mix("translate(240 300) scale(1.42) translate(-271 -270)") + tile(380, 122, 116)
    cMs = lambda: nugget_mix("translate(232 318) scale(1.36) translate(-271 -270)", detail=False) + tile(372, 138, 170, rot=6, grid=False)
    mixhead = (f'<div class="head"><div class="brand"><span class="mk mkA">{icon_any(cMs)}</span><b>Pépite²</b></div><span class="chip">🔥 <b>5</b> j</span>'
               f'<span class="cl">11e</span><span>⚙️</span></div>')
    sil = "".join(f'<figure><div class="big">{icon_any(cA(k))}</div><div class="m48">{icon_mask(cA(k))}<span class="fv">{icon_any(cAf(k))}</span></div>'
                  f'<figcaption><b>{k}</b>{" (par défaut)" if k == G_DEFAUT else ""}</figcaption></figure>' for k in GSHAPES)
    sil += f'<figure><div class="big">{icon_any(cA(G_DEFAUT, True))}</div><figcaption>φ dans {G_DEFAUT} : la pépite tient dans un rectangle d\'or ; spirale d\'or dans le reflet</figcaption></figure>'
    planche = f"""<style>
body{{font-family:'Bricolage Grotesque',sans-serif;background:#fbfcfe;padding:24px;width:1452px;color:#1d2b4f}}
h1{{margin:0 0 6px;font-size:34px}} h1 small{{font-size:18px;color:#5b6687;font-weight:700}}
.row{{display:flex;gap:28px;margin:18px 0}} figure{{margin:0;text-align:center}} .big svg{{width:300px;height:300px;filter:drop-shadow(0 6px 14px #0002)}} .zoom svg{{width:460px;height:460px}} .m48 svg{{width:48px;height:48px;border-radius:50%;margin-top:8px}} .fv svg{{width:32px;height:32px;border-radius:6px;margin-left:10px}} .s96 svg{{width:96px;height:96px;margin-right:10px}} .m48{{display:flex;align-items:center}} .zoom2 svg{{width:420px;height:420px}}
figcaption{{margin-top:8px;font-size:20px}}
.phone{{width:300px;border-radius:30px;background:linear-gradient(160deg,#1b3d8f,#5b2a86);padding:26px 18px 14px;color:#fff;text-align:center}}
.wall{{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 8px}} .app{{display:grid;justify-items:center;gap:4px;font:12px sans-serif}}
.app i,.ic{{display:block;width:48px;height:48px;border-radius:50%;overflow:hidden}} .ic svg{{width:48px;height:48px}}
.phone p{{margin:12px 0 6px;font-size:16px}} .tiny{{display:flex;gap:8px;align-items:center;justify-content:center;font:12px sans-serif;background:#fff;color:#333;border-radius:8px;padding:6px}}
.tiny span:first-child svg{{width:32px;height:32px}} .tiny span:nth-child(2) svg{{width:16px;height:16px}}
.heads{{display:grid;grid-template-columns:repeat(3,360px);gap:8px 28px}}
.head{{width:360px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:10px 12px;background:#fbfcfe;border:1px solid #dde3f0;border-radius:10px;
background-image:linear-gradient(#e7ecf6 1px,transparent 1px),linear-gradient(90deg,#e7ecf6 1px,transparent 1px);background-size:22px 22px}}
.brand{{display:flex;align-items:center;gap:4px;flex:1}} .brand b{{font-size:1.25rem;color:#2457d6;font-weight:800;white-space:nowrap;display:flex;align-items:center}}
.mk svg{{width:26px;height:26px;display:block}} .mkA svg{{width:30px;height:30px}} .mkG svg{{width:34px;height:23px}} .mk2 svg{{width:28px;height:28px;display:block;margin:-16px 0 0 0}}
.chip{{font:15px sans-serif;border:1px solid #dde3f0;border-radius:99px;padding:3px 8px;background:#fff}} .cl{{font:14px sans-serif;color:#5b6687}}
.cap{{margin:0 0 10px;font-size:14px;color:#5b6687}}
</style>
<h1>Pépite² · propositions de logo <small>(appliquée : {choice} · python3 tools/logo/gen_logos.py A|G1|G2|G3|AM|AR|A1|A2|A3|B|C)</small></h1>
<div class="row">{big}</div><div class="row">{phones}</div><div class="heads">{heads}</div><h2 style="margin:26px 0 0">Style « objet de jeu » : silhouettes G1, G2, G3 (512 px, 48 px, favicon)</h2><div class="row">{sil}</div><div class="row">{zoom}</div>"""
    (HERE / "planche.html").write_text(f'<!doctype html><meta charset="utf-8">{planche}')
    shot(planche, 1500, 1880, HERE / "planche.png")
    # Icônes de l'app (variante choisie).
    if choice == "AR":  # A-réaliste (filtres SVG) ; favicon et 48 px simplifiés
        c, cfA = cR, cRs
    elif choice == "AM":  # A-mix : matière d'AR + éclat d'A3
        c, cfA = cM, cMs
    elif choice in SHAPES:  # A1, A2, A3 : silhouettes cassées (φ = rectangle d'or du reflet)
        c = cA(choice)
        cfA = lambda: nugget("translate(226 318) scale(1.36) translate(-271 -270)", sparkle=False, shape=choice) + tile(372, 138, 170, rot=6, grid=False)
    else:
        name, c, _ = VARIANTS[choice]
    pwa = ROOT / "src/pwa"
    cf = content_A_fav if choice == "A" else cfA if (choice in SHAPES or choice in ("AR", "AM")) else c
    render(icon_any(c), [(512, pwa / "icon-512.png"), (192, pwa / "icon-192.png")], "any")
    render(icon_any(cf), [(32, pwa / "favicon-32.png")], "fav")
    render(icon_mask(c), [(512, pwa / "icon-maskable-512.png"), (192, pwa / "icon-maskable-192.png"), (180, pwa / "apple-touch-icon.png")], "mask")
    fav = icon_any(cf)
    if choice == "C":  # pas de police dans un favicon : le P de la variante C devient un tracé simple
        fav = fav.replace('<text x="96" y="410" font-family="Bricolage Grotesque" font-weight="800" font-size="380" fill="#fff">P</text>',
                          '<path d="M140 410V130h110a85 85 0 0 1 0 170h-60" fill="none" stroke="#fff" stroke-width="62" stroke-linejoin="round"/>')
    (pwa / "favicon.svg").write_text(fav + "\n")
    # Marque de l'en-tête : pépite seule (A, B) ou pépite-exposant (C), SVG en ligne, décorative (aria-hidden).
    # 27.11 (enseignant : la pépite seule fait « croissant » en petit) : icône complète en miniature (version favicon).
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">'
    if choice in GSHAPES:  # 27.11 (choix de l'enseignant : en-tête « B avec le logo G1 ») : la pépite seule, sans fond ni ²
        mark = svg(nugget(shape=choice, sparkle=False), bg=False).replace(head, '<svg class="logo-mark logo-nug" viewBox="132 180 282 186" aria-hidden="true" focusable="false">')
    else:
        mark = icon_any(cf).replace(head, '<svg class="logo-mark" viewBox="0 0 512 512" aria-hidden="true" focusable="false">')
    nug = svg(nugget_mix() if choice == "AM" else nugget_real() if choice == "AR" else nugget(shape=choice if choice in SHAPES else None), bg=False).replace(head, '<svg viewBox="0 0 512 512">')
    phi = ('{ x: %s, y: %s, w: %s, h: %.3f, ou: "reflet" }' % (SPX, SPY, SPW, SPW / PHI) if ((choice in SHAPES and choice not in GSHAPES) or choice in ("AR", "AM"))
           else '{ x: %s, y: %s, w: %.3f, h: %s, ou: "pepite" }' % (RX, RY, RW, RH))  # pépite seule (figure de la question curieuse « logo »)
    cur = ROOT / "src/curriculum.js"
    t = cur.read_text()
    import re
    t = re.sub(r"^/\* Logo \(27\.11\).*$", "/* Logo (27.11) : icône en miniature dans l'en-tête (LOGO_MARK) et pépite seule (LOGO_NUGGET), SVG en ligne, décoratifs. Lignes générées par tools/logo/gen_logos.py (variante " + choice + "). */", t, count=1, flags=re.M)
    t, n = re.subn(r"^const LOGO_MARK = '.*';$", lambda m: "const LOGO_MARK = '" + mark + "';", t, count=1, flags=re.M)
    assert n == 1, "const LOGO_MARK introuvable dans src/curriculum.js"
    t, n = re.subn(r"^const LOGO_NUGGET = '.*';$", lambda m: "const LOGO_NUGGET = '" + nug + "';", t, count=1, flags=re.M)
    assert n == 1, "const LOGO_NUGGET introuvable dans src/curriculum.js"
    t, n = re.subn(r"^const LOGO_PHI = .*;$", lambda m: "const LOGO_PHI = " + phi + ";", t, count=1, flags=re.M)
    assert n == 1, "const LOGO_PHI introuvable dans src/curriculum.js"
    cur.write_text(t)
    print("ok logos ; appliquée :", choice)


if __name__ == "__main__":
    main()
