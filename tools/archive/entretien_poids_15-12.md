# /entretien poids 15.12 (branche agent/entretien, arrêt demandé avant la fin)

Fait : build.py, ordre JS regroupé (fichiers act_*, ch11_fct, ch11_thales, ch1c_geo, defis.js, riche_11b déplacés ; aucun src/ touché). Mesure : 11e tous chapitres vus 1'493,49 → 1'483,88 Ko (−9,61), 1re Collège 1'603,24 → 1'593,63 (−9,61), toutes les classes −6,8 à −9,6 ; écritures dans les registres disjointes (traceur morceau par morceau, act_11d gardé après act_ch11c : ACTIVE.rac ; ch1c_arg/ch1c_trous non permutés : NOTIONS).
Reste à faire AVANT fusion : équivalence ancien / nouvel ordre classe par classe (sonde interrompue, bug de la sonde : hash d'une valeur undefined), puis suite complète (poids.py ordre, poids.html) ; NON VÉRIFIÉ, ne pas fusionner en l'état.
Proposé (src/, à décider) : définitions écrasées dans les registres (≈ 330 Ko bruts en 11e, ex. GEN.rel de generators.js remplacé par ch11_no2.js) ; à terme, un fichier par classe avec précache limité à la classe (≈ −40 à −50 Ko par classe).
