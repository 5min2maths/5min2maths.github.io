/* Nom de l'app (26.11, centralisé ; 27.11 : décision de l'enseignant, « Pépite² », dit « Pépite au carré », tools/nom_app.md).
   Seul endroit où il est écrit : en-tête (brand), présentations, textes qui le citent ; build.py le reporte dans le titre de
   la page et le manifeste (docs/). Contrôle : tools/test_nom.py (lancé par tools/run_tests.sh). APP_SHORT : nom sous l'icône
   du téléphone. APP_TITLE : titre de l'onglet. L'ADRESSE de l'app ne change pas (mêmes clés de stockage m2m-*). */
const APP_NAME = "Pépite²";
const APP_SPOKEN = "Pépite au carré"; /* 27.11 : nom dit (lecteurs d'écran, écran d'entrée, Réglages « À propos ») */
const APP_TAGLINE = "Deviens (carrément) une pépite en maths !"; /* 29.11 (décision de l'enseignant) : version unique partout, « (carrément) » rappelle le ² */
/* 28.11 (enseignant) : variante « carrément » (clin d'œil au carré de Pépite²) seulement là où l'élève arrive : écran
   d'ouverture et écran d'entrée ; APP_TAGLINE reste le slogan officiel (réglages, parents, présentations, PDF). */
const APP_TAGLINE_FUN = APP_TAGLINE; /* 29.11 : plus de deuxième slogan */
const APP_SHORT = "Pépite²";
/* 29.11 (décision de l'enseignant, commentaire 2026-11-29T06:49:34.403Z : « on collectionne plusieurs pépites par jour,
   la séance ne peut pas s'appeler Ma pépite du jour ») : libellé de la séance quotidienne, SEUL endroit où il est écrit
   (grand bouton de l'accueil, titre pendant la séance, visite guidée, présentations, parents). TU = forme « Ta … ». */
const SEANCE_LABEL = "Ma fouille du jour"; /* 09.12 (décision de l'enseignant du 08.12) : ex-« Ma récolte du jour » */
const SEANCE_LABEL_TU = "Ta fouille du jour";
const APP_TITLE = "Pépite² · Deviens (carrément) une pépite en maths !";
/* Slogan pour un titre : le mot « pépite » surligné (accueil, présentation). */
const APP_TAGLINE_HTML = APP_TAGLINE.replace("pépite", '<span class="mark">pépite</span>');
const APP_TAGLINE_FUN_HTML = APP_TAGLINE_FUN.replace("pépite", '<span class="mark">pépite</span>');
/* Logo (27.11) : icône en miniature dans l'en-tête (LOGO_MARK) et pépite seule (LOGO_NUGGET), SVG en ligne, décoratifs. Lignes générées par tools/logo/gen_logos.py (variante R6, 30.11 : référence ref6 validée par l'enseignant). */
const LOGO_MARK = '<svg class="logo-mark logo-nug" viewBox="92 150 332 218" aria-hidden="true" focusable="false"><defs><linearGradient id="pgm0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFC21A"/></linearGradient><linearGradient id="pgm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD84D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgm2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC21A"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgm3" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFB300"/></linearGradient><linearGradient id="pgm4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgm5" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A600"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgm6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8890A"/><stop offset="1" stop-color="#C96A00"/></linearGradient><clipPath id="pgmc"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7"/></clipPath></defs><g clip-path="url(#pgmc)"><polygon points="170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3" fill="url(#pgm0)"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="url(#pgm1)"/><polygon points="96,304.1 120,233.7 170,194.1 206,240.3 160,295.3" fill="url(#pgm2)"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="url(#pgm3)"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3" fill="url(#pgm4)"/><polygon points="160,295.3 206,240.3 238,306.3 214,354.7 150,343.7 96,304.1" fill="url(#pgm5)"/><polygon points="238,306.3 332,306.3 380,341.5 300,359.1 214,354.7" fill="url(#pgm6)"/><path d="M224,202.9 C238,199.6 250,191.9 262,183.1 C282,172.1 300,174.3 318,178.7 L312,191.9 C292,189.7 278,191.9 262,200.7 C252,208.4 242,213.9 228,217.2Z" fill="#FFFBE6" opacity="0.95"/><path d="M338,189.7 C356,200.7 372,218.3 392,238.1 L380,244.7 C364,227.1 350,213.9 332,205.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M222,262.3 C250,255.7 286,257.9 320,266.7 C300,279.9 262,282.1 230,277.7Z" fill="#FFF4BF" opacity="0.7"/><path d="M118,262.3 C128,244.7 140,233.7 156,220.5 L162,229.3 C148,242.5 138,253.5 130,271.1Z" fill="#FFFBE6" opacity="0.85"/></g><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#C96A00" stroke-width="1.5" stroke-linejoin="round" opacity=".6"/></svg>';
const LOGO_NUGGET = '<svg viewBox="0 0 512 512"><defs><linearGradient id="pgn0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFC21A"/></linearGradient><linearGradient id="pgn1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD84D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgn2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC21A"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgn3" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFB300"/></linearGradient><linearGradient id="pgn4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgn5" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A600"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgn6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8890A"/><stop offset="1" stop-color="#C96A00"/></linearGradient><clipPath id="pgnc"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7"/></clipPath></defs><ellipse cx="262" cy="382" rx="150" ry="15" fill="#000" opacity=".11"/><g clip-path="url(#pgnc)"><polygon points="170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3" fill="url(#pgn0)"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="url(#pgn1)"/><polygon points="96,304.1 120,233.7 170,194.1 206,240.3 160,295.3" fill="url(#pgn2)"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="url(#pgn3)"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3" fill="url(#pgn4)"/><polygon points="160,295.3 206,240.3 238,306.3 214,354.7 150,343.7 96,304.1" fill="url(#pgn5)"/><polygon points="238,306.3 332,306.3 380,341.5 300,359.1 214,354.7" fill="url(#pgn6)"/><path d="M224,202.9 C238,199.6 250,191.9 262,183.1 C282,172.1 300,174.3 318,178.7 L312,191.9 C292,189.7 278,191.9 262,200.7 C252,208.4 242,213.9 228,217.2Z" fill="#FFFBE6" opacity="0.95"/><path d="M338,189.7 C356,200.7 372,218.3 392,238.1 L380,244.7 C364,227.1 350,213.9 332,205.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M222,262.3 C250,255.7 286,257.9 320,266.7 C300,279.9 262,282.1 230,277.7Z" fill="#FFF4BF" opacity="0.7"/><path d="M118,262.3 C128,244.7 140,233.7 156,220.5 L162,229.3 C148,242.5 138,253.5 130,271.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M172.49 158.88 A47.27 47.27 0 0 1 219.76 206.15" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.5"/><path d="M219.76 206.15 A29.22 29.22 0 0 1 190.54 235.36" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.75"/><path d="M190.54 235.36 A18.06 18.06 0 0 1 172.49 217.31" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.9"/><path d="M172.49 217.31 A11.16 11.16 0 0 1 183.65 206.15" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.95"/><path d="M183.65 206.15 A6.90 6.90 0 0 1 190.54 213.05" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.9"/><path d="M190.54 213.05 A4.26 4.26 0 0 1 186.28 217.31" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.75"/><path d="M186.28 217.31 A2.63 2.63 0 0 1 183.65 214.67" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M183.65 214.67 A1.63 1.63 0 0 1 185.27 213.05" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.45"/></g><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#C96A00" stroke-width="1.5" stroke-linejoin="round" opacity=".6"/><g data-spk="" fill="#fff" stroke="#fff" stroke-linecap="round" opacity=".95"><path d="M262 161.1l30.0 0.0 M262 161.1l15.0 26.0 M262 161.1l-15.0 26.0 M262 161.1l-30.0 0.0 M262 161.1l-15.0 -26.0 M262 161.1l15.0 -26.0" stroke-width="2.2"/><path d="M262 161.1l14.3 8.2 M262 161.1l0.0 16.5 M262 161.1l-14.3 8.2 M262 161.1l-14.3 -8.2 M262 161.1l-0.0 -16.5 M262 161.1l14.3 -8.3" stroke-width="1.4"/><circle cx="262" cy="161.1" r="4.8" stroke="none"/><path d="M368 229.3l22.0 0.0 M368 229.3l11.0 19.1 M368 229.3l-11.0 19.1 M368 229.3l-22.0 0.0 M368 229.3l-11.0 -19.1 M368 229.3l11.0 -19.1" stroke-width="2.2"/><path d="M368 229.3l10.5 6.0 M368 229.3l0.0 12.1 M368 229.3l-10.5 6.0 M368 229.3l-10.5 -6.0 M368 229.3l-0.0 -12.1 M368 229.3l10.5 -6.1" stroke-width="1.4"/><circle cx="368" cy="229.3" r="3.5" stroke="none"/><path d="M206 337.1l18.0 0.0 M206 337.1l9.0 15.6 M206 337.1l-9.0 15.6 M206 337.1l-18.0 0.0 M206 337.1l-9.0 -15.6 M206 337.1l9.0 -15.6" stroke-width="2.2"/><path d="M206 337.1l8.6 4.9 M206 337.1l0.0 9.9 M206 337.1l-8.6 4.9 M206 337.1l-8.6 -4.9 M206 337.1l-0.0 -9.9 M206 337.1l8.6 -5.0" stroke-width="1.4"/><circle cx="206" cy="337.1" r="2.9" stroke="none"/></g></svg>';
const LOGO_SQ2 = '<svg class="splash-sq2" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path transform="translate(358 96) scale(1.1111111111111112)" d="M6 24 C6 4 54 4 54 26 C54 44 22 58 5 86 L58 86" fill="none" stroke="#2457d6" stroke-width="24.299999999999997" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 28.11 (demande de l'enseignant) : icône « pépite » de la taille du texte, à la place de l'emoji 🟡 (bilan, Mes grades,
   en-tête, reprise de sauvegarde, parents, présentation) et pour la pépite qui s'envole. Forme du logo (LOGO_NUGGET), simplifiée
   pour 16 px : sans <defs> ni id (répétable dans une page), aplats dorés, contour brun ; 30.11 : pépite R6, 5 facettes et un reflet ;
   décorative (aria-hidden) ; style : .nug-ic (src/style.css). */
const NUG_IC = '<svg class="nug-ic" viewBox="86 150 344 218" aria-hidden="true" focusable="false"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3 160,295.3" fill="#FFC82E"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="#FFB21A"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="#FFDB5C"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3 238,306.3 160,295.3" fill="#F59E0B"/><polygon points="96,304.1 160,295.3 238,306.3 332,306.3 380,341.5 300,359.1 214,354.7 150,343.7" fill="#D97706"/><path d="M168,218.3 C206,200.7 240,200.7 262,185.3 C284,172.1 304,174.3 320,178.7 L314,196.3 C290,191.9 270,198.5 256,207.3 C230,222.7 200,222.7 176,235.9Z" fill="#FFF8DC" opacity=".95"/><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#9A4A00" stroke-width="14" stroke-linejoin="round"/></svg>';
/* Rectangle d'or du logo (cadre 512) : la boîte de la pépite (ou : pepite) ou le rectangle de la spirale du reflet (ou : reflet). */
const LOGO_PHI = { x: 96.0, y: 158.878, w: 324.0, h: 200.243, ou: "pepite" };
// Catalogue des notions (recalibré le 12.11 sur les référentiels : PER / CO, programme du Collège de Genève 2021,
// PEE de la maturité professionnelle ; correspondance notion → compétences dans tools/referentiels.py).
// CH : [année] (9-11 = CO, 12-13 = 1re-2e du Collège). Pas de mois : l'ordre des chapitres varie d'une école à l'autre.
// again : années suivantes où le référentiel reprend la notion (elle reste proposée dans « Mes notions » ces années-là).
// MP : [année, semestre du PEE] ; absent = comme au CO (notion antérieure) ; null = hors programme MP.
// FR : conservé pour plus tard (France masquée pendant la bêta genevoise).
const THEMES = {
  no: "Nombres et opérations",
  gm: "Grandeurs et mesures",
  fa: "Fonctions et algèbre",
  es: "Espace",
};

const NOTIONS = [
  { id: "prio", theme: "no", label: "Priorités des opérations", ex: "3 + 4 \\cdot 2 = 11", CH: [9], again: [10,11], FR: [6, 1] },
  { id: "rel", theme: "no", label: "Nombres relatifs", ex: "(-3) - 5 \\cdot (-2) = 7", CH: [9], again: [10,11,12], MP: [12, "S1"], FR: [7, 2] },
  { id: "arith", theme: "no", label: "Diviseurs, PGDC et PPMC", ex: "\\text{PGDC}(24 ; 36) = 12", CH: [9], again: [10,12], MP: [12, "S1"], FR: null },
  { id: "fracadd", theme: "no", label: "Fractions : simplifier, additionner", ex: "\\frac{2}{3} + \\frac{1}{4} = \\frac{11}{12}", CH: [9], again: [10,11], MP: [12, "S1"], FR: [7, 4] },
  { id: "diagr", theme: "no", label: "Diagrammes et moyennes", ex: "\\bar{x} = \\frac{\\text{somme}}{\\text{effectif}}", CH: [9], again: [10], FR: null },
  { id: "vol", theme: "gm", label: "Volumes : pavé, prisme, cylindre", ex: "V = A_{\\text{base}} \\cdot h", CH: [9], again: [10,11], FR: [8, 8] },
  { id: "prop", theme: "fa", label: "Proportionnalité, règle de trois", ex: "3 \\text{ kg} \\to 7{,}50 \\text{ CHF}, \\; 5 \\text{ kg} \\to ?", CH: [9], again: [10], FR: [6, 3] },
  { id: "valnum", theme: "fa", label: "Expressions littérales", ex: "3x^2 \\text{ pour } x = -2 \\text{ vaut } 12", CH: [9], again: [10,11], FR: [7, 5] },
  { id: "angtri", theme: "es", label: "Angles des triangles et quadrilatères", ex: "\\alpha + \\beta + \\gamma = 180°", CH: [9], FR: null },
  { id: "fracmul", theme: "no", label: "Fractions : multiplier, diviser", ex: "\\frac{2}{3} \\cdot \\frac{9}{4} = \\frac{3}{2}", CH: [10], again: [11], MP: [12, "S1"], FR: [8, 2] },
  { id: "pct", theme: "no", label: "Pourcentages", ex: "15\\,\\% \\text{ de } 80 = 12", CH: [10], /* 24.11 : plus reprise en 1re (tools/niveau_1c.md) */ FR: [6, 6] },
  { id: "puiss", theme: "no", label: "Puissances", ex: "2^3 \\cdot 2^4 = 2^7", CH: [10], again: [11,12], MP: [12, "S1"], FR: [8, 3] },
  { id: "sci", theme: "no", label: "Notation scientifique", ex: "0{,}0042 = 4{,}2 \\cdot 10^{-3}", CH: [10], again: [11,12], FR: [8, 4] },
  { id: "rac", theme: "no", label: "Racines carrées", ex: "\\sqrt{72} = 6\\sqrt{2}", CH: [10], again: [11], /* 24.11 : 1re = racprop, ratden */ MP: [12, "S1"], FR: [9, 2] },
  { id: "racprop", theme: "no", label: "Racines : propriétés (carrées et cubiques)", ex: "\\sqrt{72} = 6\\sqrt{2}", CH: [11], again: [12] }, // 22.11 : propriétés en 11e seulement
  { id: "disque", theme: "gm", label: "Cercle et disque", ex: "A = \\pi r^2", CH: [10], FR: null },
  { id: "vitesse", theme: "gm", label: "Vitesse, distance, durée", ex: "150 \\text{ km en } 2 \\text{ h} \\to 75 \\text{ km/h}", CH: [10], again: [11], FR: [8, 7] },
  { id: "pyth", theme: "gm", label: "Théorème de Pythagore", ex: "a^2 + b^2 = c^2", CH: [10], again: [11], MP: [12, "S2"], FR: [8, 3] },
  { id: "reduire", theme: "fa", label: "Réduire une expression", ex: "3x + 5 - x + 2 = 2x + 7", CH: [10], again: [11], MP: [12, "S1"], FR: [7, 6] },
  { id: "distrib", theme: "fa", label: "Développer", ex: "(x + 2)(x - 3) = x^2 - x - 6", CH: [10], again: [11], ownCH: [11] /* 16.12 : double distributivité = 11e (plan de 10e : simple seulement) ; « en ce moment » la range avec la 11e */, MP: [12, "S1"], FR: [8, 5] },
  { id: "eq1", theme: "fa", label: "Équations du 1er degré", ex: "3x - 5 = 7 \\iff x = 4", CH: [10], again: [11,12], MP: [12, "S1"], FR: [8, 6] },
  { id: "probeq", theme: "fa", label: "Mettre un problème en équation", ex: "n + (n+1) + (n+2) = 48", CH: [10], again: [11], MP: [12, "S1"], FR: null },
  { id: "echelle", theme: "fa", label: "Échelles et pentes", ex: "1\\,:\\,200 : \\; 3 \\text{ cm} \\to 6 \\text{ m}", CH: [10], FR: [9, 6] },
  { id: "affine", theme: "fa", label: "Fonctions affines", ex: "f(x) = ax + b", CH: [10], again: [11,12], MP: [13, "S1"], FR: [9, 7] },
  { id: "polyreg", theme: "es", label: "Polygones réguliers", ex: "\\text{angle au centre} = \\frac{360°}{n}", CH: [10], FR: null },
  { id: "proba", theme: "no", label: "Probabilités", ex: "P = \\frac{\\text{cas favorables}}{\\text{cas possibles}}", CH: [11], FR: null },
  { id: "volcone", theme: "gm", label: "Volumes : pyramide, cône, boule", ex: "V = \\frac{1}{3} A_{\\text{base}} \\cdot h", CH: [11], FR: null },
  { id: "gquot", theme: "gm", label: "Grandeurs quotients (vitesse, masse volumique, débit)", ex: "\\rho = \\frac{m}{V}", CH: [11], FR: null },
  { id: "thales", theme: "gm", label: "Théorème de Thalès", ex: "\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}", CH: [11], MP: [12, "S2"], FR: [9, 2] },
  { id: "idrem", theme: "fa", label: "Identités remarquables", ex: "(x + 3)^2 = x^2 + 6x + 9", CH: [11], again: [12], MP: [12, "S1"], FR: [9, 3] },
  { id: "factor", theme: "fa", label: "Factoriser", ex: "x^2 - 9 = (x - 3)(x + 3)", CH: [11], again: [12], MP: [12, "S1"], FR: [9, 4] },
  { id: "formule", theme: "fa", label: "Transformer une formule", ex: "v = \\frac{d}{t} \\iff t = \\frac{d}{v}", CH: [11], MP: [12, "S1"], FR: null },
  { id: "eq2", theme: "fa", label: "Équations produit nul", ex: "(x - 2)(x + 5) = 0", CH: [11], MP: [12, "S1"], FR: [9, 5] },
  { id: "eq2disc", theme: "fa", label: "Équations du 2e degré (formule)", ex: "x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}", CH: [11], again: [12], MP: [12, "S1"], FR: [11, 0] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "sys2", theme: "fa", label: "Systèmes de deux équations", ex: "\\begin{cases} x + y = 7 \\\\ x - y = 1 \\end{cases}", CH: [11], again: [12], MP: [12, "S2"], FR: [10, 4] },
  { id: "angles", theme: "es", label: "Angles : parallèles, cercle", ex: "\\widehat{AOB} = 2\\,\\widehat{ACB}", CH: [11], again: [12], MP: [12, "S2"], FR: null },
  { id: "simil", theme: "es", label: "Homothéties et similitudes", ex: "\\text{aires} \\times k^2", CH: [11], again: [12], FR: null },
  { id: "polyop", theme: "fa", label: "Polynômes : développer et réduire", ex: "(2x - 1)^2 - (x + 3)(x - 3)", CH: [12], MP: [12, "S1"], FR: null },
  { id: "factor2", theme: "fa", label: "Factoriser au maximum", ex: "x^3 + 2x^2 - 9x - 18", CH: [12], MP: [12, "S1"], FR: null },
  { id: "eq3", theme: "fa", label: "Équations de degré 3 par factorisation", ex: "x^3 - 4x = 0", CH: [12], MP: null, FR: [10, 3] },
  { id: "sys3", theme: "fa", label: "Systèmes de trois équations", ex: "\\begin{cases} x + y + z = 6 \\\\ \\dots \\end{cases}", CH: [12], MP: [12, "S2"], FR: null },
  { id: "domaine", theme: "fa", label: "Domaine de définition", ex: "f(x) = \\frac{\\sqrt{x - 1}}{x - 3}", CH: [12], MP: [12, "S2"], FR: null },
  { id: "fimg", theme: "fa", label: "Images et préimages", ex: "f(x) = x^2 - 3 : \\; f(2) = 1", CH: [12], MP: [12, "S2"], FR: [10, 2] },
  { id: "f2", theme: "fa", label: "Parabole : zéros et sommet", ex: "f(x) = (x - 1)^2 - 4", CH: [12], MP: [13, "S1"], FR: [10, 6] },
  { id: "f2expr", theme: "fa", label: "Parabole : retrouver l'expression", ex: "f(x) = a(x - x_1)(x - x_2)", CH: [12], MP: [13, "S1"], FR: null },
  { id: "inter", theme: "fa", label: "Intersection de deux graphes", ex: "x^2 = x + 2", CH: [12], MP: [12, "S2"], FR: [10, 7] },
  { id: "ineq2", theme: "fa", label: "Inéquations du 2e degré", ex: "f(x) \\le g(x)", CH: [12], MP: null, FR: [11, 1] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "racinv", theme: "fa", label: "Fonctions racine carrée et inverse", ex: "\\sqrt{x} = x - 2", CH: [12], MP: null, FR: null },
  { id: "euclide", theme: "es", label: "Théorèmes d'Euclide et de la hauteur", ex: "h^2 = p \\cdot q", CH: [12], MP: [12, "S2"], FR: null },
  { id: "droitesrem", theme: "es", label: "Droites remarquables du triangle", ex: "CG = \\frac{2}{3}\\,CM", CH: [12], MP: [12, "S2"], FR: null }, /* 26.11 (agent trousmp) : MP 1re, S2.GE.02 (Chap04 Géométrie) ; formes hors du cours MP : HORS_MP (src/engine.js) */
  { id: "trigo", theme: "es", label: "Trigonométrie du triangle rectangle", ex: "\\sin \\alpha = \\frac{\\text{opposé}}{\\text{hypoténuse}}", CH: [12], MP: [12, "S2"], FR: [9, 7] },
  { id: "polydiv", theme: "fa", label: "Division de polynômes", ex: "P(a) = \\text{reste de } P : (x - a)", CH: [13], MP: null, FR: null },
  { id: "polyfact", theme: "fa", label: "Factoriser un polynôme, racine évidente", ex: "x^3 - 7x + 6 = 0", CH: [13], MP: null, FR: null },
  { id: "fracrat", theme: "fa", label: "Fractions rationnelles", ex: "\\frac{1}{x-2} + \\frac{1}{x+2}", CH: [13], MP: [12, "S1"], FR: null },
  { id: "eqrat", theme: "fa", label: "Équations rationnelles", ex: "\\frac{3}{x - 1} = \\frac{2}{x + 4}", CH: [13], MP: null, FR: null },
  { id: "ineq", theme: "fa", label: "Inéquations du 1er degré", ex: "-2x + 5 \\le 11", CH: [12], MP: null, FR: [10, 7] },
  { id: "recip", theme: "fa", label: "Composition et réciproque", ex: "(f \\circ g)(x) = f(g(x))", CH: [13], MP: null, FR: [11, 3] },
  { id: "absval", theme: "fa", label: "Valeur absolue", ex: "|x - 3| = 5", CH: [12], MP: null, FR: [10, 6] },
  { id: "homog", theme: "fa", label: "Fonctions homographiques", ex: "f(x) = \\frac{2x + 1}{x - 3}", CH: [13], MP: null, FR: null },
  { id: "trigfn", theme: "fa", label: "Fonctions trigonométriques", ex: "f(x) = 3\\sin(2x)", CH: [13], MP: null, FR: [12, 5] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "expo", theme: "fa", label: "Exponentielles", ex: "2^x = 32 \\iff x = 5", CH: [13], MP: null, FR: [11, 4] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "log", theme: "fa", label: "Logarithmes", ex: "\\log_2 8 = 3", CH: [13], MP: null, FR: [12, 3] },
  { id: "trigcercle", theme: "es", label: "Cercle trigonométrique, radians", ex: "180° = \\pi \\text{ rad}", CH: [13], MP: [13, "S2"], FR: [11, 5] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "trigeq", theme: "es", label: "Équations trigonométriques", ex: "\\sin x = \\frac{1}{2}", CH: [13], MP: [13, "S2"], FR: [12, 5] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "sinlaw", theme: "es", label: "Triangle quelconque (sinus, cosinus)", ex: "c^2 = a^2 + b^2 - 2ab\\cos\\gamma", CH: [13], MP: [13, "S2"], FR: [11, 3] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "cart", theme: "es", label: "Distance et milieu", ex: "d(A,B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}", CH: [13], MP: null, FR: [10, 5] },
  { id: "droites", theme: "es", label: "Équations de droites", ex: "y = mx + h", CH: [13], MP: null, FR: null },
  { id: "cercle", theme: "es", label: "Équations de cercles", ex: "(x - a)^2 + (y - b)^2 = r^2", CH: [13], MP: null, FR: [11, 8] }, // 22.11 : FR 1re/Tle (tools/premiere_terminale_fr.md)
  { id: "stats", theme: "no", label: "Statistiques (moyenne, médiane, écart-type)", ex: "\\bar{x}, \\text{ médiane}, \\sigma", CH: null /* 24.11 : ouverte à la 4e du Collège ; 25.11 (audit niveau) : retirée, niveau CO (moyenne de 5 nombres) : la 4e a « statdesc » (src/ch4c_ana.js) */, MP: [13, "S2"], FR: [10, 8] },
];

function placeOf(n, profile) {
  if (profile.system === "CH" && profile.track === "mp" && profile.grade >= 12 && n.MP !== undefined) return n.MP;
  return n[profile.system];
}

// Niveaux proposés à l'élève : clé interne (système + année) et libellé.
const SYSTEMS = {
  CH: { label: "Suisse romande", grades: [[9, "9e"], [10, "10e"], [11, "11e"], [12, "1re (sec. II)"], [13, "2e (sec. II)"], [14, "3e (sec. II)"], [15, "4e (sec. II)"]] },
  // 22.11 : 3e et 4e du Collège (grade 14, 15). Programme : tools/programme_3e_4e_college.md.
  // 24.11 : aussi MP 3e et 4e (grade 14, 15, track « mp » : src/ch_mp3.js, src/ch_mp4.js) ; le moteur distingue par la filière (placeOf).
  // 05.12 soir (enseignant : « dans l'app on doit voir les deux profils, Suisse et France ») : France proposée, classes PRÊTES
  // seulement (collège 6e–3e et 2nde) ; 1re et Tle en préparation, visibles par l'aperçu …/#france (SYSTEMS_HIDDEN.FR complet).
  FR: { label: "France", grades: [[6, "6e"], [7, "5e"], [8, "4e"], [9, "3e"], [10, "2nde"], [11, "1re"], [12, "Tle"]] }, /* 06.12 (enseignant) : 1re et Tle « prêtes pour le test », visibles */
};
// 22.11 : systèmes définis mais pas proposés dans l'interface (France : collège rendu jouable, ouverture à décider).
// Sert au moteur (Mathélo, libellés de classe) et aux tests avec des profils { system: "FR", grade: 6…9 }.
// 25.11 (audit France, tools/france.md) : terminale ajoutée (notions de src/fr_lycee.js placées en 12).
const SYSTEMS_HIDDEN = { FR: { label: "France", grades: [[6, "6e"], [7, "5e"], [8, "4e"], [9, "3e"], [10, "2nde"], [11, "1re"], [12, "Tle"]] } };

// Usages français (25.11, audit France : tools/france.md § 4). Appliqué aux textes d'un profil FR seulement (Engine.finalize,
// rendu de l'app) ; jamais pour un profil suisse. Idempotent. Sans décision de l'enseignant : seulement ce qui est un défaut
// certain pour un élève français (monnaie, séparateur des milliers, sigles PGDC / PPMC, « préimage », « mise en évidence »).
// Genève → Lyon : énoncés seulement (FR_QWORDS, frLocalQ) ; un seul énoncé au catalogue français le 25.11 : une cycliste « part de Genève »). Les énoncés propres à la
// Suisse (change EUR ↔ CHF, TVA suisse) sont écartés du tirage par horsCO (src/engine.js), pas traduits.
// Produit : × en France (décision du 25.11, frTimes) ; laissé pour décision : « cercle de Thalès ».
const FR_WORDS = [
  [/\ben (CHF|francs)\b/g, "en euros"], [/\bCHF\b/g, "€"], [/au franc près/g, "à l'euro près"], [/(\d|\\\)) francs\b/g, "$1 euros"], [/\bde francs\b/g, "d'euros"],
  [/produit \(·\), quotient \(:\)/g, "produit (×), quotient (÷)"], /* 26.11 (revue p4, n° 10 : rappel de tradexpr, 5e FR) */
  [/\bapprentis\b/g, "élèves"],
  /* 07.12 (testeur collège FR, 3e ronde, n° 5) : usages scolaires suisses */
  [/\bcourse d'école\b/g, "sortie scolaire"], [/\bcourses d'école\b/g, "sorties scolaires"], [/\bAu camp de ski\b/g, "En classe de neige"], [/\b(au|en) camp de ski\b/g, "en classe de neige"], [/\bcamp de ski\b/g, "séjour au ski"], [/\blogarithme naturel\b/g, "logarithme népérien"], /* 07.12 (testeur lycée FR, 3e ronde, n° 9) */ /* 26.11 soir (revue des élèves joués, n° 13 : « Sondage auprès de 40 apprentis » en 4e FR, école professionnelle suisse) */
  /* 25.11 (couverture France) : équation réduite y = mx + p ; « côtés de l'angle droit » (cathètes : usage suisse) ;
     « ensemble de définition » (domaine de définition : usage suisse ; « l'aire du domaine » inchangé). */
  [/\bmx \+ h\b/g, "mx + p"], [/\b([Ll])es cathètes\b/g, "$1es côtés de l'angle droit"], [/\bcathètes\b/g, "côtés de l'angle droit"], [/\b([Uu])ne cathète(?![a-zà-ÿ])/g, "$1n côté de l'angle droit"] /* 30.11 (revue, q-pyth-2-vxq : « une côté ») */, [/\b([Ll])a cathète(?![a-zà-ÿ])/g, "$1e côté de l'angle droit"], [/\bcathète(?![a-zà-ÿ])/g, "côté de l'angle droit"], [/\bCathètes\b/g, "Côtés de l'angle droit"], [/\bCathète(?![a-zà-ÿ])/g, "Côté de l'angle droit"] /* 04.12 (/contenu) : en tête de phrase (« Cathètes 6 et 8 » des leçons) */,
  [/\b([Ll])e domaine de définition\b/g, "$1'ensemble de définition"], [/\bdu domaine de définition\b/g, "de l'ensemble de définition"], [/\bdomaine de définition\b/g, "ensemble de définition"], [/\bdu domaine de (?=\\\()/g, "de l'ensemble de définition de "],
  [/Irréductible : on divise par le PGDC\./g, "Irréductible : on simplifie tant que le numérateur et le dénominateur ont un diviseur commun."] /* 07.12 nuit (ronde 6, n° 11) : pas de PGCD au collège français */,
  [/Par le PGDC de (\d+) et (\d+), qui vaut (\d+)/g, "Par $3, le plus grand nombre qui divise à la fois $1 et $2"], [/PGDC de (\\\(\d+\\\)) et (\\\(\d+\\\)) : /g, "Plus grand diviseur commun de $1 et $2 : "],
  [/PGDC/g, "PGCD"], [/PPMC/g, "PPCM"],
  /* 26.11 soir (vraisemblance, profils séparés) : « arrondie au franc supérieur (€) », « pas des francs », « Sur 50 apprentis
     interrogés » (apprenti = filière professionnelle suisse ; en France, élèves de collège et de lycée). */
  [/\bau franc (supérieur|inférieur)\b/g, "à l'euro $1"], [/\bdes francs\b/g, "des euros"], [/\b([Cc]haque|[Uu]n|[Pp]ar) franc\b/g, "$1 euro"],
  [/\b([Aa])pprenti(e?)(s?)\b/g, (m, a, e, p) => (a === "A" ? "É" : "é") + "lève" + p],
  [/\b([Ll])a préimage\b/g, (m, a) => a + "'antécédent"], [/\b([Uu])ne seule préimage\b/g, (m, a) => a + "n seul antécédent"],
  [/\b([Uu])ne préimage\b/g, (m, a) => a + "n antécédent"], [/\b([Ss])a préimage\b/g, (m, a) => a + "on antécédent"], [/\b([Pp]lus) (grande|petite) préimage\b/g, (m, a, b) => a + " " + b.slice(0, -1) + " antécédent"],
  [/\bpréimages\b/g, "antécédents"], [/\bPréimages\b/g, "Antécédents"], [/\bpréimage\b/g, "antécédent"], [/\bPréimage\b/g, "Antécédent"],
  [/\b([Ff])actorise \(mise en évidence\)/g, "$1actorise (facteur commun)"],
  [/\b([Mm])ise en évidence d(?:e |')/g, (m, a) => (a === "M" ? "F" : "f") + "actorisation par "],
  [/\b([Mm])ise en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "acteur commun"], [/\b([Mm])ets en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "actorise"],
  [/\b([Aa])près ((?:(?!en évidence)[^.;!?]){1,40}?) en évidence\b/g, "$1près factorisation par $2"], [/\b([Mm])ettre en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "actoriser"], [/\b([Mm])et(s|tre|) ((?:(?!en évidence)[^.;!?]){1,40}?) en évidence\b/g, (m, a, t, x) => (a === "M" ? "F" : "f") + "actorise" + (t === "tre" ? "r" : "") + " par " + x] /* 26.11 soir : aussi « on met (x + 4) en évidence » */, [/\bmettant en évidence\b/g, "factorisant"], [/\b([Oo]n) met en évidence\b/g, "$1 factorise"] /* 05.12 nuit : « on met en évidence. » sans complément (eq2, 1re) */, [/\bmis en évidence\b/g, "mis en facteur"],
  /* 07.12 nuit (testeur lycée FR) : « zéros » devenus « racines » mais « (séparés par « ; ») » resté au masculin ; « axe des x » */
  [/\(séparés par « ; »\)/g, "(sépare-les par « ; »)"], [/\bl'axe des x\b/g, "l'axe des abscisses"], [/\bl'axe des y\b/g, "l'axe des ordonnées"],
  /* 07.12 nuit (testeur collège FR) : libellés suisses (« monômes », « fonction du premier degré ») */
  [/\bTrouve le monôme M\b/g, "Trouve l'expression M"] /* 07.12 nuit (ronde 6, n° 15) */,
  [/\bMultiplier des monômes\b/g, "Produits d'expressions littérales"], [/\b([Ff])onction du premier degré(?![a-zé])/g, "$1onction affine"], [/\b([Ff])onctions du premier degré(?![a-zé])/g, "$1onctions affines"], /* \b après « é » ne marche pas sans drapeau u (2e ronde) */ [/(?<![\wÀ-ÿ])([ÉE])cris le monôme\b/g, "$1cris l'expression"], [/\bce monôme\b/g, "cette expression"],
  /* 07.12 nuit (testeur collège FR) : « amplifier » une fraction est du vocabulaire suisse et belge ; en France, on parle de
     fractions égales et on multiplie le numérateur et le dénominateur par un même nombre. */
  [/\bAmplifier et simplifier une fraction\b/g, "Fractions égales, simplifier une fraction"], [/\bAmplifier une fraction\b/g, "Écrire une fraction égale"],
  [/\b([Aa])mplifier, c'est multiplier\b/g, (m, a) => (a === "A" ? "É" : "é") + "crire une fraction égale, c'est multiplier"], [/\bAmplifier, /g, "Fractions égales, "],
  [/\b(?:le )?facteur d'amplification\b/g, "le nombre par lequel on a multiplié"], [/ \(amplifier\)/g, ""],
  [/\(amplifiée par /g, "(numérateur et dénominateur multipliés par "], [/\ba-t-on amplifié /g, "a-t-on multiplié le numérateur et le dénominateur de "],
  [/\ben amplifiant\b/g, "en multipliant le numérateur et le dénominateur par un même nombre"],
  [/\b([Oo]n|[Pp]uis) amplifie (la|chaque)\b/g, "$1 multiplie le numérateur et le dénominateur de $2"], [/\bAmplifie (la|\\\()/g, "Multiplie le numérateur et le dénominateur de $1"],
  [/\b([Oo]n|[Pp]uis) amplifie\b/g, "$1 multiplie le numérateur et le dénominateur"], [/\bamplifier par\b/g, "multiplier le numérateur et le dénominateur par"],
  [/\bAmplifier\b/g, "Fractions égales"], [/\bamplifier\b/g, "multiplier le numérateur et le dénominateur"], [/\bAmplifie\b/g, "Multiplie le numérateur et le dénominateur"], [/\bamplifie\b/g, "multiplie le numérateur et le dénominateur"],
  /* 26.11 (audit lycée, tools/archive/audit_fr_lycee_26-11.md) : « graphe » → courbe (représentative), « axe horizontal / vertical »
     → axe des abscisses / des ordonnées, « composantes » d'un vecteur → coordonnées, « zéro(s) » d'une fonction → racine(s)
     (au lycée seulement : FR_ZERO ci-dessous). */
  [/\b([Ll])e graphe\b/g, "$1a courbe"], [/\bau graphe\b/g, "à la courbe"], [/\bdu graphe\b/g, "de la courbe"], [/\b([Ll])es graphes\b/g, "$1es courbes"],
  [/\bdes graphes\b/g, "des courbes"], [/\b([Ss])on graphe\b/g, "$1a courbe"], [/\bun graphe\b/g, "une courbe"],
  [/\bdeux graphes\b/g, "deux courbes"], [/(?<!d')\baxe horizontal\b(?! de symétrie)/g, "axe des abscisses"], [/(?<!d')\baxe vertical\b(?! de symétrie)/g, "axe des ordonnées"],
  [/\\\)\s+en évidence\b/g, "\\) en facteur"], [/\b([Ll])e domaine de (?=[a-z] ∘)/g, "$1'ensemble de définition de "],
  [/\b([Cc])omposante(s?)\b/g, "$1oordonnée$2"],
];
/* 26.11 (audit lycée) : « zéro(s) » d'une fonction → racine(s), au lycée seulement (au collège, « racine » évoque la racine
   carrée) ; le nombre zéro et les zéros d'un nombre écrit (« complète par des zéros », « compte les zéros ») restent.
   Lu par frIdTxt (questions, Engine.finalize) et frDom (leçons, src/app.js) pour une classe française ≥ 2nde. */
const FR_ZERO = [
  /* 07.12 nuit (testeur FR ronde 6, n° 2 : « Le nombre de les valeurs qui annulent le dénominateur est le nombre de chiffres ») : pas les zéros d'un nombre écrit */
  [/(?<!nombre d(?:e |'))\b(?:le |les |des )?zéro(s?) du (numérateur|dénominateur)\b(?! est le nombre| (?:que|qu'il y a|de la puissance))/g, (m, p, w) => (p ? "les valeurs qui annulent" : "la valeur qui annule") + " le " + w],
  [/\b([Ll])e plus (petit|grand) zéro\b/g, "$1a plus $2e racine"], [/\b([Ss])on plus (petit|grand) zéro\b/g, "$1a plus $2e racine"], [/\b([Uu])n seul zéro\b/g, "$1ne seule racine"],
  [/\b([Pp]lus) (petit|grand) zéro\b/g, "$1 $2e racine"], [/\bzéro évident\b/g, "racine évidente"],
  [/\bzéro (positif|négatif|entier)\b/g, (m, a) => "racine " + { positif: "positive", "négatif": "négative", entier: "entière" }[a]],
  [/\b([Ll])e zéro\b/g, "$1a racine"], [/\b([Uu])n zéro\b/g, "$1ne racine"], [/\b([Ss])on zéro\b/g, "$1a racine"], [/\bdu zéro\b/g, "de la racine"], [/\bau zéro\b/g, "à la racine"],
  [/\bchaque zéro\b/g, "chaque racine"], [/\bZéro(?= \?| de )/g, "Racine"],
  [/\b([Tt])ous les zéros de\b/g, "$1outes les racines de"], [/(?<!(?:avec|par|ajouter|ajoute|ompte|omplète|tous|Tous) )\b(les|Les|des|ses|Ses|aux|deux|ces) zéros\b(?! après| <b>après| : le 1)/g, "$1 racines"], [/\bde zéros (?=\\\(|[-\d−])/g, "de racines "],
  [/\bZéros :/g, "Racines :"] /* 07.12 nuit (ronde 6, n° 14) */, [/\bzéros (?=\\\()/g, "racines "], [/\bzéro (?=\\\()/g, "racine "], [/\bracines sont inclus\b/g, "racines sont incluses"], [/\bracines sont exclus\b/g, "racines sont exclues"] /* 07.12 : « exclues » (ronde 6, n° 4) */, [/\bracines sont compris\b/g, "racines sont comprises"], [/\bQuels sont (les|ses|leurs) racines/g, "Quelles sont $1 racines"], [/(racines de [^,;.]{1,12}, pas) ceux\b/g, "$1 celles"], [/\bQuel est (sa|la) plus (petite|grande) racine/g, "Quelle est $1 plus $2 racine"],
  /* 07.12 (testeur FR ronde 7, n° 13 : « Combien de zéros a le trinôme », « Zéros ? », « zéros compris », « zéro de f' ») : le zéro
     d'une fonction en tête de phrase ou d'étape (« Zéros : », « Zéro du numérateur », « Zéros de f'' »), espaces insécables compris */
  [/\bZéros(?=[\s\u00a0\u202f]*(?::|\?|\\\(|\(|de\b|du\b|lus\b|x₁))/g, "Racines"], [/\bRacines lus\b/g, "Racines lues"],
  [/\bZéro(?=[\s\u00a0\u202f]*(?::|\?|\\\(|du\b|de\b|double\b|en\b|utile\b|non nul\b|positif\b|négatif\b|p\b))/g, "Racine"],
  [/\bRacine (positi|négati)f\b/g, "Racine $1ve"], [/\bRacine non nul\b/g, "Racine non nulle"],
  [/\bzéros compris\b/g, "racines comprises"], [/\bzéros exclus\b/g, "racines exclues"], [/\bpas de zéro\b/g, "pas de racine"], [/\bzéro de f'/g, "racine de f'"], [/\bdéfinition, zéros,/g, "définition, racines,"],
  [/\bCombien de zéros\b/g, "Combien de racines"], [/\bNombre de zéros\b/g, "Nombre de racines"], [/\baucun zéro\b/g, "aucune racine"],
  [/deux zéros ; Δ = 0 : un ; Δ < 0 : aucun\b/g, "deux racines ; Δ = 0 : une ; Δ < 0 : aucune"], [/(racines[^.]{0,40}) entre eux\b/g, "$1 entre elles"],
];
const frZero = (t) => FR_ZERO.reduce((a, [re, by]) => a.replace(re, by), t);
/* 27.11 (décision de l'enseignant, n° 18) : en 4e et en 3e françaises, le « zéro » d'une fonction se dit « antécédent de 0 »
   (le collège ne parle ni de zéro ni de racine d'une fonction). Formes du sens « fonction » seulement (lectgraph, fimg,
   affine, leçons) ; le nombre zéro (« loin de zéro », « complète par des zéros », « autant que de zéros ») reste. Lycée :
   « racine » (FR_ZERO) ; Suisse : inchangé. Lu par frIdTxt (questions) et frDom (leçons, écrans, src/app.js). */
const FR_ZERO_COL = [
  [/\bCombien de zéros (\\\(.*?\\\)) a-t-elle\s*\?/g, "Combien 0 a-t-il d'antécédents par $1 ?"],
  [/\b([Ss]on|[Ll]e) plus (petit|grand) zéro\b/g, "$1 plus $2 antécédent de 0"], [/\b([Pp]lus) (petit|grand) zéro\b/g, "$1 $2 antécédent de 0"],
  [/\bzéro (positif|négatif|entier)\b/g, "antécédent de 0 $1"], [/\(le zéro\)/g, "(l'antécédent de 0)"],
  [/\b([Ll])e zéro d(?:e |')(?=\\\(|[a-z]\b|la fonction|une fonction)/g, "$1'antécédent de 0 par "],
  [/\b([Ll]es|[Dd]es|[Ss]es) zéros d(?:e |')(?=\\\(|[a-z]\b|la fonction|une fonction|la parabole)/g, "$1 antécédents de 0 par "],
  [/\b([Uu]n) zéro\b(?= \(| se lit)/g, "$1 antécédent de 0"],
  [/\b([Ll]es|[Dd]es|[Ss]es) zéros\b(?= \\\(| \(f| \(\\\(f| sont (?:exclus|inclus|solutions|symétriques|les|\d|\\\()| sur (?:un|le) graphique| [-−\d])/g, "$1 antécédents de 0"],
  [/\bZéros :/g, "Antécédents de 0 :"], [/\bzéros (?=\\\()/g, "antécédents de 0 "],
];
const frZeroCol = (t) => FR_ZERO_COL.reduce((a, [re, by]) => a.replace(re, by), t);
function frThouPart(t, tex) {
  return tex ? frTimes(t.replace(/\\text\{['’]\}/g, "\\,").replace(/(\d)['’](?=\d{3}(?!\d))/g, "$1\\,"))
    : t.replace(FR_TUPLE_DOT, (m, a, sp) => a + sp + "\u22c5") /* 07.12 : produit scalaire de n-uplets, point « ⋅ » gardé */.replace(/\\text\{['’]\}/g, "\u202f").replace(/(\d)['’](?=\d{3}(?!\d))/g, "$1\u202f").replace(/(\d|\)|\?|[²³])\s·\s(?=[\d(?π…]|[a-zA-Z](?![A-Za-zÀ-ÿ]))/g, "$1 × ").replace(/(^|[^A-Za-zÀ-ÿ0-9])([a-zA-Zπ][²³]?)\s·\s(?=[\d(π…]|([a-zA-Z])(?![A-Za-zÀ-ÿ]))/g, (m, a, l, r) => (/^[nuvw]$/.test(l) && /^[nuvw]$/.test(r || "") ? m : a + l + " × ")); /* 07.12 (testeur lycée FR, 3e ronde, n° 5) : « n · u », « u · v » = produit scalaire, gardé */ /* 07.12 nuit (testeur collège FR) : aussi π · r², n · …, r² · h */ /* 25.11 soir : produit seulement (nombres, lettres isolées, parenthèses), pas les séparateurs de l'interface (« Mathélo · provisoire ») */
}
/* 25.11 (décision de l'enseignant) : en France, le produit s'écrit × et non avec le point médian. Le produit scalaire
   (formule avec \vec ou \overrightarrow) garde son point. */
/* 07.12 nuit (testeur lycée FR, M1) : coefficients et exposants 1 laissés par les générateurs (« e^{1} », « −1 × 3^n », « \frac{-1\pi}{3} »,
   « + (−1) × 2π », « 2a x^{1} ») ; pas « a^{1} = a » seul (règle des puissances). */
const FR_UN = [[/\be\^\{1\}/g, "e"], [/(\d|[a-z])( ?)x\^\{1\}(?![\d])/g, "$1$2x"], [/(^|[=(]\s*)-1 \\(?:times|cdot) (?=(?!10\^)\d+\^)/g, "$1-"], [/(^|[=(]\s*)1 \\(?:times|cdot) (?=(?!10\^)\d+\^)/g, "$1"] /* 07.12 : pas la notation scientifique (1 × 10^n) */,
  [/\\frac\{-1\\pi\}/g, "-\\frac{\\pi}"], [/\\frac\{1\\pi\}/g, "\\frac{\\pi}"], [/\+ \(-1\) \\(?:times|cdot) /g, "- "], [/\\frac\{-1 \\(?:times|cdot) /g, "-\\frac{"]];
/* 07.12 nuit (testeur leçons FR, n° 2 : « (1 ; 2 ; 2) × (2 ; 0 ; −1) » dans pscal3d) : entre deux n-uplets de coordonnées
   « (… ; …) · (… ; …) », le point est un produit scalaire : il reste « · », comme avec \\vec. */
const FR_TUPLE_DOT = /(\((?:[^()]|\([^()]*\))*;(?:[^()]|\([^()]*\))*\))(\s*)(?:\\cdot|·)(?=\s*\((?:[^()]|\([^()]*\))*;)/g;
function frTimes(t) { t = FR_UN.reduce((a, [re, by]) => a.replace(re, by), t); if (/\\vec|\\overrightarrow/.test(t)) return t;
  const keep = []; t = t.replace(FR_TUPLE_DOT, (m, a, sp) => { keep.push(m); return "\u0000" + (keep.length - 1) + "\u0000"; });
  return t.replace(/\\cdot(?![a-zA-Z])/g, "\\times").replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]); }
const frWords = (t) => FR_WORDS.reduce((a, [re, by]) => a.replace(re, by), t);
/* formule seule (préfiltre MathJax) */
function frLocalPart(t, tex) { return frWords(frThouPart(t, tex)); }
/* texte avec formules \( … \) : milliers selon le mode, puis les mots sur tout le texte (« mets \(t\) en évidence ») */
function frLocal(s) {
  if (typeof s !== "string" || !s) return s;
  return frWords(s.split(/(\\\([\s\S]*?\\\))/).map((t, i) => frThouPart(t, i % 2 === 1)).join(""));
}
/* Énoncés de questions seulement (25.11 soir : « Collège de Genève » devenait « Collège de Lyon » dans la présentation
   aux enseignants) : les lieux suisses d'un énoncé deviennent français ; l'interface et les pages genevoises, jamais. */
const FR_QWORDS = [[/\bGenève–Berne\b/g, "Lyon–Grenoble"] /* 26.11 soir : « trajet Lyon–Berne » */, [/\bGenève\b/g, "Lyon"], [/\bLa Brévine\b/g, "Mouthe"] /* 26.11 soir : village du Jura suisse ; Mouthe (Doubs), son équivalent français */];
/* 26.11 (audit lycée) : textes d'une question française selon la notion (Engine.finalize) : ordonnée à l'origine p (et non h)
   dans les équations de droites ; produit écrit × (et non ·) hors du produit scalaire de deux vecteurs (AB · AC, u · v). */
const FR_ORD_P = new Set(["droites", "droitesinter"]);
/* 07.12 (testeur FR ronde 7, n° 10) : dès la 3e, et aussi la tangente, la sécante et la droite d'une notion du lycée
   (tabval, cart, tauxvar, nbderive, derivregles, tangente, continuite, derivseconde, primitives, aireint, lnexp) ; la pente
   d'une route, d'une rampe ou d'une luge reste (pyth, trigo et cos4e ne sont pas dans la liste). */
const FR_PENTE = new Set(["affine", "droites", "droitesinter", "affzero", "fimg", "modaff", "linfn", "tabval", "cart", "tauxvar", "nbderive", "derivregles", "tangente", "continuite", "derivseconde", "primitives", "aireint", "lnexp"]);
const FR_PENTE_W = [[/\bde la pente\b/g, "du coefficient directeur"], [/\bà la pente\b/g, "au coefficient directeur"], [/\bPentes\b/g, "Coefficients directeurs"], [/\b([Ll])a pente est (positive|négative|nulle)\b/g, (m, l, a) => (l === "L" ? "Le" : "le") + " coefficient directeur est " + { positive: "positif", "négative": "négatif", nulle: "nul" }[a]],
  [/\b([Ll])a pente\b/g, (m, l) => (l === "L" ? "Le" : "le") + " coefficient directeur"], [/\b([Uu])ne pente\b/g, (m, u) => (u === "U" ? "Un" : "un") + " coefficient directeur"],
  [/\b([Ss])a pente\b/g, (m, x) => (x === "S" ? "Son" : "son") + " coefficient directeur"], [/\b([Ll]es|[Dd]es|[Ss]es|[Ll]eurs) pentes\b/g, "$1 coefficients directeurs"],
  [/\b(de|même|Même|même|une même) pente\b/g, "$1 coefficient directeur"], [/\bPente\b/g, "Coefficient directeur"], [/\bpente\b/g, "coefficient directeur"],
  /* 07.12 nuit (non-régression 7, n° 4 : « Quelle est le coefficient directeur », « la même coefficient directeur », « est positive ») : accords */
  [/\b([Qq])uelle (est )?(le |un )?coefficient directeur/g, (m, q, e, d) => q + "uel " + (e || "") + (d || "") + "coefficient directeur"], [/\b([Ll])a même coefficient directeur/g, "$1e même coefficient directeur"],
  [/\b([Uu])ne même coefficient directeur/g, (m, u) => (u === "U" ? "Un" : "un") + " même coefficient directeur"], [/\b([Cc])ette coefficient directeur/g, "$1e coefficient directeur"],
  [/([Cc]oefficients? directeurs?(?: (?:est|sont|sera|soit|reste))?(?: (?:strictement|bien|très|plus|moins))?) (positive|négative|nulle|grande|petite|égale)(s?)\b/g, (m, a, adj, pl) => a + " " + { positive: "positif", "négative": "négatif", nulle: "nul", grande: "grand", petite: "petit", "égale": "égal" }[adj] + pl],
  [/(Coefficients directeurs [^.;]{1,30}?) différentes\b/g, "$1 différents"] /* 07.12 (ronde 7, n° 10) : « Pentes 1 et −1 : différentes » */,
  [/(coefficient directeur[^.;]*?, l'autre) (positive|négative)\b/g, (m, a, adj) => a + " " + (adj === "positive" ? "positif" : "négatif")]];
function frIdTxt(id, s, grade) {
  if (typeof s !== "string" || !s) return s;
  if (grade >= 10) s = frZero(s); else if (grade >= 8) s = frZeroCol(s); /* 27.11, n° 18 : 4e–3e, « antécédent de 0 » */
  /* 07.12 nuit (testeur FR ronde 6, n° 3 : « x = 7/4 p. ») : jamais l'unité d'heure, après un nombre ou une formule */
  /* 07.12 nuit (testeur FR ronde 6, n° 9) : au lycée, la « pente » d'une droite est son coefficient directeur (programme de 2nde) */
  if (grade >= 9 && FR_PENTE.has(id) && !/route|toboggan|rampe|piste|chemin|ski|luge|%/.test(s)) s = FR_PENTE_W.reduce((a, [re, by]) => a.replace(re, by), s);
  /* n° 12 : « · et : ont la même priorité » (relatifs, 4e) → « × et ÷ » */
  s = s.replace(/(^|[\s(«>*])· et :(?= ont)/g, "$1× et ÷");
  if (FR_ORD_P.has(id)) s = s.replace(/(^|[^\\\w\/'’])h(?![\w'’])/g, (m, a, o, all) => (/(?:\d|\\\)|\}|\))\s$/.test(all.slice(Math.max(0, o - 4), o + a.length)) || /temps|durée|heures?\s*$/.test(all.slice(Math.max(0, o - 14), o + a.length)) ? m : a + "p"));
  return s.replace(/(\S)[  ]?·[  ]?(?=\S)/g, (m, a, i, all) => {
    const L = all.slice(Math.max(0, i - 2), i + 1), R = all.slice(i + m.length, i + m.length + 3);
    return /(?:[A-Z]{2}|(?:^|[^A-Za-z'’])[uvwn])$/.test(L) && /^(?:[A-Z]{2}|[uvwn])(?![A-Za-z'’])/.test(R) ? m : a + " × ";
  });
}
function frLocalQ(s) { const r = frLocal(s); return typeof r === "string" ? FR_QWORDS.reduce((a, [re, by]) => a.replace(re, by), r) : r; }

// Difficulté maximale (1 = bases, 3 = approfondi) : on ne demande pas la section à l'élève ;
// c'est le Mathélo qui situe son niveau. Seules les petites classes (6e, 5e) plafonnent à 2.
function difficultyCap(profile) {
  return profile.system === "FR" && profile.grade <= 7 ? 2 : 3;
}

// Mois de l'année scolaire (0 = septembre ; août compte comme septembre).
function schoolMonth(date) {
  const mo = date.getMonth(); // 0 = janvier
  if (mo >= 7) return Math.max(0, mo - 8);
  return mo + 4; // janvier = 4 … juin = 9, juillet = 10
}
