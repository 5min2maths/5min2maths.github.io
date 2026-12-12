#!/usr/bin/env python3
"""Fiche de relecture de l'enseignant (04.12) : séances de ~20 questions par chapitre, liens vers le site publié,
erreur à faire pour chaque question, case « relu » (gardée dans le navigateur), scénario de séance réelle.
Entrée : JSON produit par une sonde (tests/_fiche.html, sur la version publiée) ; sortie : suivi/relecture/<classe>.html
Usage : tools/fiche_relecture.py fiche.json suivi/relecture/11e.html "11e (CO)"
"""
import json, sys, html

SITE = "https://5min2maths.github.io/"
src, dst, titre = sys.argv[1], sys.argv[2], sys.argv[3]
data = [c for c in json.load(open(src)) if not c["label"][:3].endswith("e ·") and " · " not in c["label"][:8]]
E = html.escape
PROFILS = [
    ("Élève faible", "réponds faux 2 fois sur 3 (une erreur plausible, pas n'importe quoi)."),
    ("Élève qui devine", "tape vite n'importe quoi, sans lire l'aide."),
    ("Élève qui progresse", "faux au début, puis juste en t'aidant des indices et du pas à pas."),
]
AUTRES = ["tape une réponse fausse plausible (signe, oubli d'un terme)", "touche « Je ne sais pas » puis suis le pas à pas",
          "tape n'importe quoi (ex. 7)", "ouvre l'indice avant de répondre faux"]


def consigne(q, i):
    t = q.get("trap")
    if t and t.get("a"):
        return f"Tape le piège <b>{E(t['a'])}</b> → on attend : « {E(t['m'][:140])} »"
    return E(AUTRES[i % len(AUTRES)])


seances, k = [], 0
for c in data:
    items = []
    for n in c["notions"]:
        items.append(("lecon", n, None))
        for l in n["levels"]:
            for q in l["qs"][: 1 if l["d"] == 4 else 2]:
                items.append(("q", n, dict(q, d=l["d"], nforms=l["nforms"])))
    # découpe en blocs d'environ 20 questions, sans couper une notion
    bloc, nq = [], 0
    for it in items:
        if it[0] == "lecon" and nq >= 16:
            seances.append((c["label"], bloc)); bloc, nq = [], 0
        bloc.append(it); nq += it[0] == "q"
    if bloc:
        seances.append((c["label"], bloc))

out = [f"""<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Relecture Pépite² · {E(titre)}</title><style>
body{{font:15px/1.45 system-ui,sans-serif;max-width:860px;margin:auto;padding:12px;color:#222}}
h1{{font-size:1.4em}} h2{{font-size:1.15em;margin:1.6em 0 .3em;border-top:3px solid #c9a227;padding-top:.5em}}
details{{border:1px solid #ddd;border-radius:8px;margin:.5em 0;padding:.4em .7em}} summary{{cursor:pointer;font-weight:600}}
.q{{display:flex;gap:.6em;align-items:flex-start;padding:.45em 0;border-bottom:1px solid #eee}} .q.done{{opacity:.45}}
.q input{{transform:scale(1.4);margin-top:.35em}} .code{{font-family:monospace;font-size:.9em}} .muted{{color:#777;font-size:.88em}}
.err{{background:#fff4e0;padding:.15em .4em;border-radius:4px;display:inline-block;margin-top:.2em}}
.lec{{background:#eef4ff;padding:.35em .6em;border-radius:6px;margin:.6em 0 .2em}} .scen{{background:#f0f9f0;padding:.5em .7em;border-radius:6px;margin:.5em 0}}
.bar{{position:sticky;top:0;background:#fff;padding:.4em 0;border-bottom:1px solid #ddd;z-index:2}} a{{color:#1a55c4}}
ol.reg li{{margin:.2em 0}}
</style><div class="bar"><b>Relecture {E(titre)}</b> · <span id="prog"></span></div>
<h1>Fiche de relecture · {E(titre)}</h1>
<p><b>Avant la première séance, sur l'appareil de test :</b> ouvre <a href="{SITE}#auteur" target="_blank">{SITE}#auteur</a>
(mode auteur : tes essais ne comptent pas dans les statistiques) ; profil de l'appareil = <b>{E(titre)}</b>
(les liens rejouent la question pour la classe du profil).</p>
<ol class="reg"><li><b>Partie A (15 min) — la fiche :</b> pour chaque ligne, ouvre le lien, fais l'<span class="err">erreur indiquée</span>, puis
lis tout ce que l'app répond : message, indice, pas à pas, correction. Coche « relu ».</li>
<li>Pour chaque leçon (ligne bleue) : réponds <b>faux</b> à « Devine », puis regarde Visualise, Manipule, Retiens. Manipule
parle-t-il du même problème que les questions ?</li>
<li><b>Partie B (10 min) — séance réelle :</b> règle « En ce moment en classe » sur le chapitre et joue une séance avec le profil indiqué.
Regarde seulement l'enchaînement : question suivante après une erreur, reprise, bilan, carnet, ce qui est promis.</li>
<li>Note <b>uniquement</b> par le bouton commentaire de l'app (une phrase suffit : ce qui déroute). Rien d'autre à écrire.</li></ol>
<p class="muted">Questions de la version publiée en ligne (tirées le 04.12 sur la version du 03.12). 2 questions par niveau (formes différentes,
celles qui ont un piège d'abord) + 1 défi ; « n formes » = nombre de formes de la notion à ce niveau (la fiche n'en montre que 2).
Cases gardées dans ce navigateur.</p>"""]

for si, (lab, bloc) in enumerate(seances):
    nq = sum(1 for it in bloc if it[0] == "q")
    pn, pd = PROFILS[si % 3]
    out.append(f'<h2 data-s="{si}">Séance {si + 1} · {E(lab)} <span class="muted">({nq} questions) <span class="sp"></span></span></h2>')
    i = 0
    for kind, n, q in bloc:
        if kind == "lecon":
            les = f'<a href="{SITE}#l-{n["id"]}" target="_blank">leçon</a> (Devine faux)' if n["lesson"] else '<span class="muted">pas de leçon</span>'
            out.append(f'<div class="lec"><b>{E(n["label"])}</b> <span class="code">{n["id"]}</span> · {les}</div>')
            continue
        key = q["code"]
        niv = "défi" if q["d"] == 4 else f"niveau {q['d']}"
        out.append(f'<label class="q" data-k="{key}"><input type="checkbox"><div><a href="{SITE}#q-{key}" target="_blank" class="code">{key}</a> '
                   f'<span class="muted">{niv} · {q["nforms"]} formes · {q["steps"]} étapes</span><br>{E(q["q"])}'
                   + (f' <span class="muted">(réponse : {E(q["rep"])})</span>' if q.get("rep") else "")
                   + f'<br><span class="err">⚠ {consigne(q, i)}</span></div></label>')
        i += 1
    out.append(f'<div class="scen"><b>Partie B · séance réelle</b> sur « {E(lab)} » · profil <b>{pn}</b> : {pd}'
               f'<label class="q" data-k="reel-{si}"><input type="checkbox"><div>séance réelle faite</div></label></div>')

out.append("""<script>
const K = "relecture:" + document.title, S = JSON.parse(localStorage.getItem(K) || "{}");
const all = [...document.querySelectorAll(".q")];
function upd() {
  const done = all.filter((l) => S[l.dataset.k]).length; document.getElementById("prog").textContent = done + " / " + all.length + " cochées";
  all.forEach((l) => { l.classList.toggle("done", !!S[l.dataset.k]); l.querySelector("input").checked = !!S[l.dataset.k]; });
}
all.forEach((l) => l.querySelector("input").addEventListener("change", (e) => { if (e.target.checked) S[l.dataset.k] = new Date().toISOString().slice(0, 10); else delete S[l.dataset.k]; localStorage.setItem(K, JSON.stringify(S)); upd(); }));
upd();
</script></html>""")
open(dst, "w").write("\n".join(out))
print(len(seances), "séances,", sum(sum(1 for it in b if it[0] == "q") for _, b in seances), "questions →", dst)
