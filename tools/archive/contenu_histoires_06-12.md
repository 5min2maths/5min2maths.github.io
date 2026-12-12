# /contenu 06.12 — lot d'histoires (src/histoire.js)

Mission : 40–60 histoires nouvelles, au standard du fichier, sans redite d'une personne ou d'un événement déjà raconté.
Résultat : **60 récits** (115 → 175), en 5 groupes avec sources en commentaire (9e à 13e séries).

## Équilibre
- Types : 22 portraits, 17 événements, 21 anecdotes.
- Femmes (12) : Viazovska, Uhlenbeck, Daubechies, Wang Zhenyi, Shakuntala Devi, Choquet-Bruhat, Marilyn vos Savant,
  Henrietta Leavitt, Margaret Hamilton, Julia Robinson, Britney Gallivan, Katie Bouman (dans le récit du trou noir).
- Hors d'Europe (14) : Wang Zhenyi, June Huh, Yitang Zhang, Sunzi, sona d'Angola (Gerdes), multiplication « éthiopienne »,
  Shakuntala Devi, Āryabhaṭa, Mādhava, Ibn al-Haytham, Seki Takakazu, sangaku, code QR (M. Hara), Alhambra.
- Suisse (12) : Viazovska (EPFL), Argand, Schläfli, Rudolf Wolf, horloge CFF (Hilfiker), tunnel du Saint-Gothard, 51 Pegasi b
  (Mayor, Queloz), Higgs (CERN), Solar Impulse, Duminil-Copin (Genève), Johann Bernoulli (L'Hôpital), Nicolas et Daniel
  Bernoulli (Saint-Pétersbourg).
- France : Chuquet, Lucas (Hanoï), Bourbaki, L'Hôpital, Mandelbrot, Choquet-Bruhat, Duminil-Copin, Poisson (Bortkiewicz).
- XXIe siècle (17) : Viazovska, Hales 2014, Uhlenbeck 2019, Zhang 2013, Huh 2022, Gallivan 2002, Saint-Gothard 2016, Higgs 2012,
  Solar Impulse 2016, Duminil-Copin 2022, ondes gravitationnelles 2015, Perelman, AlphaGo 2016, trou noir 2019, triplets
  booléens 2016, 42 en 2019, le « chapeau » 2023, journée du 14 mars (2019–2020).

## Niveaux (need)
46 récits ont un need (notion du niveau), 14 n'en ont pas (tous niveaux : calcul, numération, angles simples). Chaque récit
est visible sur au moins 4 des 16 profils testés. 23 sont visibles dès la 9e (18 partout), presque tous les autres dès la
10e ou la 11e ; sec. II seulement : la règle de L'Hôpital (4e du Collège, 1re–Tle en France). Seki (systèmes) n'est visible qu'en Suisse (sys2 sans place FR).

## Contrôles
- Lot (tests/_hist_new.html, non suivi) : 200 tirages par récit : valeur finie, jamais 0 ni 1, acceptée par checkAnswer,
  pas de NaN / undefined / notation 1e-7, pas de point décimal dans le texte, ids et need connus, titres uniques.
- Planche des 60 figures relue (Goldbach, gou/gu, Seki et Bayes corrigés).
- Pages explo, hc_contenu, enonces : vertes (06.12, 15 h 30) ; tools/test_nom.py ok.
- Faits : sobres, datés, nuancés quand la source l'est (« aurait réuni » pour Alcuin, légende de Hanoï présentée comme inventée,
  surnoms de la multiplication « éthiopienne »).

## Poids
histoire.js : 73,5 → 108,3 Ko gzip (+34,8 Ko), dans le paquet « x » chargé à la demande (aucun premier écran touché). Si le
paquet devient gênant : découpage par /entretien (par exemple histoires en deux paquets, ou figures à part).

## Idées non faites (pour un prochain lot)
Benford, le Web au CERN (1989), Gladys West, Mary Somerville, Abel, Tusi, tablette YBC 7289, Lo Shu, Erdős.
