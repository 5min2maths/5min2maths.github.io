#!/usr/bin/env python3
"""Sonde : pour chaque classe (version publiée docs/, chapitres différés de la classe chargés), ids et tirages des défis.
Sortie JSON : {classe: {"gen": [...], "defis": [...], "pe": {id: hash}, "px": {...}, "pr": {...}}}"""
import sys, json, re
from pathlib import Path
ROOT = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(ROOT / "tools"))
import poids as P
SONDE = r"""
function Hs(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function Js(v) { try { return JSON.stringify(v, (k, x) => typeof x === "function" ? "fn" : x); } catch (e) { return "E:" + e.message; } }
function Gs(n) { try { return (0, eval)("typeof " + n + " === 'undefined' ? undefined : " + n); } catch (e) { return undefined; } }
function tire(f) { const h = []; for (const s of [1, 2, 7]) { try { R.seed(s); h.push(Hs(Js(f()))); } catch (e) { h.push("E:" + e.message); } } return h.join("."); }
function reg(o) { const r = {}; if (!o) return r; for (const k of Object.keys(o).sort()) { const v = o[k]; r[k] = Array.isArray(v) ? v.length + ":" + Hs(v.map(tire).join(",")) : typeof v === "function" ? "f:" + tire(v) : "?"; } return r; }
function sonde() { const D = Gs("DEFIS"), GN = Gs("GEN") || {};
  return { gen: Object.keys(GN).sort(), defis: D ? Object.keys(D) : null, dg: D ? Object.keys(D).filter((k) => GN[k]) : null,
    pe: reg(Gs("PROB_EXTRA")), px: reg(Gs("PROBX")), pr: reg(Gs("PROB")) }; }
"""
def page(dossier, profil):
    d = Path(dossier).resolve(); html = (d / "index.html").read_text()
    loader = re.search(r'(<script>\s*\(function \(\) \{\s*(?:// Chargement dans l.ordre des sources[^\n]*\s*)?(?://[^\n]*\s*)*var V = ".*?</script>)', html, re.S).group(1)
    pre = "<script>try { localStorage.clear(); sessionStorage.clear(); %s } catch (e) {}</script>" % ("localStorage.setItem('5m2m.v1', JSON.stringify({ profile: %s }));" % json.dumps(profil))
    return ('<!doctype html><meta charset="utf-8"><base href="file://%s/"><main id="app"></main>' % d + pre + P.BLOQUE + loader
            + "<pre id=out>en cours</pre><script>" + SONDE + """
const __t0 = Date.now(), __fin = (o) => { document.getElementById("out").textContent = JSON.stringify(o); };
(function __a() { if (!window.__startAt) { if (Date.now() - __t0 > 60000) return __fin({ echec: "pas lancé" }); return setTimeout(__a, 20); }
  setTimeout(() => { const o0 = sonde(); (window.loadChap ? window.loadChap(null) : Promise.resolve()).then(() => { const o = sonde(); o.dg0 = o0.dg; o.pe0 = o0.pe; o.err = window.__errs || []; __fin(o); }); }, 3000); })();
</script>""")
out = {}
for k, p in P.PROFILS.items():
    if not p: continue
    o = P.chromium(page(ROOT / "docs", p), 300000)
    out[k] = o
    print(k, "echec" in o and o["echec"] or "ok %d gen, %d défis enregistrés (%d au 1er écran), err %s" % (len(o["gen"]), len(o["dg"]), len(o["dg0"]), o["err"][:2]), file=sys.stderr, flush=True)
json.dump(out, open(sys.argv[2], "w"))
