#!/usr/bin/env python3
"""Icône ronde Pépite² (28.11, demande de l'enseignant : « au lancement, l'icône en grand, encerclée, pas dans un carré bleu ;
l'animation doit remplacer complètement la petite icône ») : la pépite (LOGO_NUGGET de src/curriculum.js) sur un disque
doré clair, fond clair #fbfcfe = background_color du manifeste = fond de l'écran d'ouverture animé. L'écran de lancement
d'Android (imposé par le système) montre ainsi la même image que le premier instant de l'animation.
Sorties : src/pwa/icon-192.png, icon-512.png (any : disque sur fond transparent), icon-maskable-192/512.png (fond plein,
disque dans la zone sûre), apple-touch-icon.png (180, fond plein), favicon-32.png.
Usage : python3 tools/logo/gen_icone_rond.py"""
import re, subprocess
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
PAPER, DISC, GOLD = "#fbfcfe", "#fff4cc", "#F2B705"
NUG = re.search(r"^const LOGO_NUGGET = '(.*)';$", (ROOT / "src/curriculum.js").read_text(), re.M).group(1)
INNER = re.sub(r"^<svg[^>]*>", "", NUG)[: -len("</svg>")]


def icon(r, bg, ring=False):
    """Disque de rayon r (cadre 512), pépite recadrée (viewBox 122 150 296 250, comme l'écran d'ouverture) au centre."""
    w = r * 1.5; h = w * 250 / 296
    nug = f'<svg x="{256 - w / 2:.1f}" y="{256 - h / 2 - r * .02:.1f}" width="{w:.1f}" height="{h:.1f}" viewBox="122 150 296 250">{INNER}</svg>'
    b = f'<rect width="512" height="512" fill="{PAPER}"/>' if bg else ""
    st = f' stroke="{GOLD}" stroke-width="{r * .06:.1f}"' if ring else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024">{b}<circle cx="256" cy="256" r="{r}" fill="{DISC}"{st}/>{nug}</svg>'


def render(svgtext, sizes):
    d = HERE / "_tmp"; d.mkdir(exist_ok=True)
    p, big = d / "rond.html", d / "rond.png"
    p.write_text(f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:transparent}}svg{{display:block}}</style>{svgtext}')
    subprocess.run(["nice", "timeout", "-k", "5", "60", "chromium", "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
                    "--default-background-color=00000000", "--virtual-time-budget=3000", "--window-size=1024,1024", f"--screenshot={big}", p.as_uri()],
                   check=True, capture_output=True)
    im = Image.open(big).convert("RGBA").crop((0, 0, 1024, 1024))
    for s, out in sizes:
        im.resize((s, s), Image.LANCZOS).save(out)


pwa = ROOT / "src/pwa"
render(icon(240, bg=False, ring=True), [(512, pwa / "icon-512.png"), (192, pwa / "icon-192.png"), (32, pwa / "favicon-32.png")])
render(icon(168, bg=True), [(512, pwa / "icon-maskable-512.png"), (192, pwa / "icon-maskable-192.png")])  # zone sûre : rayon 204
render(icon(200, bg=True, ring=True), [(180, pwa / "apple-touch-icon.png")])
(pwa / "favicon.svg").write_text(icon(240, bg=False, ring=True).replace('width="1024" height="1024"', 'width="512" height="512"') + "\n")
print("icônes rondes écrites dans src/pwa/")
