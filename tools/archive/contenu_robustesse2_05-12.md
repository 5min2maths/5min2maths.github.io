# /contenu 05.12 — robustesse 2 : suite de l'audit du 04.12, signaux du 05.12, revue élèves, contrôle retours étendu

Mission (agent principal, 05.12 matin) : (1) reste de l'audit du 04.12 (leçons actives partielles de 11e, pas à pas
d'une étape qui redisent la question, indices propres aux formes) ; (2) signaux du 05.12 (volcone 2, polyreg 2,
votes 👎 eqfrac 2, decmul 1, leçon airepyr ; robot : 4 problèmes) ; (3) revue élèves 2026-12-05 (n° 1, 2, 6) ;
(4) contrôle « retours » étendu à 9e, 10e, 2e Collège, 4e et 3e françaises. Hors champ (décidé le 04.12 soir) : la
remédiation « même forme avec des nombres plus simples ».

## 1. Indices par variante (revue n° 6 + audit du 04.12)

`HINT_VAR` (src/engine.js) : **22 notions, ≈ 170 phrases**, une par variante (clé : `q.ctx`, première expression qui
correspond). Ordre de résolution dans `finalize` : indice écrit par la forme (`q.hint`) > variante (`hintVar`) > indice
de la notion filtré (`hintFit`). Exception `HINT_VAR_AVANT` (lectgraph, France : l'indice écrit est lui-même général).
Notions : rel, proba, divcrit (demandées par la revue n° 6, valables en 9e, 10e, 11e et France), racprop, rac, carres,
angles, volcone, puiss, pctvar, fracconv, simil, quadri, polyreg, cercletan, expfrac, droitesrem, cart, quartiles,
fimg, lectgraph, numer. Nouveaux marqueurs `HINT_MARKERS` (centre de gravité, cercle circonscrit, pente, distance,
diagonales).

## 2. Pièges qui donnaient la réponse (9e–2e, France)

Messages réécrits sans la valeur : gen3 (uvol, ulong), ch11_prop (utemps), gen2 (polyfact, eqrat « x − a = c »),
ch1c_fct (morceaux), generators (expo), ch_mp2 (trigeq tan), fr_fin (progcalc), variantes (eqrat, v27-bij, plus
petit facteur).

## 3. Signaux du 05.12

- **volcone 2** (75 % d'échecs, 40 s ; q-volcone-2-nh8 réponse « 3 ») : la forme « erreur » demandait l'erreur ET la
  valeur dans une seule case. Consigne : « trouve l'erreur, puis écris le bon volume du cône (en cm³, au cm³ près) » +
  piège « on attend le bon volume, pas ce que … a oublié ». Pyramide (pyr-apotheme) : lettres S, A, B, C, O, M et
  segments SO, OM en pointillé (`pyramid(…, { letters: true })`, src/figures.js).
- **polyreg 2** (56 s, q-polyreg-2-rsh) : énoncé raccourci ; le piège ne donne plus 180 − x.
- **eqfrac 2** (👎) : « x = 6 et x = 6 » et étape « x = ? » en double quand le coefficient vaut 1 ; troupeau : étape 2
  « combien de x à droite ? ».
- **decmul 1** (👎) : pas à pas d'une étape qui redisait la question → deux étapes (centimes, puis CHF).
- **Leçon airepyr** (👎) : les 3 défis demandaient l'apothème ; défis en escalier apothème (13) → aire latérale (320)
  → aire totale (144) ; « plus » = toit (240 m²).
- **Robot (4)** : droitesrem-2-nmd (angle mal tracé + « 78° » coupé : angle B borné à 35–65°), vabs-2-n7f (réponse
  1 écartée), cart-3-44r (réponse 0 écartée, piège bien écrit).

## 4. Revue élèves 2026-12-05

- n° 1 Curieux « piscine gonflable » : « de quoi remplir plus de N baignoires de 150 litres » (N arrondi à la dizaine).
- n° 2 vélo à 80 CHF : prix tiré par objet (vélo 400–800, trottinette 80–240, abonnement 80–480).
- n° 6 : indices génériques rel, proba, divcrit → § 1.

## 5. Pas à pas d'une seule étape qui redit la question

Sonde (11e + 1re : 119 formes à une étape ; 9e + 10e + 4e FR : 219). Règle (`guideRedit` + `guideFinale`,
src/engine.js, appliquée dans `finalize`, donc au service seulement : `build` garde le guide pour les contrôles) :
étape unique qui demande la réponse finale, sans formule (=, ÷, ×, fraction, racine, f(…)), et qui, mots de consigne
ôtés (« numéro de la bonne réponse », « fraction acceptée », « au centième », « en cm »…), a au plus 3 mots ou que des
mots de l'énoncé → le guide est retiré ; l'appli montre alors la correction pas à pas (splitSol, src/app.js).
Retirés : **35 formes en 11e–1re** (QCM « numéro de la bonne réponse », formule « exprime i », ensembles
« intersection / réponse / combien », ensco vrai-faux, trigo toboggan, angtri, vol conv-cap…), **39 en 9e–10e–4e FR**.
Les étapes intermédiaires utiles (« Côté (cm) », « Dénominateur commun », « Somme nécessaire ») restent.

## 6. Leçons actives partielles de 11e (questions « plus » ajoutées, sans toucher active.js)

- **vol** : litres (aquarium 50 × 40 × 30 → 60 L) ; Retiens : 1 L = 1 dm³ = 1000 cm³.
- **angles** : triangle de deux rayons (OAB = 66° → 48°), angle plat en trois (48°, 52° → 80°).
- **ucomp** : débit (12 L/min → 0,72 m³/h), masse volumique (920 kg/m³ → 0,92 g/cm³).
- **volcone** : pyramide (base 9, h 4 → 108 cm³), agrandissement (longueurs × 2 → volume × 8).
- **carres** : √(6² + 8²) = 10, ∛64 = 4, dé de 64 cm³ → 96 cm² (le test parcourt les réponses de −12 à 120).
Chaque Retiens dit ce que ces questions présentent (règle du 15.11).

## 7. Contrôle « retours » étendu

Section `retours` déplacée de questions.html vers **revues_eleves.html** (elle a besoin de toutes les sources :
riche_9, riche_10, riche_2c, fr_*). Classes 9, 10, 11, 12, 13, 4e et 3e FR ; filtre `#classes=`. Résultat :
9'048 questions, 12'033 pièges, 7'094 indices, 20'476 étapes, aucun échec.

## Tests

Verts : corrige_valeur (#jeu=co, #jeu=c12, #jeu=rouge&n=4, #jeu=fr), questions (toutes sections), trouve_erreur (après
correction de la consigne volcone : « Trouve l'erreur » avec majuscule, attendu par le test), guides, revues_eleves
(retours compris), pas_a_pas, actives, actives_11, manip, act_retiens, poids (plafonds inchangés), tools/poids.py ordre,
tools/test_nom.py. Pas de page « curieux ». Test ajouté : questions « plus » de ucomp contrôlées dans
`tests/actives.html#section=act_prop11` (comme act_eq1c).

## Reste / à décider

- figs_extremes : « O » coupé par un trait dans repere3d-3-jj (11e) — vu en chargeant toutes les sources dans
  questions.html (section qcm qui échoue aussi dans ce cas : portée du test, pas du contenu).
- volcone 2 : taux d'échec par forme inconnu (les signaux ne donnent pas la forme) ; à revoir après la publication.
- Indices propres : 22 notions faites ; les autres gardent l'indice de la notion filtré (hintFit).
- Remédiation « une plus facile » : hors champ jusqu'à l'ouverture (décision du 04.12 soir).
