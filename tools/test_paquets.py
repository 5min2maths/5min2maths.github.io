#!/usr/bin/env python3
"""Test de bout en bout du chargement de la version publiée (docs/), dans l'ordre des sources (27.11, agent ordre ;
avant : chargement par paquets du 24.11, chantier F2).

Pilote un Chromium réel (protocole DevTools, outils de tools/mesure_chargement.py) servi en http local :
  1. nouvel élève : seulement le code commun avant l'accueil, rien d'autre ensuite (sauf le paquet « x ») ;
  2. élève de 11e : exactement les segments de la 11e (ordre des sources) avant l'accueil ; cases Histoire et Curieux ;
  3. changement de classe (2e Collège, 4e Collège, MP 3e) : la page se recharge avec le code de la nouvelle classe, le
     positionnement démarre, les questions du niveau se construisent ;
  4. choix de classe d'un nouvel élève depuis l'écran de classe (bouton) : rechargement, positionnement ;
  5. liens #q-expo-2-3 (au démarrage et depuis l'app ouverte) et #decouvrir : tout le code, dans l'ordre ;
  2 bis (04.12). visualisations : code (paquet « v ») chargé à l'ouverture d'une leçon ou d'un lien #v-… ;
  6. aucune erreur JavaScript.
Usage : python3 tools/test_paquets.py   (sortie : « ok … » / « ÉCHEC … », code de retour 1 en cas d'échec)
"""
import asyncio, json, sys, urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mesure_chargement as mc  # noqa: E402

RES = []


def ok(cond, msg):
    RES.append(("ok " if cond else "ÉCHEC ") + msg)


async def scenario(port, url):
    import websockets
    for _ in range(100):
        try:
            cible = [c for c in json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list")) if c["type"] == "page"][0]
            break
        except Exception:
            await asyncio.sleep(0.2)
    async with websockets.connect(cible["webSocketDebuggerUrl"], max_size=2 ** 26) as ws:
        cdp = mc.CDP(ws)
        for d in ("Page", "Runtime"):
            await cdp.call(d + ".enable")
        await cdp.call("Page.addScriptToEvaluateOnNewDocument", source="window.__err = []; addEventListener('error', (e) => __err.push((e.filename || '').split('/').pop() + ':' + e.lineno + ' ' + String(e.message)));")
        ev = lambda js: cdp.call("Runtime.evaluate", expression=js, awaitPromise=True, returnByValue=True)
        val = lambda r: (r.get("result", {}).get("result") or r.get("result", {})).get("value")

        err_total = []

        async def charge(u, cond="window.__packsAtStart && typeof screenHome === 'function' && document.querySelector('#app') && document.querySelector('#app').textContent.length > 20 ? 1 : null"):
            await cdp.call("Page.navigate", url="about:blank")
            await asyncio.sleep(0.2)
            await cdp.call("Page.navigate", url=u)
            return await cdp.attendre(cond)

        async def erreurs():
            e = val(await ev("JSON.stringify(window.__err || [])"))
            if e and e != "[]": err_total.append(e)

        async def apres_rechargement(js):
            """js déclenche un rechargement (ensurePacks) : on attend la nouvelle page démarrée."""
            await ev("window.__ancien = 1, 1")
            await ev(js)
            return await cdp.attendre("!window.__ancien && window.__packsAtStart && typeof screenHome === 'function' && document.querySelector('#app') && document.querySelector('#app').textContent.length > 20 ? 1 : null")

        # 1. nouvel élève
        await cdp.call("Page.navigate", url=url)
        await cdp.attendre("typeof Engine !== 'undefined' ? 1 : null")
        await ev("localStorage.clear(), sessionStorage.clear(), 1")
        await charge(url)
        D = json.loads(val(await ev("JSON.stringify(window.__ordre)")))
        sansx = lambda L: [i for i in L if i not in D["X"]]
        a0 = val(await ev("JSON.stringify(window.__packsAtStart)"))
        ok(json.loads(a0) == D["U"], "nouvel élève : seulement le code commun avant l'accueil (%d segments)" % len(json.loads(a0)))
        await asyncio.sleep(4)
        ap = json.loads(val(await ev("JSON.stringify(window.__segs)")))
        ok(sansx(ap) == D["U"] and all(i in ap for i in D["X"]), "nouvel élève : rien d'autre ensuite que le paquet x (" + str(len(ap)) + " segments)")
        await erreurs()

        # 2. élève de 11e
        await ev(mc.ETAT_HABITUE)
        await charge(url)
        a1 = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")))
        sk = lambda c: [i for i in D["C"][c] if str(i) not in (D.get("K") or {})]  # 08.12 : sans chapitre différé
        ok(a1 == sk("11"), "élève de 11e : exactement les %d segments de la 11e, dans l'ordre, avant l'accueil" % len(a1))
        h1 = val(await ev("!!document.querySelector('#app .hub')"))
        ok(h1, "élève de 11e : l'accueil s'affiche")
        hx = val(await ev("new Promise((ok) => { document.querySelector('[data-door=hist]').click(); const t0 = Date.now(); (function w() { const e = document.querySelector('#app .eyebrow'); if (e && /Chercheurs d\'or/.test(e.textContent)) ok(1); else if (Date.now() - t0 > 8000) ok(0); else setTimeout(w, 50); })(); })"))
        ok(hx == 1 and not any(i in a1 for i in D["X"]), "élève de 11e : la case Histoire ouvre un récit (paquet x à la demande)")
        await ev("screenHome(), 1")
        cx = val(await ev("new Promise((ok) => { document.querySelector('[data-door=cur]').click(); const t0 = Date.now(); (function w() { const a = document.querySelector('#app'); if (a && /pari|Pari/.test(a.textContent)) ok(1); else if (Date.now() - t0 > 8000) ok(a ? a.textContent.slice(0, 80) : 0); else setTimeout(w, 50); })(); })"))
        ok(cx == 1, "élève de 11e : la case Curieux ouvre une question curieuse (" + str(cx) + ")")
        await ev("screenHome(), 1")
        ap = json.loads(val(await ev("JSON.stringify(window.__segs)")))
        ok(sansx(ap) == sk("11"), "élève de 11e : aucun autre segment exécuté après l'accueil")
        # 02.12 (/entretien poids) : sujet blanc EVACOM dans le paquet x : absent avant l'accueil, son écran s'ouvre (evacomGo)
        ev0 = val(await ev("typeof EVACOM === 'undefined' || window.__packsAtStart.every((i) => window.__ordre.X.indexOf(i) < 0)"))
        evx = val(await ev("new Promise((ok) => { evacomGo(() => screenEvacom()); const t0 = Date.now(); (function w() { const a = document.querySelector('#app'); if (a && /Partie 1/.test(a.textContent) && typeof EVACOM !== 'undefined') ok(1); else if (Date.now() - t0 > 8000) ok(0); else setTimeout(w, 50); })(); })"))
        ok(ev0 and evx == 1, "élève de 11e : sujet blanc hors du premier chargement, ouvert à la demande (" + str(evx) + ")")
        await ev("screenHome(), 1")
        await erreurs()

        # 2 bis. 04.12 (/app) : visualisations à la demande (paquet « v », src/visu.js) : absentes du premier écran ; la leçon
        # factor (11e) affiche « Chargement… » puis l'animation ; le code de la classe reste valable (pas de rechargement).
        Z = D.get("Z") or []
        sansxz = lambda L: [i for i in L if i not in D["X"] and i not in Z]
        ok(Z and not any(i in a1 for i in Z) and val(await ev("typeof VISU === 'object' && !VISU._h && typeof VISU.factor === 'undefined' && VISU.lesson.factor === 'factor' && VISU.lesson.f2 === undefined")),
           "élève de 11e : registre des visualisations au premier écran, pas leur code ni les leçons du Collège (%d segment(s) « v »)" % len(Z))
        vz = val(await ev("new Promise((ok) => { screenLesson('factor', () => screenHome(), false, false); const pb = document.querySelector('#pc button'); if (pb) pb.click(); /* 06.12 : Visualise vient après Devine (8b20c08, 04.12) : on répond d'abord */ const ch = /Chargement/.test((document.getElementById('vz') || {}).textContent || ''); const t0 = Date.now(); (function w() { const z = document.getElementById('vz'); if (z && z.querySelector('svg') && z.__visu) ok((ch ? 'c' : '-') + 'v'); else if (Date.now() - t0 > 8000) ok(z ? z.textContent.slice(0, 80) : 0); else setTimeout(w, 50); })(); })"))
        ap = json.loads(val(await ev("JSON.stringify(window.__segs)")))
        ok(vz == "cv" and all(i in ap for i in Z) and sansxz(ap) == sk("11") and val(await ev("window.packsOk(state.profile)")),
           "élève de 11e : leçon factor, « Chargement… » puis l'animation (paquet v à la demande), code de la classe inchangé (" + str(vz) + ")")
        await ev("screenHome(), 1")
        await erreurs()
        for lien, k in (("#v-debit", "11"), ("#v-archimede", "11")):
            await charge(url + lien, "window.__packsAtStart && document.querySelector('#vz svg') ? 1 : null")
            at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
            t = val(await ev("document.querySelector('#app h2') ? document.querySelector('#app h2').textContent : ''"))
            ok(at == sk(k) and t and val(await ev("!!document.getElementById('vz').__visu")),
               "lien %s (élève de 11e) : code de la classe (%d segments, pas tout le code) + paquet v, l'animation s'affiche (%s)" % (lien, len(at or []), t))
            await erreurs()
        await ev("location.hash = '#v-pyth', 1")
        r = await cdp.attendre("document.querySelector('#vz svg') && /Pythagore/.test(document.querySelector('#app h2').textContent) ? 1 : null")
        ok(r, "lien #v-pyth depuis l'app ouverte : l'animation s'affiche sans rechargement")
        await ev("history.replaceState(null, '', location.pathname), screenHome(), 1")
        await erreurs()

        # 3. changement de classe : rechargement avec le code de la classe, positionnement, questions
        for prof, k, ids in ((("CH", 13, "college"), "13", ["expo", "eqrat", "polydiv"]), (("CH", 15, "college"), "15", ["primitives", "lnexp", "binomiale"]),
                             (("CH", 14, "mp"), "14mp", ["eqabs", "logdef", "volmp", "coordmp", "sinusmp"])):
            pj = "{ system: '%s', grade: %d, track: '%s', minutes: 5%s }" % (prof + (", niv: 'MA1'" if prof[1] >= 14 and prof[2] == "college" else "",))
            r = await apres_rechargement("ensurePacks(%s, true), 1" % pj)
            at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
            g = val(await ev("state && state.profile ? state.profile.grade + state.profile.track : ''"))
            pl = val(await ev("!!(state && state.placement && state.placement.plan && state.placement.plan.length)"))
            q = val(await ev("%s.map((id) => { const q = Engine.build(id, 2, 7); return q && (q.q || q.parts) ? 1 : 0; }).join('')" % json.dumps(ids)))
            ok(r and at == sk(k) and g == "%d%s" % (prof[1], prof[2]) and pl and q == "1" * len(ids),
               "changement de classe → %s : rechargement avec ses %s segments, profil %s, positionnement %s, questions %s" % (k, len(at or []), g, pl, q))
            await erreurs()
            if k == "13":  # 04.12, Collège (/app) : visualisations du Collège (table « 12s ») : leçon vecteurs, animation à la demande
                vz = val(await ev("new Promise((ok) => { screenLesson('vecteurs', () => screenHome(), false, false); const pb = document.querySelector('#pc button'); if (pb) pb.click(); /* 06.12 : Visualise vient après Devine (8b20c08, 04.12) : on répond d'abord */ const t0 = Date.now(); (function w() { const z = document.getElementById('vz'); if (z && z.querySelector('svg') && z.__visu) ok(z.__visu.kind); else if (Date.now() - t0 > 8000) ok(z ? z.textContent.slice(0, 80) : 0); else setTimeout(w, 50); })(); })"))
                ok(vz == "vecteurs", "élève de 2e Collège : leçon vecteurs, visualisation du Collège (paquet v à la demande) (%s)" % vz)
                await ev("screenHome(), 1")
                await erreurs()
            if k == "15":  # 04.12, Collège 3e–4e (/app) : visualisations n° 16 à 21 (table « 14 ») : leçon binomiale → planche de Galton
                vz = val(await ev("new Promise((ok) => { screenLesson('binomiale', () => screenHome(), false, false); const pb = document.querySelector('#pc button'); if (pb) pb.click(); /* 06.12 : Visualise vient après Devine (8b20c08, 04.12) : on répond d'abord */ const t0 = Date.now(); (function w() { const z = document.getElementById('vz'); if (z && z.querySelector('svg') && z.__visu) ok(z.__visu.kind); else if (Date.now() - t0 > 8000) ok(z ? z.textContent.slice(0, 80) : 0); else setTimeout(w, 50); })(); })"))
                ok(vz == "galton", "élève de 4e Collège : leçon binomiale, planche de Galton (paquet v à la demande) (%s)" % vz)
                await ev("screenHome(), 1")
                await erreurs()
        cur = val(await ev("(() => { const p = { system: 'CH', grade: 14, track: 'mp' }, cur = Engine.catalog(p).filter((c) => c.current).map((c) => c.id); return cur.includes('eqabs') && cur.includes('similmp') && !cur.includes('tauxvar') ? 'c' : '-'; })()"))
        ok(cur == "c", "élève de MP 3e : notions MP 3e de l'année")

        # 4. nouvel élève : choix de la classe à l'écran (bouton) → rechargement → positionnement de 10e
        await ev("localStorage.clear(), sessionStorage.clear(), 1")
        await charge(url)
        r = await apres_rechargement("(() => { draft = { system: 'CH', grade: 10, track: 'college', minutes: 5 }; screenLevel(); document.getElementById('next').click(); return 1; })()")
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        t = val(await ev("(state && state.profile ? state.profile.grade : 0) + '|' + !!(state && state.placement) + '|' + !!document.querySelector('#app .qtext, #app input, #app .choices')"))
        ok(r and at == sk("10") and t and t.startswith("10|true"), "nouvel élève → 10e : rechargement avec les segments de la 10e, positionnement (" + str(t) + ")")
        await erreurs()

        # 5. liens : tout le code, dans l'ordre
        tout = list(range(len(D["S"])))
        await charge(url + "#q-expo-2-3", "window.__packsAtStart && document.querySelector('#app') && document.querySelector('#app').textContent.length > 20 ? 1 : null")
        t = val(await ev("document.querySelector('#app').textContent.slice(0, 200)"))
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")))
        ok(t and "Code inconnu" not in t and "Résous" in t and at == tout, "lien #q-expo-2-3 : tout le code dans l'ordre, la question s'affiche")
        await erreurs()
        await ev(mc.ETAT_HABITUE)
        await charge(url)
        await ev("window.__ancien = 1, 1")
        await ev("location.hash = '#q-expo-2-3', 1")
        r = await cdp.attendre("!window.__ancien && window.__packsAtStart && document.querySelector('#app') && /Résous/.test(document.querySelector('#app').textContent) ? 1 : null")
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        ok(r and at == tout, "lien #q-expo-2-3 depuis l'app ouverte (11e) : rechargement avec tout le code, la question s'affiche")
        await erreurs()
        await charge(url + "#decouvrir", "window.__packsAtStart && typeof screenDecouvrir === 'function' && document.querySelector('#app') && document.querySelector('#app').textContent.length > 20 ? 1 : null")
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        ok(at == tout, "…/#decouvrir : tout le code dans l'ordre avant l'écran")
        await erreurs()

        # 5 bis (04.12). nouvel élève, lien #v-pyth : code commun + paquet v
        await ev("localStorage.clear(), sessionStorage.clear(), 1")
        await charge(url + "#v-pyth", "window.__packsAtStart && document.querySelector('#vz svg') ? 1 : null")
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        ok(at == D["U"], "nouvel élève, lien #v-pyth : code commun seul avant l'écran, puis l'animation (paquet v)")
        await erreurs()

        # 7. 08.12 (/entretien, CHAPITRES À LA DEMANDE, tools/poids.md) : 1re Collège, chapitres différés (src/riche_1c.js)
        K = {int(i): v for i, v in (D.get("K") or {}).items()}
        k12 = [i for i in D["C"]["12"] if i in K]
        ok(len(k12) >= 8, "1re Collège : %d chapitres différés" % len(k12))
        P12 = "{ system: 'CH', grade: 12, track: 'college', minutes: 5 }"
        etat = lambda extra="": "(() => { const s = Engine.newState(%s); Engine.autoInit(s); s.placed = true; s.tourDone = true; %s Store.save(s); localStorage.setItem('m2m-auteur', '1'); sessionStorage.clear(); return 1; })()" % (P12, extra)
        attend = lambda cond, ms=10000: ev("new Promise((ok) => { const t0 = Date.now(); (function w() { let r = null; try { r = (%s); } catch (e) {} if (r) ok(r); else if (Date.now() - t0 > %d) ok(0); else setTimeout(w, 50); })(); })" % (cond, ms))
        sans_k = [i for i in D["C"]["12"] if i not in K]
        async def eleve12(extra=""):
            await ev(etat(extra)); await charge(url)
            return json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        at = await eleve12()
        ok(at == sans_k and not val(await ev("chapOk(null)")), "1re Collège, élève sans notion travaillée : socle seul avant l'accueil (%d segments, %d chapitres différés)" % (len(at or []), len(k12)))
        # séance : les chapitres des notions du programme sont chargés avant la 1re question, aucune question tirée sans son chapitre
        # 18.12 (publication annulée) : selon la date, la séance s'ouvre sur la leçon d'une notion nouvellement ouverte (« Nouvelle notion »,
        # .eyebrow) au lieu d'une question ; la condition des chapitres chargés (chapOk du plan, __chapMiss vide) reste la même.
        r = val(await ev("(window.__chapMiss = [], startSession(), 1)"))
        q = val(await attend("document.querySelector('#app .qtext, #app input, #app .choices, #app .eyebrow') && session && chapOk(session.plan.map((e) => String(e).replace(/^PROB:/, '').split('|')[0])) ? 1 : null"))
        miss = val(await ev("JSON.stringify(window.__chapMiss || [])"))
        ok(q == 1 and miss == "[]", "1re Collège : séance, chapitres du programme chargés à la demande avant la question (tirées sans chapitre : %s)" % miss)
        await erreurs()
        # préparation d'évaluation et Jour J (plusieurs chapitres)
        await eleve12()
        r = val(await ev("(window.__chapMiss = [], screenPrep(), 1)"))
        q = val(await attend("chapOk(null) && /prépare|évaluation|test/i.test(document.querySelector('#app').textContent) ? 1 : null"))
        ok(q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "1re Collège : préparation d'évaluation, tous les chapitres chargés avant l'écran")
        await erreurs()
        # carnet « À polir » : erreur d'un chapitre non chargé (eq2, 7. Degré 2)
        await eleve12("s.carnet = [{ id: 'eq2', d: 2, date: '2026-12-01', ok: 0 }];")
        r = val(await ev("(window.__chapMiss = [], !chapOk(['eq2']) && (startCarnet(), 1))"))
        q = val(await attend("chapOk(['eq2']) && document.querySelector('#app .qtext, #app input, #app .choices') ? 1 : null"))
        ok(r == 1 and q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "1re Collège : À polir, erreur d'un chapitre non chargé (eq2) : chapitre chargé, question posée")
        await erreurs()
        # écran des compétences (formes de chaque compétence : tous les chapitres, cache des formes recalculé)
        await eleve12()
        r = val(await ev("(window.__chapMiss = [], screenComps(), 1)"))
        q = val(await attend("chapOk(null) && /compétences|Je sais/i.test(document.querySelector('#app').textContent) ? 1 : null"))
        ok(q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "1re Collège : écran des compétences après chargement de tous les chapitres")
        await erreurs()
        # chapitre en classe et notion déjà travaillée : leurs chapitres (et les antérieurs qui partagent une notion) avant l'accueil
        at = await eleve12("s.now = { ids: ['eq2'], since: '2026-12-01' }; s.notions.rel.seen = 2;")
        pris = [i for i in (at or []) if i in K]
        ok(any("eq2" in K[i] for i in pris) and any("rel" in K[i] for i in pris) and len(pris) < len(k12),
           "1re Collège, chapitre en classe (eq2) et notion travaillée (rel) : leurs chapitres avant l'accueil (%d sur %d)" % (len(pris), len(k12)))
        await erreurs()
        # hors ligne, chapitre jamais chargé : message propre, retour à l'accueil ; reconnecté : chargé
        await eleve12()
        await cdp.call("Network.enable")
        # sans le service worker ni le cache HTTP (sinon le chapitre vient de son cache : c'est le cas normal, contrôlé par tools/test_hors_ligne.py) :
        # appareil hors ligne avant que le service worker ait tout mis en cache
        await cdp.call("Network.setBypassServiceWorker", bypass=True)
        await cdp.call("Network.setCacheDisabled", cacheDisabled=True)  # ni le cache HTTP (chapitre chargé par une page précédente)
        await cdp.call("Network.emulateNetworkConditions", offline=True, latency=0, downloadThroughput=-1, uploadThroughput=-1)
        r = val(await ev("(window.__f = 0, Chap.need(['eq2'], () => { window.__f = 1; }), 1)"))
        q = val(await attend("[...document.querySelectorAll('.toast')].some((t) => /Pas de connexion/.test(t.textContent)) && document.querySelector('#app .hub') ? 1 : null"))
        etat = val(await ev("JSON.stringify([window.__f, chapOk(['eq2']), [...document.querySelectorAll('.toast')].map((t) => t.textContent).join(' / '), !!document.querySelector('#app .hub')])"))
        ok(q == 1 and val(await ev("window.__f === 0 && !chapOk(['eq2'])")), "hors ligne, chapitre jamais chargé : « Pas de connexion », retour à l'accueil (%s)" % etat)
        await cdp.call("Network.emulateNetworkConditions", offline=False, latency=0, downloadThroughput=-1, uploadThroughput=-1)
        await cdp.call("Network.setBypassServiceWorker", bypass=False)
        await cdp.call("Network.setCacheDisabled", cacheDisabled=False)
        r = val(await ev("(Chap.need(['eq2'], () => { window.__f = 1; }), 1)"))
        q = val(await attend("window.__f === 1 && chapOk(['eq2']) ? 1 : null"))
        ok(q == 1, "reconnecté : le chapitre se charge")
        await erreurs()
        # changement de classe depuis la 1re : rechargement avec le socle de la 2e, aucun chapitre de 1re
        r = await apres_rechargement("ensurePacks({ system: 'CH', grade: 13, track: 'college', minutes: 5 }, true), 1")
        at = json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        ok(r and at == [i for i in D["C"]["13"] if i not in K], "changement de classe 1re → 2e Collège : socle de la 2e, aucun chapitre de 1re")
        await erreurs()

        # 8. 08.12 (/entretien, CHAPITRES À LA DEMANDE 2) : MP 3e, chapitres différés : banques RICH de la MP (pseudo-notion
        # RICH_mp : riche_mp2.js, riche_mp1.js, riche_mp34.js) et leçons actives MP 3e / MP 4e (src/act_mp34.js)
        P14 = "{ system: 'CH', grade: 14, track: 'mp', minutes: 5 }"
        etat14 = lambda extra="": "(() => { const s = Engine.newState(%s); Engine.autoInit(s); s.placed = true; s.tourDone = true; %s Store.save(s); localStorage.setItem('m2m-auteur', '1'); sessionStorage.clear(); return 1; })()" % (P14, extra)
        k14 = [i for i in D["C"]["14mp"] if i in K]
        rich14 = [i for i in k14 if all(n.startswith("RICH_") for n in K[i])]
        ok(len(rich14) >= 3 and len(k14) > len(rich14), "MP 3e : %d chapitres différés, dont %d de banques RICH" % (len(k14), len(rich14)))
        async def eleve14(extra=""):
            await ev(etat14(extra)); await charge(url)
            return json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
        at = await eleve14()
        ok(at == [i for i in D["C"]["14mp"] if i not in K] and val(await ev("typeof RICH.eqmp3 === 'undefined' && typeof RICH.affmp2 === 'undefined' && !ACTIVE.eqbic")),
           "MP 3e, élève sans notion travaillée : socle seul avant l'accueil, ni banques RICH de la MP ni leçons actives MP 3e (%d segments)" % len(at or []))
        # séance : aucune question tirée sans son chapitre
        r = val(await ev("(window.__chapMiss = [], startSession(), 1)"))
        q = val(await attend("document.querySelector('#app .qtext, #app input, #app .choices, #app .eyebrow') && session && chapOk(session.plan.map((e) => String(e).replace(/^PROB:/, '').split('|')[0])) ? 1 : null"))
        ok(q == 1 and val(await ev("JSON.stringify(window.__chapMiss || [])")) == "[]", "MP 3e : séance, chapitres du programme chargés avant la question")
        await erreurs()
        # préparation d'évaluation : banques RICH de la MP chargées, sujet riche de la MP choisi
        await eleve14()
        r = val(await ev("(window.__chapMiss = [], screenPrep(), 1)"))
        q = val(await attend("chapOk(null) && /prépare|évaluation|test/i.test(document.querySelector('#app').textContent) ? 1 : null"))
        rc = val(await ev("JSON.stringify([richChapter(['eqabs', 'eqbic']), richChapter(['logdef', 'eqexp', 'eqlog']), richChapter(['vabs', 'rel']), richChapter(['droites', 'recipaff'])])"))
        ok(q == 1 and rc == '["eqmp3","logmp3","cnmp1","affmp2"]' and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]",
           "MP 3e : préparation d'évaluation, tous les chapitres chargés avant l'écran, banques de la MP (%s)" % rc)
        await erreurs()
        # Jour J (onglet « test » de l'accueil) : tous les chapitres
        await eleve14()
        r = val(await ev("(homeTab = 'test', screenHome(), 1)"))
        q = val(await attend("chapOk(null) && typeof RICH.fctmp4 === 'object' && /Jour J/.test(document.querySelector('#app').textContent) ? 1 : null"))
        ok(q == 1, "MP 3e : Jour J, tous les chapitres chargés (banques RICH comprises)")
        await erreurs()
        # leçon active d'une notion de MP 3e (chapitre différé) : chargée à l'ouverture de la leçon, « Devine » traité (colonBreak)
        await eleve14()
        r = val(await ev("(!ACTIVE.eqbic && !chapOk(['eqbic']) && (screenLesson('eqbic', () => screenHome(), false, false), 1))"))
        q = val(await attend("ACTIVE.eqbic && chapOk(['eqbic']) && document.querySelector('#app #pc, #app .act-inline, #app .act-box') ? 1 : null"))
        cb = val(await ev("JSON.stringify(Object.keys(ACTIVE).filter((k) => ACTIVE[k] && ACTIVE[k].predict && typeof ACTIVE[k].predict.why === 'string' && colonBreak(ACTIVE[k].predict.why) !== ACTIVE[k].predict.why && !/<br>/.test(ACTIVE[k].predict.why)).slice(0, 5))"))
        ok(r == 1 and q == 1 and cb == "[]", "MP 3e : leçon active eqbic, chapitre chargé à l'ouverture, deux-points traités comme au premier chargement (non traités : %s)" % cb)
        await erreurs()
        # chapitre en classe (eqabs) et notion travaillée (coordmp, MP 4e) : leurs leçons actives avant l'accueil, pas les banques RICH
        at = await eleve14("s.now = { ids: ['eqabs'], since: '2026-12-01' }; s.notions.coordmp = Object.assign(s.notions.coordmp || {}, { seen: 2 });")
        pris = [i for i in (at or []) if i in K]
        ok(any("eqabs" in K[i] for i in pris) and any("coordmp" in K[i] for i in pris) and not any(i in rich14 for i in pris),
           "MP 3e, chapitre en classe (eqabs) et notion travaillée (coordmp) : leurs chapitres avant l'accueil, banques RICH à la demande (%s)" % pris)
        await erreurs()

        # 9. 09.12 (/entretien, CHAPITRES À LA DEMANDE FRANCE ; tools/decoupe_fr.py) : 3e, 2nde, 1re, Tle françaises, chapitres
        # différés (morceaux fr3, fr10, fr11, fr12 de src/fr_act.js) : socle seul, séance, préparation, Jour J, Ma progression,
        # À polir, chapitre en classe et notion travaillée ; hors ligne (2nde)
        for g, cle, nclasse, nvue, ncarnet in ((9, "FR3", "thales", "premiers", "proba"), (10, "FR10", "tabvar", "cart", "proba"),
                                               (11, "FR11", "suitearith", "pscal", "expfn"), (12, "FR12", "integrale", "combi", "plans")):
            PF = "{ system: 'FR', grade: %d, minutes: 5 }" % g
            nom = {9: "3e", 10: "2nde", 11: "1re", 12: "Tle"}[g] + " France"
            etatf = lambda extra="", PF=PF: "(() => { const s = Engine.newState(%s); Engine.autoInit(s); s.placed = true; s.tourDone = true; %s Store.save(s); localStorage.setItem('m2m-auteur', '1'); sessionStorage.clear(); return 1; })()" % (PF, extra)
            kf = [i for i in D["C"][cle] if i in K]
            ok(len(kf) >= 5, "%s : %d chapitres différés" % (nom, len(kf)))
            async def elevef(extra="", etatf=etatf):
                await ev(etatf(extra)); await charge(url)
                return json.loads(val(await ev("JSON.stringify(window.__packsAtStart)")) or "null")
            at = await elevef()
            ok(at == [i for i in D["C"][cle] if i not in K] and not val(await ev("chapOk(null)")), "%s, élève sans notion travaillée : socle seul avant l'accueil (%d segments)" % (nom, len(at or [])))
            r = val(await ev("(window.__chapMiss = [], startSession(), 1)"))
            q = val(await attend("document.querySelector('#app .qtext, #app input, #app .choices, #app h2') && session && session.plan && chapOk(session.plan.map((e) => String(e).replace(/^PROB:/, '').split('|')[0])) ? 1 : null", 20000))  # question ou leçon due en tête
            miss = val(await ev("JSON.stringify([window.__chapMiss || [], typeof session !== 'undefined' && session ? session.plan.slice(0, 12) : null])"))
            ok(q == 1 and miss.startswith("[[]"), "%s : séance, chapitres du programme chargés avant la question (q %s ; tirées sans chapitre, plan : %s)" % (nom, q, miss))
            await erreurs()
            await elevef()
            r = val(await ev("(window.__chapMiss = [], screenPrep(), 1)"))
            q = val(await attend("chapOk(null) && /prépare|évaluation|test|contrôle/i.test(document.querySelector('#app').textContent) ? 1 : null"))
            ok(q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "%s : préparation d'évaluation, tous les chapitres chargés avant l'écran" % nom)
            await erreurs()
            await elevef()
            r = val(await ev("(homeTab = 'test', screenHome(), 1)"))
            q = val(await attend("chapOk(null) && /Jour J/.test(document.querySelector('#app').textContent) ? 1 : null"))
            ok(q == 1, "%s : Jour J, tous les chapitres chargés" % nom)
            await erreurs()
            await elevef()
            r = val(await ev("(window.__chapMiss = [], screenProgress(), 1)"))
            q = val(await attend("chapOk(null) && /Je sais/.test(document.querySelector('#app').textContent) ? 1 : null"))
            ok(q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "%s : « Ma progression » (« Je sais… »), tous les chapitres chargés" % nom)
            await erreurs()
            await elevef("s.carnet = [{ id: '%s', d: 2, date: '2026-12-01', ok: 0 }];" % ncarnet)
            r = val(await ev("(window.__chapMiss = [], !chapOk(['%s']) && (startCarnet(), 1))" % ncarnet))
            q = val(await attend("chapOk(['%s']) && document.querySelector('#app .qtext, #app input, #app .choices') ? 1 : null" % ncarnet))
            ok(r == 1 and q == 1 and val(await ev("JSON.stringify(window.__chapMiss)")) == "[]", "%s : À polir, erreur d'un chapitre non chargé (%s) : chapitre chargé, question posée" % (nom, ncarnet))
            await erreurs()
            at = await elevef("s.now = { ids: ['%s'], since: '2026-12-01' }; s.notions.%s = Object.assign(s.notions.%s || {}, { seen: 2 });" % (nclasse, nvue, nvue))
            pris = [i for i in (at or []) if i in K]
            ok(any(nclasse in K[i] for i in pris) and any(nvue in K[i] for i in pris) and len(pris) < len(kf),
               "%s, chapitre en classe (%s) et notion travaillée (%s) : leurs chapitres avant l'accueil (%d sur %d)" % (nom, nclasse, nvue, len(pris), len(kf)))
            await erreurs()
            if g == 10:  # hors ligne, chapitre jamais chargé : message, accueil ; reconnecté : chargé
                await elevef()
                await cdp.call("Network.setBypassServiceWorker", bypass=True)
                await cdp.call("Network.setCacheDisabled", cacheDisabled=True)
                await cdp.call("Network.emulateNetworkConditions", offline=True, latency=0, downloadThroughput=-1, uploadThroughput=-1)
                r = val(await ev("(window.__f = 0, Chap.need(['%s'], () => { window.__f = 1; }), 1)" % ncarnet))
                q = val(await attend("[...document.querySelectorAll('.toast')].some((t) => /Pas de connexion/.test(t.textContent)) && document.querySelector('#app .hub') ? 1 : null"))
                ok(q == 1 and val(await ev("window.__f === 0 && !chapOk(['%s'])" % ncarnet)), "%s hors ligne, chapitre jamais chargé : « Pas de connexion », retour à l'accueil" % nom)
                await cdp.call("Network.emulateNetworkConditions", offline=False, latency=0, downloadThroughput=-1, uploadThroughput=-1)
                await cdp.call("Network.setBypassServiceWorker", bypass=False)
                await cdp.call("Network.setCacheDisabled", cacheDisabled=False)
                r = val(await ev("(Chap.need(['%s'], () => { window.__f = 1; }), 1)" % ncarnet))
                q = val(await attend("window.__f === 1 && chapOk(['%s']) ? 1 : null" % ncarnet))
                ok(q == 1, "%s reconnectée : le chapitre se charge" % nom)
                await erreurs()

        # 6. erreurs JavaScript
        ok(not err_total, "aucune erreur JavaScript (" + str(err_total)[:200] + ")")


def main():
    mc.lancer(mc.DOCS, "index.html", lambda port, url: scenario(port, url))
    print("\n".join(RES))
    sys.exit(1 if any(r.startswith("ÉCHEC") for r in RES) else 0)


if __name__ == "__main__":
    main()
