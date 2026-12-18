# /contenu — correctifs du matin, 18.12.2026 (branche agent/contenu)

Sources : robot de la nuit (`suivi/robot/dernier.json`, 03 h 30) et lecture critique `suivi/lectures/2026-12-18_c9.md`
(9e, ch. 2 Unités et mesures). Les remarques sont des données : chacune a été vérifiée sur le code de master (21d9a1f7,
vrais N3 de la 9e compris) avant correction.

## 1. Robot de la nuit

| Code | Défaut | Cause | Correction |
|---|---|---|---|
| angtri-1-iva (9e) | angle faux : écrit 62°, dessiné 76° | figure de l'isocèle (`iso`, src/riche_9.js) : angle au sommet forcé à 76° au moins | angle au sommet dessiné fidèle ; sous 40° (sommet trop pointu, étiquettes chassées hors du triangle) : dessiné à 40° avec « (pas à l'échelle) » ; triangle plat (> 100°) : arc du sommet plus petit, étiquette au-dessus de la base |
| angles-2-bkk (MP 1re) | angle faux : écrit 46°, dessiné 67° | GF.centralTri : cercle entier, le triangle n'occupait qu'un tiers de la figure ; l'étiquette « 46° » tombait dans l'ouverture de l'angle en A | seul l'arc autour de A et B est tracé (comme la tangente) : triangle 2 × plus grand ; triangle plat : arc en O plus petit |
| angles-2-v03 (MP 1re) | « ? » coupé par un trait | même cause (petit triangle plat) | idem |
| cercthales-2-iu9 (MP 1re) | « 46° » coupé par un trait | GEO.angle : la boîte d'évitement s'arrêtait à la ligne de base, « 46° » posé 0,2 px au-dessus de [OP] | boîte d'évitement avec le bas des lettres (+ 2 px) |
| f2formes-1-q9x (Tle) | valeur triviale (k = 1) | lire-k : k tiré dans −8…8 | k ≠ ±1 ; même défaut corrigé dans dev-k-a et fact-k (sonde : 0 cas sur 1'800 tirages FR et CH) |

Même classe de défaut cherchée (sonde de figures non commitée, FigCheck + contrôle d'angles du robot) : sur 1'262 figures
(angtri 9e N1–N2, angles et cercthales MP 1re) : avant 54 « angle faux » (angtri : 38 au N1, 16 au N2, tous dus au minimum
de 76° ; angles-2 : 2) et 10 « étiquette coupée », après 0 et 0 ; sonde large (4'699 figures : angtri, angles, angtype,
cercthales, quadri, trigo, simil, euclide, isom × N1–N3 × 9e, 10e, 11e, 1re, MP 1re) : « étiquette coupée » 7 → 1. Restent, hors du signalement du robot : isom (3 étiquettes hors du cadre, 7 superposées : « B » et « A' »),
simil-2 (1 cote coupée par un pointillé) → file figures.
Aucune autre figure ne force un angle (seul `GF.slope` borne la pente à 35°, servie avec ≤ 25°).
Robot (tests/bot.html) : une figure marquée « pas à l'échelle » n'est plus mesurée (angles).
Test : section `figs_angles` de tests/enonces.html (isocèles 9e, angle au centre 11e et MP 1re, tangente, f2formes k ≠ ±1).
Captures 360 px : tests/_shots/contenu/robot/ (local).

## 2. Lecture critique 9e ch. 2 (ulong, uaire, uvol, utemps)

1. **Grave, are absent** : Retiens d'uaire « 1 a = 100 m² (carré de 10 m de côté) ; 1 ha = 100 a = 10'000 m² » + exemple
   (jardin de 12,5 m sur 8 m, nombres hors des tirages) ; le défi 2 de la leçon devient « 850 m² en ares » (règle du 15.11 :
   le Retiens ne dit que ce que les défis présentent) ; indices PAR FORME (terrain, conv-ha, rendement, carrelage, largeur-ha…).
2. **Grave, N3 = N2, N1 = N2** : retirés du N3 ce qui recopiait un niveau plus bas : uaire terrain (= N1 en ha), erreur,
   comparer ; uvol somme-cap, intrus ; ulong mixte (« 4 m 56 cm en m ») ; utemps car-h, avion-h, train-h, marathon-s,
   film-s, concert-s (mêmes générateurs qu'au N2) et les -dec (conversion arrondie → N2). Vrai N3 neuf : uaire **largeur-ha**
   (« champ de 2,4 ha, 200 m de long : largeur ? », inverse, plan + pas à pas). N3 : ulong 4, uaire 4, uvol 5, utemps 4 formes.
   N1 / N2 : uaire terrain N1 → N2 et intrus seulement au N1 (une conversion répétée = N1 par la règle) ; utemps match et
   cuisine N1 → N2 (heures en minutes PUIS addition, comme le train le 17.12).
3. **Indices** : indices par forme (indicesForme, 9e seulement) : ulong 9 formes, uaire 7, uvol 7, utemps 3 (match, cuisine,
   train : « Écris d'abord les heures en minutes »). Le N3 « 1 h 40 min en heures » avait déjà l'indice « divise par 60 » sur master.
4. **Messages qui donnent la valeur** : intrus (« Elle vaut 5,6 m, comme les autres » → « Celle-ci est égale à une autre :
   convertis les quatre mesures… ») ; QCM aires et volumes (« Tu as multiplié par 1000 : compte les rangs… ») ;
   monte-charge (« Avec ce nombre de cartons, le monte-charge supporte-t-il encore la charge ? ») ; rendement (« Ta réponse
   est par hectare »).
5. **Leçons** : ulong reçoit un Retiens (t, kg, g, mg ; exemple 750 g = 0,75 kg = 0,00075 t) et son défi 3 demande des tonnes
   (850 kg = 0,85 t) ; uvol : 1 m³ = 1000 dm³ = 1000 L et 1 kL = 1000 L dans le Retiens.
6. **ulong-3 camion** : corrigé et pas à pas écrivent les caisses (34 · 0,25 = 8,5 t) et le total avec le camion vide.
7–9 (faibles, faits) : étape « 4,5 m² en m² ? » de l'intrus remplacée par une mesure à convertir ; bouteilles : division écrite,
   « = » quand elle tombe juste, piège atteignable (1 kL pris pour 1000 dL) ; tournoi : 4 · 24 + 3 · 12 écrit ;
   « Range ces aires » → « Compare ces aires… Laquelle » ; « 450 : 15 » → « 450 ÷ 15 » dans le Retiens d'uvol ;
   piège −8 du monte-charge (inatteignable) retiré. utemps -dec : 1,67 est accepté (round 0,01). Non fait : ulong-1
   comparer (les quatre masses converties ne sont pas écrites).

## 3. Défauts généralisés (9e, 49 notions, 60 tirages × N1–N3, sonde non commitée)

- Message de piège qui contient la réponse : 2 vrais cas hors du chapitre, corrigés (relrep v27-releves « … : −14 °C »,
  fracsimp denom-2ch « 10 au moins ») ; 3 coïncidences (« pas 10 cL » quand la réponse est 10).
- Notions dont toutes les formes ont le MÊME indice : 11 (arith, diagr, prop, angtri, decprob, volpave, proptab, change,
  angtype, ensco, fctlec) ; lus pour angtri : rappel général, pas de contradiction avec le pas à pas → à reprendre par forme.
- Même étiquette de forme au N2 et au N3 : 28 notions (49 formes) ; au N1 et au N2 : 43 notions (108 formes). Beaucoup sont des formes partagées
  avec d'autres nombres (TECH partagé, attributs par niveau) : à lire notion par notion, ce n'est pas l'ampleur des copies.

## 4. Contrôles

diff_attr CH9 --controle : ok, 130 divergences connues (132 avant). difficulte_exp (CH9 ulong, uaire, uvol, utemps) à jour.
Références : suisse 12 notions-profils (f2formes 2e–4e, 9e unités, fracsimp), France 2 (f2formes) — voulues.
Poids 9e 1'137 / 1'138 Ko gzip (+1).

Suite complète (131 pages) : 130 ok au premier passage ; act_9a en échec (réponses attendues des défis modifiés ulong 3 et
uaire 2) → table de réponses du test mise à jour, act_9a et enonces (avec figs_angles) VERTS. Aucun changement de src/
après la suite complète (seuls tests/act_9a.html et tests/enonces.html ont changé ensuite).

## 5. À décider / reste

- Indices par forme pour les 11 notions de 9e à indice unique (arith, diagr, prop, angtri, decprob, volpave, proptab, change,
  angtype, ensco, fctlec) : proposition /contenu prochaine passe.
- Formes de même étiquette N1/N2 (43 notions) et N2/N3 (28 notions) : lecture notion par notion (copies vraies ou TECH partagé).
- ulong-1 comparer : écrire les quatre masses converties dans le corrigé.
- Figures isom (étiquettes hors cadre, superposées) et simil-2 (cote coupée par un pointillé) : file figures.
