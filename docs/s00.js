



const APP_NAME = "Pépite²";
const APP_SPOKEN = "Pépite au carré";
const APP_TAGLINE = "Deviens (carrément) une pépite en maths !";


const APP_TAGLINE_FUN = APP_TAGLINE;
const APP_SHORT = "Pépite²";



const SEANCE_LABEL = "Ma récolte du jour";
const SEANCE_LABEL_TU = "Ta récolte du jour";
const APP_TITLE = "Pépite² · Deviens (carrément) une pépite en maths !";

const APP_TAGLINE_HTML = APP_TAGLINE.replace("pépite", '<span class="mark">pépite</span>');
const APP_TAGLINE_FUN_HTML = APP_TAGLINE_FUN.replace("pépite", '<span class="mark">pépite</span>');

const LOGO_MARK = '<svg class="logo-mark logo-nug" viewBox="92 150 332 218" aria-hidden="true" focusable="false"><defs><linearGradient id="pgm0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFC21A"/></linearGradient><linearGradient id="pgm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD84D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgm2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC21A"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgm3" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFB300"/></linearGradient><linearGradient id="pgm4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgm5" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A600"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgm6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8890A"/><stop offset="1" stop-color="#C96A00"/></linearGradient><clipPath id="pgmc"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7"/></clipPath></defs><g clip-path="url(#pgmc)"><polygon points="170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3" fill="url(#pgm0)"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="url(#pgm1)"/><polygon points="96,304.1 120,233.7 170,194.1 206,240.3 160,295.3" fill="url(#pgm2)"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="url(#pgm3)"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3" fill="url(#pgm4)"/><polygon points="160,295.3 206,240.3 238,306.3 214,354.7 150,343.7 96,304.1" fill="url(#pgm5)"/><polygon points="238,306.3 332,306.3 380,341.5 300,359.1 214,354.7" fill="url(#pgm6)"/><path d="M224,202.9 C238,199.6 250,191.9 262,183.1 C282,172.1 300,174.3 318,178.7 L312,191.9 C292,189.7 278,191.9 262,200.7 C252,208.4 242,213.9 228,217.2Z" fill="#FFFBE6" opacity="0.95"/><path d="M338,189.7 C356,200.7 372,218.3 392,238.1 L380,244.7 C364,227.1 350,213.9 332,205.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M222,262.3 C250,255.7 286,257.9 320,266.7 C300,279.9 262,282.1 230,277.7Z" fill="#FFF4BF" opacity="0.7"/><path d="M118,262.3 C128,244.7 140,233.7 156,220.5 L162,229.3 C148,242.5 138,253.5 130,271.1Z" fill="#FFFBE6" opacity="0.85"/></g><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#C96A00" stroke-width="1.5" stroke-linejoin="round" opacity=".6"/></svg>';
const LOGO_NUGGET = '<svg viewBox="0 0 512 512"><defs><linearGradient id="pgn0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFC21A"/></linearGradient><linearGradient id="pgn1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD84D"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgn2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC21A"/><stop offset="1" stop-color="#F59E0B"/></linearGradient><linearGradient id="pgn3" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset="1" stop-color="#FFB300"/></linearGradient><linearGradient id="pgn4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgn5" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A600"/><stop offset="1" stop-color="#E07B00"/></linearGradient><linearGradient id="pgn6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8890A"/><stop offset="1" stop-color="#C96A00"/></linearGradient><clipPath id="pgnc"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7"/></clipPath></defs><ellipse cx="262" cy="382" rx="150" ry="15" fill="#000" opacity=".11"/><g clip-path="url(#pgnc)"><polygon points="170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3" fill="url(#pgn0)"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="url(#pgn1)"/><polygon points="96,304.1 120,233.7 170,194.1 206,240.3 160,295.3" fill="url(#pgn2)"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="url(#pgn3)"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3" fill="url(#pgn4)"/><polygon points="160,295.3 206,240.3 238,306.3 214,354.7 150,343.7 96,304.1" fill="url(#pgn5)"/><polygon points="238,306.3 332,306.3 380,341.5 300,359.1 214,354.7" fill="url(#pgn6)"/><path d="M224,202.9 C238,199.6 250,191.9 262,183.1 C282,172.1 300,174.3 318,178.7 L312,191.9 C292,189.7 278,191.9 262,200.7 C252,208.4 242,213.9 228,217.2Z" fill="#FFFBE6" opacity="0.95"/><path d="M338,189.7 C356,200.7 372,218.3 392,238.1 L380,244.7 C364,227.1 350,213.9 332,205.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M222,262.3 C250,255.7 286,257.9 320,266.7 C300,279.9 262,282.1 230,277.7Z" fill="#FFF4BF" opacity="0.7"/><path d="M118,262.3 C128,244.7 140,233.7 156,220.5 L162,229.3 C148,242.5 138,253.5 130,271.1Z" fill="#FFFBE6" opacity="0.85"/><path d="M172.49 158.88 A47.27 47.27 0 0 1 219.76 206.15" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.5"/><path d="M219.76 206.15 A29.22 29.22 0 0 1 190.54 235.36" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.75"/><path d="M190.54 235.36 A18.06 18.06 0 0 1 172.49 217.31" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.9"/><path d="M172.49 217.31 A11.16 11.16 0 0 1 183.65 206.15" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.95"/><path d="M183.65 206.15 A6.90 6.90 0 0 1 190.54 213.05" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.9"/><path d="M190.54 213.05 A4.26 4.26 0 0 1 186.28 217.31" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.75"/><path d="M186.28 217.31 A2.63 2.63 0 0 1 183.65 214.67" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M183.65 214.67 A1.63 1.63 0 0 1 185.27 213.05" fill="none" stroke="#FFFDF2" stroke-width="3" stroke-linecap="round" opacity="0.45"/></g><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#C96A00" stroke-width="1.5" stroke-linejoin="round" opacity=".6"/><g data-spk="" fill="#fff" stroke="#fff" stroke-linecap="round" opacity=".95"><path d="M262 161.1l30.0 0.0 M262 161.1l15.0 26.0 M262 161.1l-15.0 26.0 M262 161.1l-30.0 0.0 M262 161.1l-15.0 -26.0 M262 161.1l15.0 -26.0" stroke-width="2.2"/><path d="M262 161.1l14.3 8.2 M262 161.1l0.0 16.5 M262 161.1l-14.3 8.2 M262 161.1l-14.3 -8.2 M262 161.1l-0.0 -16.5 M262 161.1l14.3 -8.3" stroke-width="1.4"/><circle cx="262" cy="161.1" r="4.8" stroke="none"/><path d="M368 229.3l22.0 0.0 M368 229.3l11.0 19.1 M368 229.3l-11.0 19.1 M368 229.3l-22.0 0.0 M368 229.3l-11.0 -19.1 M368 229.3l11.0 -19.1" stroke-width="2.2"/><path d="M368 229.3l10.5 6.0 M368 229.3l0.0 12.1 M368 229.3l-10.5 6.0 M368 229.3l-10.5 -6.0 M368 229.3l-0.0 -12.1 M368 229.3l10.5 -6.1" stroke-width="1.4"/><circle cx="368" cy="229.3" r="3.5" stroke="none"/><path d="M206 337.1l18.0 0.0 M206 337.1l9.0 15.6 M206 337.1l-9.0 15.6 M206 337.1l-18.0 0.0 M206 337.1l-9.0 -15.6 M206 337.1l9.0 -15.6" stroke-width="2.2"/><path d="M206 337.1l8.6 4.9 M206 337.1l0.0 9.9 M206 337.1l-8.6 4.9 M206 337.1l-8.6 -4.9 M206 337.1l-0.0 -9.9 M206 337.1l8.6 -5.0" stroke-width="1.4"/><circle cx="206" cy="337.1" r="2.9" stroke="none"/></g></svg>';
const LOGO_SQ2 = '<svg class="splash-sq2" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path transform="translate(358 96) scale(1.1111111111111112)" d="M6 24 C6 4 54 4 54 26 C54 44 22 58 5 86 L58 86" fill="none" stroke="#2457d6" stroke-width="24.299999999999997" stroke-linecap="round" stroke-linejoin="round"/></svg>';




const NUG_IC = '<svg class="nug-ic" viewBox="86 150 344 218" aria-hidden="true" focusable="false"><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 300,229.3 206,240.3 160,295.3" fill="#FFC82E"/><polygon points="330,169.9 384,200.7 420,249.1 360,257.9 300,229.3" fill="#FFB21A"/><polygon points="206,240.3 300,229.3 360,257.9 332,306.3 238,306.3" fill="#FFDB5C"/><polygon points="360,257.9 420,249.1 414,304.1 380,341.5 332,306.3 238,306.3 160,295.3" fill="#F59E0B"/><polygon points="96,304.1 160,295.3 238,306.3 332,306.3 380,341.5 300,359.1 214,354.7 150,343.7" fill="#D97706"/><path d="M168,218.3 C206,200.7 240,200.7 262,185.3 C284,172.1 304,174.3 320,178.7 L314,196.3 C290,191.9 270,198.5 256,207.3 C230,222.7 200,222.7 176,235.9Z" fill="#FFF8DC" opacity=".95"/><polygon points="96,304.1 120,233.7 170,194.1 236,178.7 262,158.9 330,169.9 384,200.7 420,249.1 414,304.1 380,341.5 300,359.1 214,354.7 150,343.7" fill="none" stroke="#9A4A00" stroke-width="14" stroke-linejoin="round"/></svg>';

const LOGO_PHI = { x: 96.0, y: 158.878, w: 324.0, h: 200.243, ou: "pepite" };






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
{ id: "pct", theme: "no", label: "Pourcentages", ex: "15\\,\\% \\text{ de } 80 = 12", CH: [10],  FR: [6, 6] },
{ id: "puiss", theme: "no", label: "Puissances", ex: "2^3 \\cdot 2^4 = 2^7", CH: [10], again: [11,12], MP: [12, "S1"], FR: [8, 3] },
{ id: "sci", theme: "no", label: "Notation scientifique", ex: "0{,}0042 = 4{,}2 \\cdot 10^{-3}", CH: [10], again: [11,12], FR: [8, 4] },
{ id: "rac", theme: "no", label: "Racines carrées", ex: "\\sqrt{72} = 6\\sqrt{2}", CH: [10], again: [11],  MP: [12, "S1"], FR: [9, 2] },
{ id: "racprop", theme: "no", label: "Racines : propriétés (carrées et cubiques)", ex: "\\sqrt{72} = 6\\sqrt{2}", CH: [11], again: [12] },
{ id: "disque", theme: "gm", label: "Cercle et disque", ex: "A = \\pi r^2", CH: [10], FR: null },
{ id: "vitesse", theme: "gm", label: "Vitesse, distance, durée", ex: "150 \\text{ km en } 2 \\text{ h} \\to 75 \\text{ km/h}", CH: [10], again: [11], FR: [8, 7] },
{ id: "pyth", theme: "gm", label: "Théorème de Pythagore", ex: "a^2 + b^2 = c^2", CH: [10], again: [11], MP: [12, "S2"], FR: [8, 3] },
{ id: "reduire", theme: "fa", label: "Réduire une expression", ex: "3x + 5 - x + 2 = 2x + 7", CH: [10], again: [11], MP: [12, "S1"], FR: [7, 6] },
{ id: "distrib", theme: "fa", label: "Développer", ex: "(x + 2)(x - 3) = x^2 - x - 6", CH: [10], again: [11], MP: [12, "S1"], FR: [8, 5] },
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
{ id: "eq2disc", theme: "fa", label: "Équations du 2e degré (formule)", ex: "x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}", CH: [11], again: [12], MP: [12, "S1"], FR: [11, 0] },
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
{ id: "ineq2", theme: "fa", label: "Inéquations du 2e degré", ex: "f(x) \\le g(x)", CH: [12], MP: null, FR: [11, 1] },
{ id: "racinv", theme: "fa", label: "Fonctions racine carrée et inverse", ex: "\\sqrt{x} = x - 2", CH: [12], MP: null, FR: null },
{ id: "euclide", theme: "es", label: "Théorèmes d'Euclide et de la hauteur", ex: "h^2 = p \\cdot q", CH: [12], MP: [12, "S2"], FR: null },
{ id: "droitesrem", theme: "es", label: "Droites remarquables du triangle", ex: "CG = \\frac{2}{3}\\,CM", CH: [12], MP: [12, "S2"], FR: null },
{ id: "trigo", theme: "es", label: "Trigonométrie du triangle rectangle", ex: "\\sin \\alpha = \\frac{\\text{opposé}}{\\text{hypoténuse}}", CH: [12], MP: [12, "S2"], FR: [9, 7] },
{ id: "polydiv", theme: "fa", label: "Division de polynômes", ex: "P(a) = \\text{reste de } P : (x - a)", CH: [13], MP: null, FR: null },
{ id: "polyfact", theme: "fa", label: "Factoriser un polynôme, racine évidente", ex: "x^3 - 7x + 6 = 0", CH: [13], MP: null, FR: null },
{ id: "fracrat", theme: "fa", label: "Fractions rationnelles", ex: "\\frac{1}{x-2} + \\frac{1}{x+2}", CH: [13], MP: [12, "S1"], FR: null },
{ id: "eqrat", theme: "fa", label: "Équations rationnelles", ex: "\\frac{3}{x - 1} = \\frac{2}{x + 4}", CH: [13], MP: null, FR: null },
{ id: "ineq", theme: "fa", label: "Inéquations du 1er degré", ex: "-2x + 5 \\le 11", CH: [12], MP: null, FR: [10, 7] },
{ id: "recip", theme: "fa", label: "Composition et réciproque", ex: "(f \\circ g)(x) = f(g(x))", CH: [13], MP: null, FR: [11, 3] },
{ id: "absval", theme: "fa", label: "Valeur absolue", ex: "|x - 3| = 5", CH: [12], MP: null, FR: [10, 6] },
{ id: "homog", theme: "fa", label: "Fonctions homographiques", ex: "f(x) = \\frac{2x + 1}{x - 3}", CH: [13], MP: null, FR: null },
{ id: "trigfn", theme: "fa", label: "Fonctions trigonométriques", ex: "f(x) = 3\\sin(2x)", CH: [13], MP: null, FR: [12, 5] },
{ id: "expo", theme: "fa", label: "Exponentielles", ex: "2^x = 32 \\iff x = 5", CH: [13], MP: null, FR: [11, 4] },
{ id: "log", theme: "fa", label: "Logarithmes", ex: "\\log_2 8 = 3", CH: [13], MP: null, FR: [12, 3] },
{ id: "trigcercle", theme: "es", label: "Cercle trigonométrique, radians", ex: "180° = \\pi \\text{ rad}", CH: [13], MP: [13, "S2"], FR: [11, 5] },
{ id: "trigeq", theme: "es", label: "Équations trigonométriques", ex: "\\sin x = \\frac{1}{2}", CH: [13], MP: [13, "S2"], FR: [12, 5] },
{ id: "sinlaw", theme: "es", label: "Triangle quelconque (sinus, cosinus)", ex: "c^2 = a^2 + b^2 - 2ab\\cos\\gamma", CH: [13], MP: [13, "S2"], FR: [11, 3] },
{ id: "cart", theme: "es", label: "Distance et milieu", ex: "d(A,B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}", CH: [13], MP: null, FR: [10, 5] },
{ id: "droites", theme: "es", label: "Équations de droites", ex: "y = mx + h", CH: [13], MP: null, FR: null },
{ id: "cercle", theme: "es", label: "Équations de cercles", ex: "(x - a)^2 + (y - b)^2 = r^2", CH: [13], MP: null, FR: [11, 8] },
{ id: "stats", theme: "no", label: "Statistiques (moyenne, médiane, écart-type)", ex: "\\bar{x}, \\text{ médiane}, \\sigma", CH: null , MP: [13, "S2"], FR: [10, 8] },
];

function placeOf(n, profile) {
if (profile.system === "CH" && profile.track === "mp" && profile.grade >= 12 && n.MP !== undefined) return n.MP;
return n[profile.system];
}


const SYSTEMS = {
CH: { label: "Suisse romande", grades: [[9, "9e"], [10, "10e"], [11, "11e"], [12, "1re (sec. II)"], [13, "2e (sec. II)"], [14, "3e (sec. II)"], [15, "4e (sec. II)"]] },




FR: { label: "France", grades: [[6, "6e"], [7, "5e"], [8, "4e"], [9, "3e"], [10, "2nde"], [11, "1re"], [12, "Tle"]] },
};



const SYSTEMS_HIDDEN = { FR: { label: "France", grades: [[6, "6e"], [7, "5e"], [8, "4e"], [9, "3e"], [10, "2nde"], [11, "1re"], [12, "Tle"]] } };







const FR_WORDS = [
[/\ben (CHF|francs)\b/g, "en euros"], [/\bCHF\b/g, "€"], [/au franc près/g, "à l'euro près"], [/(\d|\\\)) francs\b/g, "$1 euros"], [/\bde francs\b/g, "d'euros"],
[/produit \(·\), quotient \(:\)/g, "produit (×), quotient (÷)"],
[/\bapprentis\b/g, "élèves"],

[/\bcourse d'école\b/g, "sortie scolaire"], [/\bcourses d'école\b/g, "sorties scolaires"], [/\bAu camp de ski\b/g, "En classe de neige"], [/\b(au|en) camp de ski\b/g, "en classe de neige"], [/\bcamp de ski\b/g, "séjour au ski"], [/\blogarithme naturel\b/g, "logarithme népérien"],


[/\bmx \+ h\b/g, "mx + p"], [/\b([Ll])es cathètes\b/g, "$1es côtés de l'angle droit"], [/\bcathètes\b/g, "côtés de l'angle droit"], [/\b([Uu])ne cathète(?![a-zà-ÿ])/g, "$1n côté de l'angle droit"] , [/\b([Ll])a cathète(?![a-zà-ÿ])/g, "$1e côté de l'angle droit"], [/\bcathète(?![a-zà-ÿ])/g, "côté de l'angle droit"], [/\bCathètes\b/g, "Côtés de l'angle droit"], [/\bCathète(?![a-zà-ÿ])/g, "Côté de l'angle droit"] ,
[/\b([Ll])e domaine de définition\b/g, "$1'ensemble de définition"], [/\bdu domaine de définition\b/g, "de l'ensemble de définition"], [/\bdomaine de définition\b/g, "ensemble de définition"], [/\bdu domaine de (?=\\\()/g, "de l'ensemble de définition de "],
[/Irréductible : on divise par le PGDC\./g, "Irréductible : on simplifie tant que le numérateur et le dénominateur ont un diviseur commun."] ,
[/Par le PGDC de (\d+) et (\d+), qui vaut (\d+)/g, "Par $3, le plus grand nombre qui divise à la fois $1 et $2"], [/PGDC de (\\\(\d+\\\)) et (\\\(\d+\\\)) : /g, "Plus grand diviseur commun de $1 et $2 : "],
[/PGDC/g, "PGCD"], [/PPMC/g, "PPCM"],


[/\bau franc (supérieur|inférieur)\b/g, "à l'euro $1"], [/\bdes francs\b/g, "des euros"], [/\b([Cc]haque|[Uu]n|[Pp]ar) franc\b/g, "$1 euro"],
[/\b([Aa])pprenti(e?)(s?)\b/g, (m, a, e, p) => (a === "A" ? "É" : "é") + "lève" + p],
[/\b([Ll])a préimage\b/g, (m, a) => a + "'antécédent"], [/\b([Uu])ne seule préimage\b/g, (m, a) => a + "n seul antécédent"],
[/\b([Uu])ne préimage\b/g, (m, a) => a + "n antécédent"], [/\b([Ss])a préimage\b/g, (m, a) => a + "on antécédent"], [/\b([Pp]lus) (grande|petite) préimage\b/g, (m, a, b) => a + " " + b.slice(0, -1) + " antécédent"],
[/\bpréimages\b/g, "antécédents"], [/\bPréimages\b/g, "Antécédents"], [/\bpréimage\b/g, "antécédent"], [/\bPréimage\b/g, "Antécédent"],
[/\b([Ff])actorise \(mise en évidence\)/g, "$1actorise (facteur commun)"],
[/\b([Mm])ise en évidence d(?:e |')/g, (m, a) => (a === "M" ? "F" : "f") + "actorisation par "],
[/\b([Mm])ise en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "acteur commun"], [/\b([Mm])ets en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "actorise"],
[/\b([Aa])près ((?:(?!en évidence)[^.;!?]){1,40}?) en évidence\b/g, "$1près factorisation par $2"], [/\b([Mm])ettre en évidence\b/g, (m, a) => (a === "M" ? "F" : "f") + "actoriser"], [/\b([Mm])et(s|tre|) ((?:(?!en évidence)[^.;!?]){1,40}?) en évidence\b/g, (m, a, t, x) => (a === "M" ? "F" : "f") + "actorise" + (t === "tre" ? "r" : "") + " par " + x] , [/\bmettant en évidence\b/g, "factorisant"], [/\b([Oo]n) met en évidence\b/g, "$1 factorise"] , [/\bmis en évidence\b/g, "mis en facteur"],

[/\(séparés par « ; »\)/g, "(sépare-les par « ; »)"], [/\bl'axe des x\b/g, "l'axe des abscisses"], [/\bl'axe des y\b/g, "l'axe des ordonnées"],

[/\bTrouve le monôme M\b/g, "Trouve l'expression M"] ,
[/\bMultiplier des monômes\b/g, "Produits d'expressions littérales"], [/\b([Ff])onction du premier degré(?![a-zé])/g, "$1onction affine"], [/\b([Ff])onctions du premier degré(?![a-zé])/g, "$1onctions affines"],  [/(?<![\wÀ-ÿ])([ÉE])cris le monôme\b/g, "$1cris l'expression"], [/\bce monôme\b/g, "cette expression"],


[/\bAmplifier et simplifier une fraction\b/g, "Fractions égales, simplifier une fraction"], [/\bAmplifier une fraction\b/g, "Écrire une fraction égale"],
[/\b([Aa])mplifier, c'est multiplier\b/g, (m, a) => (a === "A" ? "É" : "é") + "crire une fraction égale, c'est multiplier"], [/\bAmplifier, /g, "Fractions égales, "],
[/\b(?:le )?facteur d'amplification\b/g, "le nombre par lequel on a multiplié"], [/ \(amplifier\)/g, ""],
[/\(amplifiée par /g, "(numérateur et dénominateur multipliés par "], [/\ba-t-on amplifié /g, "a-t-on multiplié le numérateur et le dénominateur de "],
[/\ben amplifiant\b/g, "en multipliant le numérateur et le dénominateur par un même nombre"],
[/\b([Oo]n|[Pp]uis) amplifie (la|chaque)\b/g, "$1 multiplie le numérateur et le dénominateur de $2"], [/\bAmplifie (la|\\\()/g, "Multiplie le numérateur et le dénominateur de $1"],
[/\b([Oo]n|[Pp]uis) amplifie\b/g, "$1 multiplie le numérateur et le dénominateur"], [/\bamplifier par\b/g, "multiplier le numérateur et le dénominateur par"],
[/\bAmplifier\b/g, "Fractions égales"], [/\bamplifier\b/g, "multiplier le numérateur et le dénominateur"], [/\bAmplifie\b/g, "Multiplie le numérateur et le dénominateur"], [/\bamplifie\b/g, "multiplie le numérateur et le dénominateur"],



[/\b([Ll])e graphe\b/g, "$1a courbe"], [/\bau graphe\b/g, "à la courbe"], [/\bdu graphe\b/g, "de la courbe"], [/\b([Ll])es graphes\b/g, "$1es courbes"],
[/\bdes graphes\b/g, "des courbes"], [/\b([Ss])on graphe\b/g, "$1a courbe"], [/\bun graphe\b/g, "une courbe"],
[/\bdeux graphes\b/g, "deux courbes"], [/(?<!d')\baxe horizontal\b(?! de symétrie)/g, "axe des abscisses"], [/(?<!d')\baxe vertical\b(?! de symétrie)/g, "axe des ordonnées"],
[/\\\)\s+en évidence\b/g, "\\) en facteur"], [/\b([Ll])e domaine de (?=[a-z] ∘)/g, "$1'ensemble de définition de "],
[/\b([Cc])omposante(s?)\b/g, "$1oordonnée$2"],
];



const FR_ZERO = [

[/(?<!nombre d(?:e |'))\b(?:le |les |des )?zéro(s?) du (numérateur|dénominateur)\b(?! est le nombre| (?:que|qu'il y a|de la puissance))/g, (m, p, w) => (p ? "les valeurs qui annulent" : "la valeur qui annule") + " le " + w],
[/\b([Ll])e plus (petit|grand) zéro\b/g, "$1a plus $2e racine"], [/\b([Ss])on plus (petit|grand) zéro\b/g, "$1a plus $2e racine"], [/\b([Uu])n seul zéro\b/g, "$1ne seule racine"],
[/\b([Pp]lus) (petit|grand) zéro\b/g, "$1 $2e racine"], [/\bzéro évident\b/g, "racine évidente"],
[/\bzéro (positif|négatif|entier)\b/g, (m, a) => "racine " + { positif: "positive", "négatif": "négative", entier: "entière" }[a]],
[/\b([Ll])e zéro\b/g, "$1a racine"], [/\b([Uu])n zéro\b/g, "$1ne racine"], [/\b([Ss])on zéro\b/g, "$1a racine"], [/\bdu zéro\b/g, "de la racine"], [/\bau zéro\b/g, "à la racine"],
[/\bchaque zéro\b/g, "chaque racine"], [/\bZéro(?= \?| de )/g, "Racine"],
[/\b([Tt])ous les zéros de\b/g, "$1outes les racines de"], [/(?<!(?:avec|par|ajouter|ajoute|ompte|omplète|tous|Tous) )\b(les|Les|des|ses|Ses|aux|deux|ces) zéros\b(?! après| <b>après| : le 1)/g, "$1 racines"], [/\bde zéros (?=\\\(|[-\d−])/g, "de racines "],
[/\bZéros :/g, "Racines :"] , [/\bzéros (?=\\\()/g, "racines "], [/\bzéro (?=\\\()/g, "racine "], [/\bracines sont inclus\b/g, "racines sont incluses"], [/\bracines sont exclus\b/g, "racines sont exclues"] , [/\bracines sont compris\b/g, "racines sont comprises"], [/\bQuels sont (les|ses|leurs) racines/g, "Quelles sont $1 racines"], [/(racines de [^,;.]{1,12}, pas) ceux\b/g, "$1 celles"], [/\bQuel est (sa|la) plus (petite|grande) racine/g, "Quelle est $1 plus $2 racine"],


[/\bZéros(?=[\s\u00a0\u202f]*(?::|\?|\\\(|\(|de\b|du\b|lus\b|x₁))/g, "Racines"], [/\bRacines lus\b/g, "Racines lues"],
[/\bZéro(?=[\s\u00a0\u202f]*(?::|\?|\\\(|du\b|de\b|double\b|en\b|utile\b|non nul\b|positif\b|négatif\b|p\b))/g, "Racine"],
[/\bRacine (positi|négati)f\b/g, "Racine $1ve"], [/\bRacine non nul\b/g, "Racine non nulle"],
[/\bzéros compris\b/g, "racines comprises"], [/\bzéros exclus\b/g, "racines exclues"], [/\bpas de zéro\b/g, "pas de racine"], [/\bzéro de f'/g, "racine de f'"], [/\bdéfinition, zéros,/g, "définition, racines,"],
[/\bCombien de zéros\b/g, "Combien de racines"], [/\bNombre de zéros\b/g, "Nombre de racines"], [/\baucun zéro\b/g, "aucune racine"],
[/deux zéros ; Δ = 0 : un ; Δ < 0 : aucun\b/g, "deux racines ; Δ = 0 : une ; Δ < 0 : aucune"], [/(racines[^.]{0,40}) entre eux\b/g, "$1 entre elles"],
];
const frZero = (t) => FR_ZERO.reduce((a, [re, by]) => a.replace(re, by), t);




const FR_ZERO_COL = [
[/\bCombien de zéros (\\\(.*?\\\)) a-t-elle\s*\?/g, "Combien 0 a-t-il d'antécédents par $1 ?"],
[/\b([Ss]on|[Ll]e) plus (petit|grand) zéro\b/g, "$1 plus $2 antécédent de 0"], [/\b([Pp]lus) (petit|grand) zéro\b/g, "$1 $2 antécédent de 0"],
[/\bzéro (positif|négatif|entier)\b/g, "antécédent de 0 $1"], [/\(le zéro\)/g, "(l'antécédent de 0)"],
[/\b([Ll])e zéro d(?:e |')(?=\\\(|[a-z]\b|la fonction|une fonction)/g, "$1'antécédent de 0 par "],
[/\b([Ll]es|[Dd]es|[Ss]es) zéros d(?:e |')(?=\\\(|[a-z]\b|la fonction|une fonction|la parabole)/g, "$1 antécédents de 0 par "],
[/\b([Uu]n) zéro\b(?= \(| se lit)/g, "$1 antécédent de 0"],
[/\b([Ll]es|[Dd]es|[Ss]es) zéros\b(?= \\\(| \(f| sont (?:exclus|inclus|solutions|symétriques|les|\d|\\\()| sur (?:un|le) graphique| [-−\d])/g, "$1 antécédents de 0"],
[/\bZéros :/g, "Antécédents de 0 :"], [/\bzéros (?=\\\()/g, "antécédents de 0 "],
];
const frZeroCol = (t) => FR_ZERO_COL.reduce((a, [re, by]) => a.replace(re, by), t);
function frThouPart(t, tex) {
return tex ? frTimes(t.replace(/\\text\{['’]\}/g, "\\,").replace(/(\d)['’](?=\d{3}(?!\d))/g, "$1\\,"))
: t.replace(FR_TUPLE_DOT, (m, a, sp) => a + sp + "\u22c5") .replace(/\\text\{['’]\}/g, "\u202f").replace(/(\d)['’](?=\d{3}(?!\d))/g, "$1\u202f").replace(/(\d|\)|\?|[²³])\s·\s(?=[\d(?π…]|[a-zA-Z](?![A-Za-zÀ-ÿ]))/g, "$1 × ").replace(/(^|[^A-Za-zÀ-ÿ0-9])([a-zA-Zπ][²³]?)\s·\s(?=[\d(π…]|([a-zA-Z])(?![A-Za-zÀ-ÿ]))/g, (m, a, l, r) => (/^[nuvw]$/.test(l) && /^[nuvw]$/.test(r || "") ? m : a + l + " × "));
}




const FR_UN = [[/\be\^\{1\}/g, "e"], [/(\d|[a-z])( ?)x\^\{1\}(?![\d])/g, "$1$2x"], [/(^|[=(]\s*)-1 \\(?:times|cdot) (?=(?!10\^)\d+\^)/g, "$1-"], [/(^|[=(]\s*)1 \\(?:times|cdot) (?=(?!10\^)\d+\^)/g, "$1"] ,
[/\\frac\{-1\\pi\}/g, "-\\frac{\\pi}"], [/\\frac\{1\\pi\}/g, "\\frac{\\pi}"], [/\+ \(-1\) \\(?:times|cdot) /g, "- "], [/\\frac\{-1 \\(?:times|cdot) /g, "-\\frac{"]];


const FR_TUPLE_DOT = /(\((?:[^()]|\([^()]*\))*;(?:[^()]|\([^()]*\))*\))(\s*)(?:\\cdot|·)(?=\s*\((?:[^()]|\([^()]*\))*;)/g;
function frTimes(t) { t = FR_UN.reduce((a, [re, by]) => a.replace(re, by), t); if (/\\vec|\\overrightarrow/.test(t)) return t;
const keep = []; t = t.replace(FR_TUPLE_DOT, (m, a, sp) => { keep.push(m); return "\u0000" + (keep.length - 1) + "\u0000"; });
return t.replace(/\\cdot(?![a-zA-Z])/g, "\\times").replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]); }
const frWords = (t) => FR_WORDS.reduce((a, [re, by]) => a.replace(re, by), t);

function frLocalPart(t, tex) { return frWords(frThouPart(t, tex)); }

function frLocal(s) {
if (typeof s !== "string" || !s) return s;
return frWords(s.split(/(\\\([\s\S]*?\\\))/).map((t, i) => frThouPart(t, i % 2 === 1)).join(""));
}


const FR_QWORDS = [[/\bGenève–Berne\b/g, "Lyon–Grenoble"] , [/\bGenève\b/g, "Lyon"], [/\bLa Brévine\b/g, "Mouthe"] ];


const FR_ORD_P = new Set(["droites", "droitesinter"]);



const FR_PENTE = new Set(["affine", "droites", "droitesinter", "affzero", "fimg", "modaff", "linfn", "tabval", "cart", "tauxvar", "nbderive", "derivregles", "tangente", "continuite", "derivseconde", "primitives", "aireint", "lnexp"]);
const FR_PENTE_W = [[/\bde la pente\b/g, "du coefficient directeur"], [/\bà la pente\b/g, "au coefficient directeur"], [/\bPentes\b/g, "Coefficients directeurs"], [/\b([Ll])a pente est (positive|négative|nulle)\b/g, (m, l, a) => (l === "L" ? "Le" : "le") + " coefficient directeur est " + { positive: "positif", "négative": "négatif", nulle: "nul" }[a]],
[/\b([Ll])a pente\b/g, (m, l) => (l === "L" ? "Le" : "le") + " coefficient directeur"], [/\b([Uu])ne pente\b/g, (m, u) => (u === "U" ? "Un" : "un") + " coefficient directeur"],
[/\b([Ss])a pente\b/g, (m, x) => (x === "S" ? "Son" : "son") + " coefficient directeur"], [/\b([Ll]es|[Dd]es|[Ss]es|[Ll]eurs) pentes\b/g, "$1 coefficients directeurs"],
[/\b(de|même|Même|même|une même) pente\b/g, "$1 coefficient directeur"], [/\bPente\b/g, "Coefficient directeur"], [/\bpente\b/g, "coefficient directeur"],

[/\b([Qq])uelle (est )?(le |un )?coefficient directeur/g, (m, q, e, d) => q + "uel " + (e || "") + (d || "") + "coefficient directeur"], [/\b([Ll])a même coefficient directeur/g, "$1e même coefficient directeur"],
[/\b([Uu])ne même coefficient directeur/g, (m, u) => (u === "U" ? "Un" : "un") + " même coefficient directeur"], [/\b([Cc])ette coefficient directeur/g, "$1e coefficient directeur"],
[/([Cc]oefficients? directeurs?(?: (?:est|sont|sera|soit|reste))?(?: (?:strictement|bien|très|plus|moins))?) (positive|négative|nulle|grande|petite|égale)(s?)\b/g, (m, a, adj, pl) => a + " " + { positive: "positif", "négative": "négatif", nulle: "nul", grande: "grand", petite: "petit", "égale": "égal" }[adj] + pl],
[/(Coefficients directeurs [^.;]{1,30}?) différentes\b/g, "$1 différents"] ,
[/(coefficient directeur[^.;]*?, l'autre) (positive|négative)\b/g, (m, a, adj) => a + " " + (adj === "positive" ? "positif" : "négatif")]];
function frIdTxt(id, s, grade) {
if (typeof s !== "string" || !s) return s;
if (grade >= 10) s = frZero(s); else if (grade >= 8) s = frZeroCol(s);


if (grade >= 9 && FR_PENTE.has(id) && !/route|toboggan|rampe|piste|chemin|ski|luge|%/.test(s)) s = FR_PENTE_W.reduce((a, [re, by]) => a.replace(re, by), s);

s = s.replace(/(^|[\s(«>*])· et :(?= ont)/g, "$1× et ÷");
if (FR_ORD_P.has(id)) s = s.replace(/(^|[^\\\w\/'’])h(?![\w'’])/g, (m, a, o, all) => (/(?:\d|\\\)|\}|\))\s$/.test(all.slice(Math.max(0, o - 4), o + a.length)) || /temps|durée|heures?\s*$/.test(all.slice(Math.max(0, o - 14), o + a.length)) ? m : a + "p"));
return s.replace(/(\S)[  ]?·[  ]?(?=\S)/g, (m, a, i, all) => {
const L = all.slice(Math.max(0, i - 2), i + 1), R = all.slice(i + m.length, i + m.length + 3);
return /(?:[A-Z]{2}|(?:^|[^A-Za-z'’])[uvwn])$/.test(L) && /^(?:[A-Z]{2}|[uvwn])(?![A-Za-z'’])/.test(R) ? m : a + " × ";
});
}
function frLocalQ(s) { const r = frLocal(s); return typeof r === "string" ? FR_QWORDS.reduce((a, [re, by]) => a.replace(re, by), r) : r; }



function difficultyCap(profile) {
return profile.system === "FR" && profile.grade <= 7 ? 2 : 3;
}


function schoolMonth(date) {
const mo = date.getMonth();
if (mo >= 7) return Math.max(0, mo - 8);
return mo + 4;
}


const ORDRE = {"CO":{"decread":0,"deccomp":1,"decarr":2,"ordgr":3,"decadd":4,"dec10":5,"decmul":6,"decdiv":7,"decprob":8,"pow9":9,"prio":10,"tradexpr":11,"ulong":12,"uaire":13,"uvol":14,"utemps":15,"angtype":16,"quadri":17,"angtri":18,"multdiv":19,"divcrit":20,"premiers":21,"arith":22,"perim":23,"aire1":24,"aire2":25,"aire3":26,"relrep":27,"repere":28,"reladd":29,"solides":30,"volpave":31,"fracrep":32,"fracsimp":33,"fracconv":34,"fracper":35,"fractout":36,"fracadd":37,"proptab":38,"prop":39,"change":40,"agrand":41,"litelab":42,"valnum":43,"symetries":44,"diagr":45,"rel":46,"disque":47,"grandmanq":48,"fracmul":49,"fracops":50,"pct":51,"vol":52,"airelat":53,"voldecomp":54,"vitesse":55,"carres":56,"rac":57,"racprop":57,"racenc":58,"sci":59,"puiss":60,"scicalc":61,"reduire":62,"monomes":63,"distrib":64,"pyth":65,"pythfig":66,"eqverif":67,"eq1":68,"eqfrac":69,"probeq":70,"echelle":71,"pctvar":72,"pente":73,"tabval":74,"affine":75,"polyreg":76,"rotation":77,"pythrec":78,"volcone":79,"airepyr":80,"volcomp":81,"volmanq":82,"ucomp":83,"gquot":84,"parenth":85,"idrem":86,"factor":87,"formule":88,"eq2":89,"eq2fact":90,"eq2disc":91,"probeq2":92,"angles":93,"cercthales":94,"thalesrec":95,"thales":96,"sysprob":97,"sys2":98,"simil":99,"denombr":100,"proba":101},"MATU":{"arith":0,"rel":1,"fracops":2,"pct":3,"rac":4,"racenc":5,"sci":6,"puiss":7,"scicalc":8,"ensembles":9,"tradexpr":10,"divcrit":11,"domaine":12,"tabval":13,"fimg":14,"lectgraph":15,"racinv":16,"modaff":17,"transf":18,"absval":19,"morceaux":20,"eq1":21,"eqfrac":22,"eqspec":23,"formule":24,"probeq":25,"sys2":26,"sysgraph":27,"sys3":28,"sysprob":29,"affine":30,"affzero":31,"sysineq":32,"ineq":33,"reduire":34,"monomes":35,"polyop":36,"parenth":37,"distrib":38,"idrem":39,"factor":40,"factor2":41,"eq2fact":42,"eq2":43,"eq2disc":44,"trinfact":45,"probeq2":46,"eq3":47,"bicarre":48,"f2":49,"f2formes":50,"f2expr":51,"f2trois":52,"inter":53,"interpar":54,"ineq2":55,"optim":56,"eqirr":57,"ineqfrac":58,"simil":59,"thales":60,"pyth":61,"pythfig":62,"pythrec":63,"euclide":64,"geocomb":65,"droitesrem":66,"exactes":67,"angles":68,"angtri":69,"cercthales":70,"trigo":71,"trigexact":72,"trigrel":73,"droites":74,"cart":75,"droitesinter":76,"cercle":77,"cercletan":78,"polydiv":79,"polyfact":80,"polyexpr":81,"valint":82,"fracrat":83,"fracetage":84,"eqrat":85,"probrat":86,"homog":87,"homogrec":88,"expo":89,"expfrac":90,"modexp":91,"compo":92,"decomp":93,"bijection":94,"recip":95,"log":96,"logbase":97,"sinlaw":98,"triaire":99,"trigcercle":100,"trigassoc":101,"trigeq":102,"trigfn":103,"trigeq2":104,"vecteurs":105,"tauxvar":106,"nbderive":107,"tangente":110,"derivref":108,"derivregles":109,"derivprodquot":111,"derivcomp":112,"variations":113,"optimderiv":114},"MP":{"ensembles":0,"vabs":1,"fracadd":2,"prio":3,"rel":4,"arith":5,"fracmul":6,"puiss":7,"rac":8,"ratden":9,"reduire":10,"distrib":11,"polyop":12,"idrem":13,"factor":14,"factor2":15,"fracrat":16,"valint":17,"formule":18,"eq1":19,"eqparam":20,"probeq":21,"eq2":22,"eq2disc":23,"trinfact":24,"exactes":25,"droitesrem":26,"pyth":27,"thales":28,"euclide":29,"angles":30,"trigo":31,"sys2":32,"sys3":33,"sysgraph":34,"fimg":35,"domaine":36,"inter":37,"affine":38,"droites":39,"f2":40,"f2expr":41,"optim":42,"trigcercle":43,"sinlaw":44,"trigeq":45,"statfreq":46,"stats":47,"quartiles":48}};

const ORDRE_THEME = {"CO_BY":{"decread":{"9":"9C01"},"deccomp":{"9":"9C01"},"decarr":{"9":"9C01"},"ordgr":{"9":"9C01","10":"10C01"},"decadd":{"9":"9C01","10":"10C01"},"dec10":{"9":"9C01"},"decmul":{"9":"9C01","10":"10C01"},"decdiv":{"9":"9C01","10":"10C01"},"decprob":{"9":"9C01"},"pow9":{"9":"9C01"},"prio":{"9":"9C01","10":"10C01","11":"11C01"},"tradexpr":{"9":"9C01"},"ulong":{"9":"9C02"},"uaire":{"9":"9C02"},"uvol":{"9":"9C02","10":"10C04"},"utemps":{"9":"9C02","10":"10C05"},"angtype":{"9":"9C03"},"quadri":{"9":"9C03"},"angtri":{"9":"9C03"},"multdiv":{"9":"9C04"},"divcrit":{"9":"9C04"},"premiers":{"9":"9C04","10":"10C03"},"arith":{"9":"9C04","10":"10C03"},"perim":{"9":"9C05"},"aire1":{"9":"9C05"},"aire2":{"9":"9C05"},"aire3":{"9":"9C05","10":"10C02"},"relrep":{"9":"9C06"},"repere":{"9":"9C06","10":"10C11","11":"11C10"},"reladd":{"9":"9C06","10":"10C01"},"solides":{"9":"9C07","10":"10C04"},"volpave":{"9":"9C07"},"fracrep":{"9":"9C08","10":"10C03"},"fracsimp":{"9":"9C08","10":"10C03"},"fracconv":{"9":"9C08","10":"10C03","11":"11C01"},"fracper":{"9":"9C08","10":"10C03"},"fractout":{"9":"9C08","10":"10C03"},"fracadd":{"9":"9C08","10":"10C03","11":"11C01"},"proptab":{"9":"9C09"},"prop":{"9":"9C09","10":"10C10"},"change":{"9":"9C09"},"agrand":{"9":"9C09","10":"10C13"},"litelab":{"9":"9C10","10":"10C07","11":"11C05"},"valnum":{"9":"9C10","10":"10C07","11":"11C05"},"symetries":{"9":"9C11"},"diagr":{"9":"9C12","10":"10C14"},"rel":{"10":"10C01","11":"11C01"},"disque":{"10":"10C02"},"grandmanq":{"10":"10C02"},"fracmul":{"10":"10C03","11":"11C01"},"fracops":{"10":"10C03","11":"11C01"},"pct":{"10":"10C03"},"vol":{"10":"10C04","11":"11C03"},"airelat":{"10":"10C04"},"voldecomp":{"10":"10C04"},"vitesse":{"10":"10C05","11":"11C04"},"carres":{"10":"10C06"},"rac":{"10":"10C06"},"racprop":{"11":"11C01"},"racenc":{"10":"10C06"},"sci":{"10":"10C06","11":"11C01"},"puiss":{"10":"10C06","11":"11C01"},"scicalc":{"10":"10C06","11":"11C01"},"reduire":{"10":"10C07","11":"11C05"},"monomes":{"10":"10C07"},"distrib":{"10":"10C07","11":"11C05"},"pyth":{"10":"10C08","11":"11C02"},"pythfig":{"10":"10C08","11":"11C02"},"eqverif":{"10":"10C09"},"eq1":{"10":"10C09","11":"11C06"},"eqfrac":{"10":"10C09","11":"11C06"},"probeq":{"10":"10C09","11":"11C06"},"echelle":{"10":"10C10"},"pctvar":{"10":"10C10"},"pente":{"10":"10C10"},"tabval":{"10":"10C11","11":"11C10"},"affine":{"10":"10C11","11":"11C10"},"polyreg":{"10":"10C12"},"rotation":{"10":"10C13"},"pythrec":{"11":"11C02"},"volcone":{"11":"11C03"},"airepyr":{"11":"11C03"},"volcomp":{"11":"11C03"},"volmanq":{"11":"11C03"},"ucomp":{"11":"11C04"},"gquot":{"11":"11C04"},"parenth":{"11":"11C05"},"idrem":{"11":"11C05"},"factor":{"11":"11C05"},"formule":{"11":"11C06"},"eq2":{"11":"11C06"},"eq2fact":{"11":"11C06"},"eq2disc":{"11":"11C06"},"probeq2":{"11":"11C06"},"angles":{"11":"11C07"},"cercthales":{"11":"11C07"},"thalesrec":{"11":"11C08"},"thales":{"11":"11C08"},"sysprob":{"11":"11C09"},"sys2":{"11":"11C09"},"simil":{"11":"11C11"},"denombr":{"11":"11C12"},"proba":{"11":"11C12"}},"MATU":{"reduire":"M1C06","monomes":"M1C06","polyop":"M1C06","parenth":"M1C06","distrib":"M1C06","idrem":"M1C06","factor":"M1C06","factor2":"M1C06","eq1":"M1C05","eqfrac":"M1C05","eqspec":"M1C05","formule":"M1C05","probeq":"M1C05","eq2fact":"M1C07","eq2":"M1C07","eq2disc":"M1C07","trinfact":"M1C07","probeq2":"M1C07","eq3":"M1C07","bicarre":"M1C07","sys2":"M1C05","sysgraph":"M1C05","sys3":"M1C05","sysprob":"M1C05","domaine":"M1C04","tabval":"M1C04","fimg":"M1C04","lectgraph":"M1C04","affine":"M1C05","affzero":"M1C05","droites":"M2C01","f2":"M1C07","f2formes":"M1C07","f2expr":"M1C07","f2trois":"M1C07","inter":"M1C07","interpar":"M1C07","ineq2":"M1C07","racinv":"M1C04","modaff":"M1C04","optim":"M1C07","angles":"M1C09","angtri":"M1C09","cercthales":"M1C09","simil":"M1C08","thales":"M1C08","pyth":"M1C08","pythfig":"M1C08","pythrec":"M1C08","euclide":"M1C08","geocomb":"M1C08","droitesrem":"M1C08","trigo":"M1C10","trigexact":"M1C10","polydiv":"M2C03","polyfact":"M2C03","valint":"M2C04","fracrat":"M2C04","fracetage":"M2C04","eqrat":"M2C04","probrat":"M2C04","ineq":"M2C03","sysineq":"M1C05","ineqfrac":"M2C04","compo":"M2C06","decomp":"M2C06","bijection":"M2C06","recip":"M2C06","polyexpr":"M2C03","homog":"M2C04","homogrec":"M2C04","trigcercle":"M2C09","trigassoc":"M2C09","trigrel":"M2C09","trigeq":"M2C09","trigeq2":"M2C09","trigfn":"M2C09","expo":"M2C05","expfrac":"M2C05","log":"M2C07","logbase":"M2C07","modexp":"M2C05","sinlaw":"M2C08","triaire":"M2C08","cart":"M2C01","droitesinter":"M2C01","cercle":"M2C01","cercletan":"M2C01","rel":"M1C01","fracops":"M1C01","puiss":"M1C01","rac":"M1C01","racenc":"M1C01","sci":"M1C01","scicalc":"M1C01","pct":"M1C01","arith":"M1C01","ensembles":"M1C02","divcrit":"M1C03","tradexpr":"M1C03","exactes":"M1C08","absval":"M2C06","eqirr":"M1C07","morceaux":"M2C06","transf":"M1C04","vecteurs":"M2C10","tauxvar":"M3C03","nbderive":"M3C03","tangente":"M3C03","derivref":"M3C03","derivregles":"M3C03","derivprodquot":"M3C03","derivcomp":"M3C03","variations":"M3C03","optimderiv":"M3C03"},"MATU_ALT":{"ineq":"M1C05","absval":"M1C04","ineqfrac":"M1C07","morceaux":"M1C04","trigrel":"M1C10"},"MP":{"ensembles":"CN","vabs":"CN","fracadd":"CN","prio":"CN","rel":"CN","arith":"CN","fracmul":"CN","puiss":"CN","rac":"CN","ratden":"CN","reduire":"CA","distrib":"CA","polyop":"CA","idrem":"CA","factor":"CA","factor2":"CA","fracrat":"CA","valint":"CA","formule":"CA","eq1":"EQ","eqparam":"EQ","probeq":"EQ","eq2":"EQ","eq2disc":"EQ","trinfact":"EQ","exactes":"GE","droitesrem":"GE","pyth":"GE","thales":"GE","euclide":"GE","angles":"GE","trigo":"TR","sys2":"SY","sys3":"SY","sysgraph":"SY","fimg":"FO","domaine":"FO","inter":"FO","affine":"FA","droites":"FA","f2":"FQ","f2expr":"FQ","optim":"FQ","trigcercle":"TG","sinlaw":"TG","trigeq":"TG","statfreq":"AD","stats":"AD","quartiles":"AD","divcrit":"CN","premiers":"CN","fracsimp":"CN","fracops":"CN","pctvar":"CN","pythfig":"GE","pythrec":"GE","eqfrac":"EQ","parenth":"CA","eq2fact":"EQ","eqspec":"EQ","sysprob":"SY","lectgraph":"FO","cercthales":"GE","trigexact":"TR","geocomb":"GE","affzero":"FA","modaff":"FA","f2formes":"FQ","f2trois":"FQ","trigassoc":"TG","trigeq2":"TG","triaire":"TG","droitesinter":"FA"}};
const THEME_LABEL = {"CO":{"9C01":"1. Écritures décimale et fractionnaire décimale","9C02":"2. Unités et mesures","9C03":"3. Géométrie du plan","9C04":"4. Arithmétique","9C05":"5. Aires et périmètres","9C06":"6. Nombres relatifs","9C07":"7. 3D : espace, grandeurs et mesures","9C08":"8. Écriture fractionnaire (dans Q+)","9C09":"9. Proportionnalité","9C10":"10. Calcul littéral","9C11":"11. Transformations du plan","9C12":"12. Diagrammes","10C01":"1. Nombres relatifs et révision des décimaux","10C02":"2. Aires et périmètres","10C03":"3. Écriture fractionnaire","10C04":"4. 3D : espace, grandeurs et mesures","10C05":"5. Unités","10C06":"6. Puissances et racines","10C07":"7. Calcul littéral","10C08":"8. Théorème de Pythagore","10C09":"9. Équations","10C10":"10. Proportionnalité","10C11":"11. Fonctions","10C12":"12. Figures planes","10C13":"13. Transformations du plan","10C14":"14. Diagrammes","11C01":"1. Nombres et opérations","11C02":"2. Théorème de Pythagore","11C03":"3. 3D : espace, grandeurs et mesures","11C04":"4. Proportionnalité, grandeurs quotients et unités","11C05":"5. Calcul littéral","11C06":"6. Équations","11C07":"7. Angles","11C08":"8. Théorème de Thalès","11C09":"9. Systèmes d'équations","11C10":"10. Fonctions","11C11":"11. Transformations du plan","11C12":"12. Probabilités"},"MATU":{"M1C01":"1. Nombres","M1C02":"2. Ensembles","M1C03":"3. Argumenter","M1C04":"4. Fonctions","M1C05":"5. Degrés 0 et 1","M1C06":"6. Calcul littéral","M1C07":"7. Degré 2","M1C08":"8. De Thalès à Pythagore","M1C09":"9. Cercles","M1C10":"10. Trigonométrie du triangle rectangle","M2C01":"1. Équations cartésiennes","M2C02":"2. Raisonner en géométrie","M2C03":"3. Fonctions polynomiales","M2C04":"4. Fonctions rationnelles","M2C05":"5. Exponentielles","M2C06":"6. Composition et réciproque","M2C07":"7. Logarithmes","M2C08":"8. Trigonométrie du triangle quelconque","M2C09":"9. Fonctions trigonométriques","M2C10":"Géométrie vectorielle","M3C01":"1. Prérequis","M3C02":"2. Limites et continuité","M3C03":"3. Dérivation","M3C04":"4. Dérivation (théorie)","M3C05":"5. Combinatoire et probabilités","M3C06":"6. Géométrie vectorielle","M4C01":"1. Intégration","M4C02":"2. Logarithme et exponentielle","M4C03":"3. Algèbre linéaire","M4C04":"4. Probabilités et statistique"},"MP":{"CN":"Calcul numérique","CA":"Calcul algébrique","EQ":"Équations","GE":"Géométrie","TR":"Trigonométrie du triangle rectangle","SY":"Systèmes d'équations linéaires","FO":"Fonctions : généralités","FA":"Fonctions affines","FQ":"Fonctions quadratiques","TG":"Trigonométrie","AD":"Analyse de données","EA":"Équations avancées","PL":"Puissances et logarithmes","EL":"Équations exponentielles et logarithmiques","VS":"Volumes et similitude","CO":"Systèmes de coordonnées","VE":"Géométrie vectorielle en dimension 2 et 3","DP":"Droites paramétriques","IN":"Inéquations","FP":"Fonctions : transformations et polynômes","FS":"Fonctions sinusoïdales, exponentielles et logarithmiques"}};


ORDRE.FR = {"suitedef":1000,"suitearith":1001,"suitegeo":1002,"suitesomme":1003,"pscal":1004,"expfn":1005,"probtot":1006,"vaesp":1007,"suitelim":1008,"binom":1009};


Object.assign(ORDRE.MATU, {"primitives":200,"integrale":201,"aireint":202,"volrev":203,"lnexp":210,"croissance":211,"condbayes":230,"varalea":231,"binomiale":232});
Object.assign(ORDRE_THEME.MATU, {"primitives":"M4C01","integrale":"M4C01","aireint":"M4C01","volrev":"M4C01","lnexp":"M4C02","croissance":"M4C02","condbayes":"M4C04","varalea":"M4C04","binomiale":"M4C04"});

Object.assign(ORDRE.MATU, {"matrices":220,"translin":221,"appllin":222,"stats":233,"quartiles":234,"normale":235});
Object.assign(ORDRE_THEME.MATU, {"matrices":"M4C03","translin":"M4C03","appllin":"M4C03","stats":"M4C04","quartiles":"M4C04","normale":"M4C04"});

Object.assign(ORDRE.MATU, {"vect3d":150,"colin":151,"droite3d":152,"plans":153,"posrel":154,"pscal3d":155,"distances":156,"sphere":157});
Object.assign(ORDRE_THEME.MATU, {"vect3d":"M3C06","colin":"M3C06","droite3d":"M3C06","plans":"M3C06","posrel":"M3C06","pscal3d":"M3C06","distances":"M3C06","sphere":"M3C06"});


Object.assign(ORDRE.MATU, {"limites":105.1,"limitinf":105.2,"asymptotes":105.3,"continuite":105.4,"derivseconde":114.1,"etudefct":114.2,"combi":120,"probaxiomes":121,"probarbre":122});
Object.assign(ORDRE_THEME.MATU, {"limites":"M3C02","limitinf":"M3C02","asymptotes":"M3C02","continuite":"M3C02","derivseconde":"M3C03","etudefct":"M3C03","combi":"M3C05","probaxiomes":"M3C05","probarbre":"M3C05"});

Object.assign(ORDRE.MATU, {"intparties":204,"intsubst":205,"etudelnexp":212,"eqdiff":213});
Object.assign(ORDRE_THEME.MATU, {"intparties":"M4C01","intsubst":"M4C01","etudelnexp":"M4C02","eqdiff":"M4C02"});

Object.assign(ORDRE.MATU, {"statdesc":233.5});
Object.assign(ORDRE_THEME.MATU, {"statdesc":"M4C04"});



["rac", "racenc", "pct", "scicalc", "divcrit", "tradexpr"].forEach((id) => { delete ORDRE_THEME.MATU[id]; });
Object.assign(ORDRE.MATU, {"fracper":3.5,"racprop":4.1,"ratden":4.2,"tradalg":10.1,"contrex":10.2,"demoalg":10.3,"implication":10.4});
Object.assign(ORDRE_THEME.MATU, {"fracper":"M1C01","racprop":"M1C01","ratden":"M1C01","tradalg":"M1C03","contrex":"M1C03","demoalg":"M1C03","implication":"M1C03"});



Object.assign(ORDRE.MATU, {"ineqpoly":81.5});
Object.assign(ORDRE_THEME.MATU, {"ineqpoly":"M2C03","ineq":"M1C05","trigrel":"M1C10"});
delete ORDRE_THEME.MATU_ALT.ineq; delete ORDRE_THEME.MATU_ALT.trigrel;



Object.assign(THEME_LABEL.MATU, {"M4C05":"5. Nombres complexes","M4C06":"6. Suites et séries"});
Object.assign(ORDRE.MATU, {"derivth":115,"pvect":157.5,"syslin":220.5,"bases":222.5,"bayes":230.5,"cplxalg":240,"cplxtrig":241,"cplxeq":242,"suitegeom":250,"serie":251});
Object.assign(ORDRE_THEME.MATU, {"derivth":"M3C04","pvect":"M3C06","syslin":"M4C03","bases":"M4C03","bayes":"M4C04","cplxalg":"M4C05","cplxtrig":"M4C05","cplxeq":"M4C05","suitegeom":"M4C06","serie":"M4C06"});


ORDRE_THEME.MATU_REP = {"polyfact":"M3C01","fracrat":"M3C01","ineqpoly":"M3C01","ineqfrac":"M3C01","compo":"M3C01","expo":"M3C01","log":"M3C01","trigfn":"M3C01"};



Object.assign(THEME_LABEL.MATU, {"M4C07":"7. Géométrie dans l'espace"});
Object.assign(ORDRE.MATU, {"graphefct":13.5,"ineqgraph":81.6,"densite":231.5,"approxnorm":235.5,"geoesp":260});
Object.assign(ORDRE_THEME.MATU, {"graphefct":"M1C04","ineqgraph":"M2C03","densite":"M4C04","approxnorm":"M4C04","geoesp":"M4C07"});
Object.assign(ORDRE.CO, {"repere3d":82.5});
ORDRE_THEME.CO_BY.repere3d = {"11":"11C03"};





const Expr = (() => {



function tokenize(src, o = {}) {
const s = String(src)
.replace(/[−–]/g, "-").replace(/[×·∙⋅]/g, "*").replace(/[÷:]/g, "/")
.replace(/²/g, "^2").replace(/³/g, "^3")
.replace(/(\d)'(?=\d{3})/g, "$1")
.replace(/(\d)\s+(?=\d{3}\b)/g, "$1")
.replace(/\[/g, "(").replace(/\]/g, ")");
const toks = [];
let i = 0;
while (i < s.length) {
const c = s[i];
if (/\s/.test(c)) { i++; continue; }
if (/[0-9.,]/.test(c)) {
let j = i, seenSep = false;
while (j < s.length && (/[0-9]/.test(s[j]) || (!seenSep && /[.,]/.test(s[j]) && /[0-9]/.test(s[j + 1] || "")))) {
if (/[.,]/.test(s[j])) seenSep = true;
j++;
}
if (j === i) throw new Error("Nombre mal écrit");
toks.push({ t: "num", v: parseFloat(s.slice(i, j).replace(",", ".")) });
i = j; continue;
}
if (c === "√") { toks.push({ t: "fn", v: "sqrt" }); i++; continue; }
if (c === "∛") { toks.push({ t: "fn", v: "cbrt" }); i++; continue; }
if (c === "π") { toks.push({ t: "const", v: "pi" }); i++; continue; }
if (c === "°" && o.deg) { i++; continue; }
if (/[a-zA-Zéè]/.test(c)) {
let j = i;
while (j < s.length && /[a-zA-Zéè]/.test(s[j])) j++;
const w = s.slice(i, j).toLowerCase();
if (w === "sqrt" || w === "racine" || w === "rac") toks.push({ t: "fn", v: "sqrt" });
else if (w === "cbrt") toks.push({ t: "fn", v: "cbrt" });
else if (w === "ln") toks.push({ t: "fn", v: "ln" });
else if (w === "log") toks.push({ t: "fn", v: "log" });

else if (["sin", "cos", "tan"].includes(w) && s.startsWith("⁻¹", j)) { toks.push({ t: "fn", v: "a" + w, deg: !!o.deg }); j += 2; }
else if (/^a(?:rc)?(sin|cos|tan)$/.test(w)) toks.push({ t: "fn", v: "a" + w.slice(-3), deg: !!o.deg });
else if (["sin", "cos", "tan", "exp"].includes(w)) toks.push(w === "exp" ? { t: "fn", v: w } : { t: "fn", v: w, deg: !!o.deg });
else if (w === "e" && !/[a-z]/i.test(s[j] || "")) toks.push({ t: "const", v: "e" });
else if (w === "pi") toks.push({ t: "const", v: "pi" });

else if (/^[xe]+$/.test(w) && w.includes("x")) for (const ch of w) toks.push(ch === "e" ? { t: "const", v: "e" } : { t: "var", v: ch });
else for (const ch of w) toks.push({ t: "var", v: ch });
i = j; continue;
}
if ("+-*/^();=".includes(c)) { toks.push({ t: "op", v: c }); i++; continue; }
throw new Error("Caractère non reconnu : « " + c + " »");
}
return toks;
}

function parse(src, o) {
const toks = tokenize(src, o);
let p = 0;
const peek = () => toks[p];
const isOp = (v) => peek() && peek().t === "op" && peek().v === v;
const startsFactor = () => {
const k = peek();
return k && (k.t === "num" || k.t === "var" || k.t === "const" || k.t === "fn" || (k.t === "op" && k.v === "("));
};
function list() {
const items = [stripEq(expr())];
while (isOp(";")) { p++; items.push(stripEq(expr())); }
return items.length === 1 ? items[0] : { t: "list", items };
}

function stripEq(e) {
if (isOp("=")) {
p++;
const r = expr();
if (e.t === "var") return r;
return { t: "eq", a: e, b: r };
}
return e;
}
function expr() {
let a = term();
while (isOp("+") || isOp("-")) {
const o = toks[p++].v;
a = { t: o === "+" ? "add" : "sub", a, b: term() };
}
return a;
}
function term() {
let a = unary();
for (;;) {
if (isOp("*") || isOp("/")) {
const o = toks[p++].v;
a = { t: o === "*" ? "mul" : "div", a, b: unary() };
} else if (startsFactor()) {
a = { t: "mul", a, b: power(), implicit: true };
} else break;
}
return a;
}
function unary() {
if (isOp("-")) { p++; return { t: "neg", a: unary() }; }
if (isOp("+")) { p++; return unary(); }
return power();
}
function power() {
const base = primary();
if (isOp("^")) { p++; return { t: "pow", a: base, b: unary() }; }
return base;
}
function primary() {
const k = peek();
if (!k) throw new Error("Expression incomplète");
if (k.t === "num") { p++; return { t: "num", v: k.v }; }
if (k.t === "var") { p++; return { t: "var", v: k.v }; }
if (k.t === "const") { p++; return { t: "const", v: k.v }; }
if (k.t === "fn") {
p++;

return k.deg ? { t: "fn", f: k.v, a: power(), deg: true } : { t: "fn", f: k.v, a: power() };
}
if (isOp("(")) {
p++;
const e = expr();
if (!isOp(")")) throw new Error("Parenthèse non fermée");
p++;
return { t: "par", a: e };
}
throw new Error("Symbole inattendu : « " + k.v + " »");
}
const tree = list();
if (p < toks.length) throw new Error("Symbole en trop : « " + toks[p].v + " »");
return tree;
}

function evaluate(n, env = {}) {
switch (n.t) {
case "num": return n.v;
case "const": return n.v === "e" ? Math.E : Math.PI;
case "var": return env[n.v] !== undefined ? env[n.v] : NaN;
case "par": return evaluate(n.a, env);
case "neg": return -evaluate(n.a, env);
case "add": return evaluate(n.a, env) + evaluate(n.b, env);
case "sub": return evaluate(n.a, env) - evaluate(n.b, env);
case "mul": return evaluate(n.a, env) * evaluate(n.b, env);
case "div": return evaluate(n.a, env) / evaluate(n.b, env);
case "pow": return Math.pow(evaluate(n.a, env), evaluate(n.b, env));
case "fn": { const v = evaluate(n.a, env), D = Math.PI / 180;
if (n.deg && /^(sin|cos|tan)$/.test(n.f)) return Math[n.f](v * D);
if (/^a(sin|cos|tan)$/.test(n.f)) return Math[n.f](v) / (n.deg ? D : 1);
return n.f === "sqrt" ? Math.sqrt(v) : n.f === "cbrt" ? Math.cbrt(v) : n.f === "ln" ? Math.log(v) : n.f === "sin" ? Math.sin(v) : n.f === "cos" ? Math.cos(v) : n.f === "tan" ? Math.tan(v) : n.f === "exp" ? Math.exp(v) : Math.log10(v); }
default: return NaN;
}
}

const fmtNum = (v) => String(+v.toPrecision(12)).replace(".", "{,}");
function tex(n) {
switch (n.t) {
case "num": return fmtNum(n.v);
case "const": return n.v === "e" ? "e" : "\\pi";
case "var": return n.v;
case "par": return "\\left(" + tex(n.a) + "\\right)";
case "neg": return "-" + tex(n.a);
case "add": return tex(n.a) + " + " + tex(n.b);
case "sub": return tex(n.a) + " - " + tex(n.b);
case "mul": return tex(n.a) + (n.implicit ? " " : " \\cdot ") + tex(n.b);
case "div": return "\\frac{" + tex(unpar(n.a)) + "}{" + tex(unpar(n.b)) + "}";
case "pow": return "{" + tex(n.a) + "}^{" + tex(unpar(n.b)) + "}";
case "fn": return n.f === "sqrt" ? "\\sqrt{" + tex(unpar(n.a)) + "}" : n.f === "cbrt" ? "\\sqrt[3]{" + tex(unpar(n.a)) + "}" : /^a(sin|cos|tan)$/.test(n.f) ? "\\" + n.f.slice(1) + "^{-1}\\left(" + tex(unpar(n.a)) + "\\right)"
: "\\" + n.f + "\\left(" + tex(unpar(n.a)) + (n.deg ? "^{\\circ}" : "") + "\\right)";
case "list": return n.items.map(tex).join(" \\; ; \\; ");
case "eq": return tex(n.a) + " = " + tex(n.b);
default: return "?";
}
}
const unpar = (n) => (n.t === "par" ? n.a : n);

const vars = (n, s = new Set()) => {
if (!n) return s;
if (n.t === "var") s.add(n.v);
for (const k of ["a", "b"]) if (n[k]) vars(n[k], s);
if (n.items) n.items.forEach((i) => vars(i, s));
return s;
};
const hasSum = (n) => {
n = unpar(n);
if (n.t === "add" || n.t === "sub") return vars(n).size > 0;
if (n.t === "neg") return hasSum(n.a);
return false;
};

function isProduct(n) {
n = unpar(n);
while (n.t === "neg") n = unpar(n.a);
return n.t === "mul" || (n.t === "pow" && hasSum(n.a));
}

function isExpanded(n) {
if (!n) return true;
if (n.t === "mul" && (hasSum(n.a) || hasSum(n.b))) return false;
if (n.t === "pow" && hasSum(n.a)) return false;
if (n.t === "div" && vars(n.b).size > 0) return false;
return ["a", "b"].every((k) => isExpanded(n[k]));
}



function monoSig(n) {
const pw = {}; let nums = 0, dens = 0, ok = true;
const walk = (m, den) => {
m = unpar(m);
if (m.t === "neg") return walk(m.a, den);
if (m.t === "num") { if (den) dens++; else nums++; if (!den && m.v === 0) ok = false; return; }
if (m.t === "const") { nums++; return; }


const ex = (e) => { e = unpar(e); return e.t === "num" ? e.v : e.t === "neg" && unpar(e.a).t === "num" ? -unpar(e.a).v : null; };
if (m.t === "var") { if (pw[m.v]) ok = false; pw[m.v] = den ? -1 : 1; return; }
if (m.t === "pow" && unpar(m.a).t === "var" && ex(m.b) !== null && ex(m.b) !== 0) { const v = unpar(m.a).v; if (pw[v]) ok = false; pw[v] = den ? -ex(m.b) : ex(m.b); return; }
if (den) { ok = false; return; }
if (m.t === "mul") { walk(m.a, den); walk(m.b, den); return; }
if (m.t === "div") { walk(m.a, den); walk(m.b, true); return; }
ok = false;
};
walk(n, false);
if (!ok || nums > 1 || dens > 1) return null;
return Object.keys(pw).sort().map((k) => k + pw[k]).join("");
}
function isReduced(n) {
const terms = [], split = (m) => { m = unpar(m); if (m.t === "add" || m.t === "sub") { split(m.a); split(m.b); } else if (m.t === "neg" && ["add", "sub"].includes(unpar(m.a).t)) split(m.a); else terms.push(m); };
split(n);
const sigs = terms.map(monoSig);
return sigs.every((s) => s !== null) && new Set(sigs).size === sigs.length;
}

function sumFactors(n) {
n = unpar(n);
while (n.t === "neg") n = unpar(n.a);
if (n.t === "mul") return sumFactors(n.a) + sumFactors(n.b);
if (n.t === "pow" && hasSum(n.a)) return unpar(n.b).t === "num" ? unpar(n.b).v : 1;
return hasSum(n) ? 1 : 0;
}




function factorsOf(n, out = []) {
n = unpar(n);
while (n.t === "neg") n = unpar(n.a);
if (n.t === "mul") { factorsOf(n.a, out); factorsOf(n.b, out); }
else if (n.t === "pow" && hasSum(n.a)) factorsOf(n.a, out);
else out.push(n);
return out;
}
function coefs(n, v) {
const N = 7, ys = [];
for (let x = 0; x < N; x++) { const y = evaluate(n, { [v]: x }); if (!isFinite(y)) return null; ys.push(y); }
const A = ys.map((y, i) => [...Array.from({ length: N }, (_, k) => i ** k), y]);
for (let c = 0; c < N; c++) { let p = c; for (let r = c + 1; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]];
for (let r = 0; r < N; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k <= N; k++) A[r][k] -= f * A[c][k]; } }
const cs = A.map((row, i) => row[N] / row[i]);
if (!cs.every((c) => Math.abs(c - Math.round(c)) < 1e-6)) return null;
return cs.map(Math.round);
}
const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a));
function loose(n) {
let k = 0;
for (const f of factorsOf(n)) {
if (!hasSum(f)) continue;
const vs = [...vars(f)]; if (vs.length !== 1) continue;
const c = coefs(f, vs[0]); if (!c) continue;
const nz = c.filter((x) => x !== 0); if (nz.length < 2) continue;
if (c[0] === 0 || nz.reduce(gcdI) > 1) k++;
}
return k;
}

const SAMPLES = [-3.7, -1.3, 0.6, 2.2, 4.1];
function sameValue(u, v, rel = 1e-9) {
if (!isFinite(u) || !isFinite(v)) return false;
return Math.abs(u - v) <= rel * Math.max(1, Math.abs(v));
}

function equivalent(a, b, pos) {
const vs = [...new Set([...vars(a), ...vars(b)])], S = pos ? [0.7, 1.3, 2.2, 3.7, 4.1, 5.9, 0.4] : SAMPLES;
let valid = 0;
for (let i = 0; i < S.length; i++) {
const env = {};
vs.forEach((v, j) => (env[v] = S[(i + 2 * j) % S.length] + (pos ? j * 0.37 : 0)));
const want = evaluate(b, env);
if (!isFinite(want)) continue;
valid++;
if (!sameValue(evaluate(a, env), want, 1e-8)) return false;
}
return valid >= 2;
}


const nodes = (n) => (!n || typeof n !== "object" ? 0 : 1 + nodes(n.a) + nodes(n.b));
const hasDiv = (n) => !!n && typeof n === "object" && ((n.t === "div" && vars(n.b).size > 0) || hasDiv(n.a) || hasDiv(n.b));

function isOneFrac(n) {
n = unpar(n);
while (n.t === "neg") n = unpar(n.a);
return n.t === "div" && !hasDiv(n.a) && !hasDiv(n.b);
}
return { parse, evaluate, tex, vars, isProduct, isExpanded, isReduced, sumFactors, loose, equivalent, sameValue, unpar, nodes, hasDiv, isOneFrac };
})();


const SolSet = (() => {
const INF = /^\s*(\+?\s*(∞|inf(ini)?|oo))\s*$/i, NINF = /^\s*-\s*(∞|inf(ini)?|oo)\s*$/i;
const num = (s) => {
if (INF.test(s)) return Infinity;
if (NINF.test(s)) return -Infinity;
const t = Expr.parse(s);
if (Expr.vars(t).size) throw new Error("Borne illisible : " + s);
return Expr.evaluate(t);
};
const inside = (ivs, x) => ivs.some(([a, ai, b, bi]) => (x > a || (ai && x === a) || (ai && Expr.sameValue(x, a))) && (x < b || (bi && x === b) || (bi && Expr.sameValue(x, b))));

function parse(input) {
let s = String(input).trim().replace(/≤|=</g, "<=").replace(/≥|=>/g, ">=").replace(/≠|=\/=|<>/g, "!=").replace(/−/g, "-").replace(/\s+/g, " ");
if (/^(aucune?s?|∅|\{\s*\}|vide|pas de solution|impossible)/i.test(s)) return [];
const ALL = "(?:ℝ|R|IR|tous|tout)";
if (new RegExp("^" + ALL + "$", "i").test(s)) return [[-Infinity, false, Infinity, false]];
let m = s.match(new RegExp("^" + ALL + "\\s*(?:\\\\|\\-|privé de|sauf)\\s*\\{?([^}]*)\\}?$", "i"));
if (m) return excl(m[1].split(/;|\s+et\s+/).map((x) => num(x)));
const pieces = s.split(/\s*(?:∪|\bU\b|\bou\b|\bor\b)\s*/i);
let out = [], ex = [];
for (const pc of pieces) {
let q = pc.trim();
if (!q) continue;
if ((m = q.match(/^([\[\]\(])\s*(.+?)\s*;\s*(.+?)\s*([\[\]\)])$/)) || (m = q.match(/^([\[\]\(])\s*([^,;]+?)\s*,\s*([^,;]+?)\s*([\[\]\)])$/))) {
out.push([num(m[2]), m[1] === "[", num(m[3]), m[4] === "]"]); continue;
}
if ((m = q.match(/^(.+?)\s*(<=|<)\s*x\s*(<=|<)\s*(.+)$/i))) { out.push([num(m[1]), m[2] === "<=", num(m[4]), m[3] === "<="]); continue; }
if ((m = q.match(/^(.+?)\s*(>=|>)\s*x\s*(>=|>)\s*(.+)$/i))) { out.push([num(m[4]), m[3] === ">=", num(m[1]), m[2] === ">="]); continue; }
if ((m = q.match(/^x\s*(<=|>=|<|>|!=|=)\s*(.+)$/i))) { add(out, ex, m[1], num(m[2])); continue; }
if ((m = q.match(/^(.+?)\s*(<=|>=|<|>)\s*x$/i))) { add(out, ex, { "<=": ">=", ">=": "<=", "<": ">", ">": "<" }[m[2]], num(m[1])); continue; }
throw new Error("Écris par exemple « x <= -2 ou x > 3 », « -1 < x <= 4 » ou « ]-∞ ; 2] ∪ [5 ; +∞[ » (∞ : touche ∞ du clavier, ou « inf »).");
}
if (ex.length) { const e = excl(ex); return out.length ? out.concat(e) : e; }
return out;
}
function add(out, ex, op, v) {
if (op === "<") out.push([-Infinity, false, v, false]);
else if (op === "<=") out.push([-Infinity, false, v, true]);
else if (op === ">") out.push([v, false, Infinity, false]);
else if (op === ">=") out.push([v, true, Infinity, false]);
else if (op === "=") out.push([v, true, v, true]);
else ex.push(v);
}
function excl(vals) {
const v = [...vals].sort((a, b) => a - b), out = [];
let lo = -Infinity;
v.forEach((x) => { out.push([lo, false, x, false]); lo = x; });
out.push([lo, false, Infinity, false]);
return out;
}

function check(want, got) {
const bs = [...new Set(want.concat(got).flatMap(([a, , b]) => [a, b]).filter(isFinite))].sort((a, b) => a - b);
const pts = [], edges = new Set(bs);
if (!bs.length) pts.push(0, 1e4, -1e4);
bs.forEach((b, i) => { pts.push(b, b - 1e-6, b + 1e-6); if (i < bs.length - 1) pts.push((b + bs[i + 1]) / 2); });
if (bs.length) pts.push(bs[0] - 1.7, bs[bs.length - 1] + 1.7, -1e5, 1e5);
let edgeOnly = true, bad = false;
for (const x of pts) if (inside(want, x) !== inside(got, x)) { bad = true; if (!edges.has(x)) edgeOnly = false; }
if (!bad) return { status: "correct" };
if (edgeOnly) return { status: "close", message: "Les intervalles sont justes : vérifie si les bornes sont comprises ou exclues." };
return { status: "wrong" };
}

const nstr = (v, tex) => {
if (v === Infinity) return tex ? "+\\infty" : "+∞";
if (v === -Infinity) return tex ? "-\\infty" : "-∞";
if (Number.isInteger(v)) return String(v);
for (let d = 2; d <= 30; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return tex ? (v < 0 ? "-" : "") + "\\frac{" + Math.abs(Math.round(v * d)) + "}{" + d + "}" : Math.round(v * d) + "/" + d;
return tex ? String(+v.toFixed(3)).replace(".", "{,}") : String(v);
};
function show(ivs, tex = true) {
if (!ivs.length) return tex ? "\\varnothing" : "aucune";
const sep = tex ? " \\cup " : " ∪ ";
return ivs.map(([a, ai, b, bi]) => a === b ? (tex ? "\\{" + nstr(a, tex) + "\\}" : "[" + nstr(a) + " ; " + nstr(a) + "]") : (ai ? "[" : "]") + nstr(a, tex) + (tex ? " \\, ; \\, " : " ; ") + nstr(b, tex) + (bi ? "]" : "[")).join(sep);
}
return { parse, check, show, inside };
})();



function diagnose(q, input) {
const spec = q.spec;

if (spec && spec.kind === "expr") {
let g; try { g = Expr.parse(String(input)); } catch (e) { return null; }
for (const tr of q.traps || []) if (tr.e) { try { if (Expr.equivalent(g, Expr.parse(tr.e))) return tr.m; } catch (e) {} }
try { if (Expr.equivalent(g, Expr.parse("-(" + spec.expr + ")"))) return "Tous les signes sont inversés : vérifie le signe devant la parenthèse (un « − » change tous les signes)."; } catch (e) {}
return null;
}

if (spec && ["pair", "ineq", "solset"].includes(spec.kind)) {
for (const tr of q.traps || []) if (tr.spec) { try { if (checkAnswer(tr.spec, input).status === "correct") return tr.m; } catch (e) {} }
if (spec.kind !== "pair") return null;
}

if (spec && spec.kind === "set") {
const raw = setInput(input), none = NONE_RE.test(String(input)), all = ALL_RE.test(raw);
let got = null;
if (!none && !all) { try { const t = Expr.parse(raw); const items = t.t === "list" ? t.items : [t]; if (items.some((i) => Expr.vars(i).size)) return null; got = items.map((i) => Expr.evaluate(i)); } catch (e) { return null; } }
const same = (A, B) => A.every((x) => B.some((y) => Expr.sameValue(x, y))) && B.every((y) => A.some((x) => Expr.sameValue(x, y)));
for (const tr of q.traps || []) {
if (tr.none && none) return tr.m;
if (tr.all && all) return tr.m;
if (tr.s && got && same(got, tr.s)) return tr.m;

if (tr.spec && tr.spec.kind === "set" && Array.isArray(tr.spec.values) && got && same(got, tr.spec.values)) return tr.m;
}
if (got && !spec.all && spec.values.length && got.length === spec.values.length && same(got.map((x) => -x), spec.values)) return "Les nombres sont bons, mais pas les signes : " + "x − a = 0 donne x = a.";
return null;
}
if (!spec || spec.kind !== "value") return null;
let v; try { const t = Expr.parse(input); if (Expr.vars(t).size) return null; v = Expr.evaluate(t); } catch (e) { return null; }
if (!isFinite(v)) return null;
const w = spec.value, tol = (x, y) => Math.abs(x - y) <= Math.max(spec.round ? spec.round * 0.6 : 0, 1e-6 * (Math.abs(y) >= 1 ? Math.abs(y) : Math.max(Math.abs(y), 1e-300)));
{ let best = null; for (const tr of q.traps || []) if (tr.v !== undefined && tol(v, tr.v) && (!best || Math.abs(v - tr.v) < Math.abs(v - best.v))) best = tr; if (best) return best.m; }


if (q.choix || q.compte) return null;
if (w !== 0 && tol(v, -w)) return "Le nombre est bon, mais pas le signe : vérifie les règles des signes.";
const tolK = (x, y, f) => Math.abs(x - y) <= Math.max(spec.round ? spec.round * 0.6 * f : 0, 1e-6 * Math.max(Math.abs(y), 1e-300));
for (const k of [1, 2, 3]) if (w !== 0 && (tolK(v, w * 10 ** k, 10 ** k) || tolK(v, w / 10 ** k, 10 ** -k))) return "Les chiffres sont bons, mais pas la virgule (ou l'unité) : vérifie la conversion ou le rang.";
if (w !== 0 && Math.abs(w) !== 1 && tol(v, 1 / w)) return "Tu as inversé : c'est l'inverse de la bonne réponse (numérateur et dénominateur échangés ?).";


if (Math.abs(w) > 1 && tol(v, w * w * w)) return "Ta réponse est le cube de la bonne réponse : il manque une dernière étape (une racine cubique ?).";
if (Math.abs(w) > 1 && tol(v, w * w)) return "Ta réponse est le carré de la bonne réponse : il manque une dernière étape.";
if (w > 1 && tol(v, Math.sqrt(w))) return "Ta réponse est la racine carrée de la bonne réponse : il manque une dernière étape.";
return null;
}






const UNIT_ALT = "(km\\/h|m\\/s|km\\/l|km[²³23]|[mcd]?m[²³23]|mm[²³23]?|km|cm|dm|m|ha|[mcdh]?[lL]|mg|kg|g|t|tonnes?|min|h|s|sec|secondes?|minutes?|heures?|jours?|j|ans?|années?|semaines?|mois|CHF|[Ff]r\\.?|francs?|€|euros?|EUR|cts?|centimes?|°C|°|degrés?|pixels?|personnes?|élèves?|habitants?|litres?|mètres?|kilomètres?|centimètres?|grammes?|kilos?|kilogrammes?)",
UNIT_RE = RegExp("^(.*[\\dπ)²³])\\s*" + UNIT_ALT + "\\.?\\s*$");
function stripUnit(s) { const m = String(s).trim().match(UNIT_RE); return m && /\d/.test(m[1]) ? m[1].trim() : String(s); }


const UNIT_SYN = { l: "l", litre: "l", kilo: "kg", kilogramme: "kg", gramme: "g", tonne: "t", fr: "CHF", "fr.": "CHF", franc: "CHF", euro: "€", eur: "€", sec: "s", seconde: "s", minute: "min", heure: "h", jour: "j", an: "an", année: "an", semaine: "sem", degré: "°", mètre: "m", kilomètre: "km", centimètre: "cm", ct: "ct", centime: "ct", "dm³": "l", "cm³": "ml", "°c": "°" };
function unitKey(u) {
u = String(u).replace(/(m)2$/, "$1²").replace(/(m)3$/, "$1³");
if (/^(pixel|personne|élève|habitant)/.test(u)) return "";
if (/^[mcdh]?L$/.test(u)) u = u.toLowerCase();
const b = u.length > 2 && !/^(cts|ans|mois)$|\//.test(u) ? u.replace(/s$/, "") : u, k = b.toLowerCase();
return UNIT_SYN[k] || (k === "cts" ? "ct" : k === "ans" ? "an" : u);
}

function unitOf(sol, sp, ask) {
if (!sp || sp.kind !== "value" || !isFinite(sp.value) || sp.pctOk) return;
const t = String(sol || "").replace(/\\(?:text|mathrm)\s*\{([^{}]*)\}/g, " $1").replace(/\\[,;:! ()]|~|\\quad|[\u202f\u00a0]/g, " ").replace(/\{,\}/g, ",")
.replace(/\^\{?2\}?/g, "²").replace(/\^\{?3\}?/g, "³").replace(/\^\{?\\circ\}?/g, "°").replace(/\\euro\b/g, "€");
const ks = new Set(), re = RegExp("(\\d[\\d'’]*(?:,\\d+)?)(?:\\s*(?=[°€])|\\s+)" + UNIT_ALT + "(?![\\wÀ-ÿ²³/^'’])", "g");
for (const m of t.matchAll(re)) {
const n = +m[1].replace(/['’]/g, "").replace(",", "."), dec = (m[1].split(",")[1] || "").length, v = Math.abs(sp.value);
if (Math.abs(n - v) <= (sp.round ? sp.round / 2 : 0) + (dec ? 0.5 * 10 ** -dec : 0) + 1e-9 * Math.max(1, v)) ks.add(unitKey(m[2]));
}

const k = ks.size === 1 && [...ks][0], en = [...String(ask || "").matchAll(RegExp("\\ben " + UNIT_ALT + "(?![\\wÀ-ÿ²³])", "g"))].map((m) => unitKey(m[1]));
return k && (!en.length || en.includes(k)) ? k : undefined;
}
const NONE_RE = /aucun|∅|Ø|ø|⌀|vide|pas de solution|impossible|\{\s*\}/i, ALL_RE = /\btou[st]e?s?\b|ℝ|\bR\b|infinit/;
const setInput = (input) => String(input).replace(/\bou\b/gi, ";").replace(/\b[a-zA-Z]\w*\s*=(?!=)/g, " ").replace(/[{}]/g, " ").replace(/^\s*;|;\s*$/g, "").trim();


function finalForm(input, spec) {
let raw = String(input).replace(/^\s*[a-zA-Z]\s*=/, "").replace(/[\s'’]/g, "").replace(/,/g, ".").replace(/[−–]/g, "-")
.replace(/sqrt|racine/gi, "√").replace(/pi/gi, "π").replace(/[·×]/g, "*").replace(/°$/, "");
raw = raw.replace(/([\d)])\*(?=[√π])/g, "$1").replace(/^(-?)\((\d*√\d+)\)(\/\d+)$/, "$1$2$3").replace(/√\((\d+)\)/g, "√$1");
const num = "\\d+(\\.\\d+)?", pow = "\\(?-?\\d+(\\.\\d+)?\\)?\\^\\(?-?\\d+\\)?";
const rad = "\\d*√\\d+", ok = new RegExp("^-?(" + num + "|\\(?-?\\d+/\\d+\\)?|" + rad + "(/\\d+)?|\\d+/√\\d+|(" + num + ")?π(/\\d+)?" +
"|\\(?\\d+/\\d+\\)?π" + "|\\(?-?\\d+[+-]" + rad + "\\)?(/\\d+)?|\\(?-?" + rad + "[+-]\\d+\\)?(/\\d+)?" + (spec.pow ? "|" + pow : "") + ")$");
const res = "donne le résultat final, pas le calcul : " + (spec.pow ? "un nombre ou une seule puissance." : "un seul nombre (ou une fraction irréductible).");
if (!ok.test(raw)) return res.charAt(0).toUpperCase() + res.slice(1);

const fr = raw.match(/^-?\(?-?(\d+)\/(\d+)\)?$/), g = (u, v) => (v ? g(v, u % v) : u);
if (fr && (g(+fr[1], +fr[2]) > 1 || +fr[2] === 1)) return +fr[2] === 1 ? "Écris simplement le nombre entier." : "Simplifie la fraction : elle doit être irréductible.";

const cf = raw.match(/^-?(\d*)[√π]\d*\/(\d+)$/) || raw.match(/^-?\(?(\d+)\/(\d+)\)?π$/);
if (cf && g(+(cf[1] || 1), +cf[2]) > 1) return "Simplifie : le coefficient et le dénominateur ont un diviseur commun.";

const rc = raw.match(/√(\d+)/);
if (rc && Number.isInteger(Math.sqrt(+rc[1]))) return "Calcule la racine : le nombre sous le signe √ est un carré parfait.";
return null;
}



const ROUNDED_FRAC = "C'est une valeur arrondie : donne la valeur exacte, en fraction.";
function nonDecFrac(x) {
if (!isFinite(x) || Math.abs(x - Math.round(x)) < 1e-9) return false;
for (let q = 2; q <= 1000; q++) { const p = x * q; if (Math.abs(p - Math.round(p)) < 1e-7 * Math.max(1, Math.abs(p))) { while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q > 1; } }
return false;
}
function roundedFrac(node, want) {
const neg = node && node.t === "neg", t = neg ? node.a : node;
if (!t || t.t !== "num" || Number.isInteger(t.v) || !nonDecFrac(want)) return false;
const d = neg ? -t.v : t.v, k = (String(t.v).split(".")[1] || "").length;

return Math.abs(d - want) > 1e-9 * Math.max(1, Math.abs(want)) && Math.abs(d - want) <= Math.pow(10, -k) + 1e-12;
}









const AnsShow = (() => {
const P = (t, a) => ({ t, a }), B = (t, a, b, x) => Object.assign({ t, a, b }, x || {});
const atom = (n) => ["num", "var", "const", "fn", "par", "pow"].includes(n.t) && !(n.t === "num" && n.v < 0);
const isSum = (n) => n.t === "add" || n.t === "sub";
const negOf = (n) => (n.t === "neg" ? n.a : n.t === "num" && n.v < 0 ? { t: "num", v: -n.v } : n.t === "par" && (n.a.t === "neg" || (n.a.t === "num" && n.a.v < 0)) ? negOf(n.a) : null);
const isNum = (n, v) => n.t === "num" && Math.abs(n.v - v) < 1e-12;
function pretty(n) {
if (!n || typeof n !== "object") return n;
switch (n.t) {
case "par": { const a = pretty(n.a); return atom(a) || a.t === "div" ? a : P("par", a); }
case "neg": { const a = pretty(n.a); if (a.t === "num") return { t: "num", v: -a.v }; if (a.t === "neg") return a.a; return P("neg", isSum(a) ? P("par", a) : a); }
case "add": case "sub": {
let a = pretty(n.a), b = pretty(n.b), t = n.t;
if (isNum(a, 0)) return t === "add" ? b : pretty(P("neg", b));
if (isNum(b, 0)) return a;
const nb = negOf(b); if (nb) { b = nb; t = t === "add" ? "sub" : "add"; }
if (t === "sub" && isSum(b)) b = P("par", b);
return B(t, a, b);
}
case "mul": {
let a = pretty(n.a), b = pretty(n.b);
if (isNum(a, 1)) return b; if (isNum(b, 1)) return a;
if (isNum(a, -1)) return pretty(P("neg", b));
if (isSum(a)) a = P("par", a); if (isSum(b)) b = P("par", b);
if (b.t === "neg" || (b.t === "num" && b.v < 0)) b = P("par", b);
const bNeg = b.t === "par" && (b.a.t === "neg" || (b.a.t === "num" && b.a.v < 0));
const imp = !bNeg && (["var", "const", "par", "fn"].includes(b.t) || (b.t === "pow" && b.a.t !== "num"));
return B("mul", a, b, imp ? { implicit: true } : {});
}
case "div": { const a = Expr.unpar(pretty(n.a)), b = Expr.unpar(pretty(n.b)); if (isNum(b, 1)) return a; if (b.t === "num" && b.v < 0) return pretty(P("neg", B("div", a, { t: "num", v: -b.v }))); return B("div", a, b); }
case "pow": { const a = pretty(n.a), b = pretty(n.b); if (isNum(b, 1)) return a; return B("pow", atom(a) && a.t !== "pow" ? a : P("par", a), b); }
case "fn": return Object.assign({}, n, { a: pretty(n.a) });
case "list": return Object.assign({}, n, { items: n.items.map(pretty) });
case "eq": return B("eq", pretty(n.a), pretty(n.b));
default: return n;
}
}
const M = (t) => "\\(" + t + "\\)";
const texOf = (src) => { try { return Expr.tex(pretty(Expr.parse(String(src)))); } catch (e) { return null; } };

const numTex = (v, round) => {
if (!isFinite(v)) return v > 0 ? "+\\infty" : "-\\infty";
if (round) return String(+(Math.round(+(v / round).toPrecision(12)) * round).toPrecision(12)).replace(".", "{,}");
const r = +v.toPrecision(10);
if (Number.isInteger(r) || String(Math.abs(r)).split(".")[1].length <= 4) return milliers(r);
for (let d = 2; d <= 100; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (v < 0 ? "-" : "") + "\\frac{" + Math.abs(Math.round(v * d)) + "}{" + d + "}";
return String(+v.toPrecision(6)).replace(".", "{,}");
};
const milliers = (r) => { const [e, d] = String(Math.abs(r)).split("."); const g = Math.abs(r) >= 10000 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : e; return (r < 0 ? "-" : "") + g + (d ? "{,}" + d : ""); };
const OP = { "<": "<", ">": ">", "<=": "\\leq", ">=": "\\geq" };
function html(sp) {
if (!sp) return "";
switch (sp.kind) {
case "value": return isFinite(sp.value) ? M(numTex(sp.value, sp.round)) : "";
case "expr": { const t = sp.expr ? texOf(sp.expr) : null; return t ? M(t) : ""; }
case "set":
if (sp.all) return "tous les nombres";
if (!sp.values || !sp.values.length) return M("S = \\varnothing");
return M(sp.values.map((v) => (typeof v === "number" ? numTex(v) : texOf(v) || String(v))).join(" \\; ; \\; "));
case "pair": return sp.values ? M("(" + sp.values.map((v) => (typeof v === "number" ? numTex(v) : texOf(v) || String(v))).join(" \\, ; \\, ") + ")") : "";
case "ineq": return isFinite(sp.value) && OP[sp.op] ? M("x " + OP[sp.op] + " " + numTex(sp.value)) : "";
case "solset": return typeof SolSet !== "undefined" && sp.ivs ? M(SolSet.show(sp.ivs, true)) : "";
case "choice": { const c = sp.choices || sp.options; return c && c[sp.index] != null ? String(c[sp.index]) : ""; }
default: return "";
}
}
return { html, pretty, texOf };
})();

function checkAnswer(spec, input) {
const m = spec.unit && spec.kind === "value" && String(input).trim().match(UNIT_RE), r = checkAns(spec, input), u = m && /\d/.test(m[1]) && unitKey(m[2]);
return u && u !== spec.unit && r.status === "correct" ? { status: "form", message: "Vérifie l'unité." } : r;
}
function checkAns(spec, input) {
if (spec.kind === "value" && !(spec.pctOk && /%\s*$/.test(String(input)))) input = stripUnit(input);
if (spec.kind === "choice") return { status: input === spec.index ? "correct" : "wrong" };
if (spec.kind === "ineq") {
const m = String(input).replace(/≤/g, "<=").replace(/≥/g, ">=").match(/^\s*x\s*(<=|>=|<|>)\s*(.+)$/i);
if (!m) {

const v = spec.value, want = { "<": [[-Infinity, false, v, false]], "<=": [[-Infinity, false, v, true]], ">": [[v, false, Infinity, false]], ">=": [[v, true, Infinity, false]] }[spec.op];
if (want && /[\[\]∞]/.test(String(input))) return checkAnswer({ kind: "solset", ivs: want }, input);
return { status: "invalid", message: "Écris par exemple « x > 4 », « x <= -3 » ou « [3 ; +∞[ »." };
}
let v;
try { const t = Expr.parse(m[2]); v = Expr.evaluate(t); } catch (e) { return { status: "invalid", message: e.message }; }
const okVal = Expr.sameValue(v, spec.value), okOp = m[1] === spec.op;
if (okVal && okOp) return { status: "correct" };
if (okVal) return { status: "close", message: "La borne est juste ; vérifie le sens de l'inégalité (et s'il faut retourner le signe)." };
return { status: "wrong" };
}
if (spec.kind === "solset") {
let got;
try { got = SolSet.parse(input); } catch (e) { return { status: "invalid", message: e.message }; }
return SolSet.check(spec.ivs, got);
}

if (spec.kind === "value" && spec.pctOk && /%\s*$/.test(String(input))) {
const raw = String(input).replace(/%\s*$/, "").trim().replace(/[\s'’]/g, "").replace(",", ".");
if (!/^-?\d+(\.\d+)?$/.test(raw)) return { status: "invalid", message: "Écris le pourcentage avec un nombre, par exemple 86 %." };
const p = +raw / 100;
if (Expr.sameValue(p, spec.value) || Math.abs(p - spec.value) <= 5e-5 + 1e-12) return { status: "correct" };
if (Math.abs(p - spec.value) <= 5e-3) return { status: "close", message: "Presque : vérifie l'arrondi du pourcentage (au centième, par exemple 33,33 %)." };
return { status: "wrong" };
}
const none = NONE_RE.test(String(input));

if (spec.kind === "set" && (spec.all || ALL_RE.test(String(input)))) return { status: spec.all && ALL_RE.test(String(input)) && !none ? "correct" : "wrong" };
if (spec.kind === "set" && (none || spec.values.length === 0)) return { status: none && spec.values.length === 0 ? "correct" : spec.values.length === 0 ? "wrong" : "wrong" };
let tree;

const pairIn = (t) => { const m = String(t).trim().match(/^[(\[]\s*([^()\[\]]*;[^()\[\]]*)\s*[)\]]$/); return m ? m[1] : String(t); };
try { tree = Expr.parse(spec.kind === "set" ? setInput(input) : spec.kind === "pair" ? pairIn(spec.ratio ? String(input).replace(/\s*[:∶]\s*/g, " ; ") : input)  : String(input), spec.trigKeys ? { deg: true } : undefined); }
catch (e) { return { status: "invalid", message: e.message }; }
if (spec.kind === "value") {





if (spec.final) {
const fm = finalForm(input, spec);
if (fm) {
let same = false;
try { same = !Expr.vars(tree).size && Expr.sameValue(Expr.evaluate(tree), spec.value); } catch (e) {}
return { status: "form", calc: true, message: same ? "C'est la bonne valeur, mais " + fm.charAt(0).toLowerCase() + fm.slice(1) : fm };
}
}

if (spec.plain && !/^\s*-?\s*\d[\d'’ ]*([.,]\d+)?\s*$/.test(String(input))) return { status: "invalid", message: "Écris le résultat comme un nombre décimal (pas de fraction ni de calcul)." };
if (Expr.vars(tree).size) return { status: "invalid", message: "La réponse est un nombre : pas de lettre." };
const v = Expr.evaluate(tree);
if (!isFinite(v)) return { status: "invalid", message: "Ce calcul n'a pas de valeur (division par zéro ?)." };
if (spec.round) {
if (Math.abs(v - spec.value) <= spec.round / 2 + 1e-9) return { status: "correct" };


const r = spec.round, lab = r === 0.01 ? "au centième" : r === 0.1 ? "au dixième" : r === 0.001 ? "au millième" : r === 1 ? "à l'unité" : "à " + String(r).replace(".", ",") + " près";
if (Math.abs(v - spec.value) <= (r >= 1 ? r : r * 5)) return { status: "close", message: "Presque : vérifie l'arrondi (" + lab + ")." };
return { status: "wrong" };
}
if (!spec.plain && !spec.radical && roundedFrac(tree, spec.value)) return { status: "form", message: ROUNDED_FRAC };


const tiny = spec.value !== 0 && Math.abs(spec.value) < 1e-3, same = tiny ? Math.abs(v - spec.value) <= 1e-9 * Math.abs(spec.value) : Expr.sameValue(v, spec.value);
if (same) {

const raw = String(input).replace(/\s+/g, "").replace(/[·×]/g, "*").replace(/,/g, ".");
if (spec.sci) {
const m = raw.match(/^(-?\d+(?:\.\d+)?)\*10\^\(?(-?\d+)\)?$/), a = m ? Math.abs(+m[1]) : 0;


const calcul = !m && !/^-?\d+(\.\d+)?$/.test(raw) && !/^10\^\(?-?\d+\)?$/.test(raw);
if (calcul) return { status: "form", calc: true, message: "Donne le résultat, pas le calcul : un seul nombre a · 10^n avec 1 ≤ a < 10 (par exemple 4,5*10^-3)." };
if (!(m && a >= 1 && a < 10) && !(/^-?\d+(\.\d+)?$/.test(raw) && Math.abs(v) >= 1 && Math.abs(v) < 10)) return { status: "form", message: "La valeur est juste ; écris-la en notation scientifique : a · 10^n avec 1 ≤ a < 10 (par exemple 4,5*10^-3)." };
}


if ((spec.radical || spec.exact)  && /^-?\d+\.\d{4,}$/.test(raw) && raw !== String(+spec.value)  && raw.replace(/\D/g, "").replace(/^0+/, "").length < 15 && !/^-?\d+(\.\d{1,8})?$/.test(String(+(+spec.value).toPrecision(12)))) return { status: "form", message: "C'est une valeur approchée ; donne la valeur exacte (fraction, racine ou π)." };


if (spec.frac && /^-?\d*\.\d+$/.test(raw)) return { status: "form", message: "La valeur est juste ; écris-la sous forme de fraction irréductible (par exemple 3/4)." };
if (spec.radical) {

const rr = raw.replace(/sqrt/gi, "√").replace(/^\((.*)\)(\/\d+)$/, "$1$2");
const m = rr.match(/^-?(\d*)\*?√\(?(\d+)\)?(?:\/(\d+))?$/) || rr.match(/^-?(\d+)\/√\(?(\d+)\)?$/), sqf = (n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false; return true; };


const rad = "(\\d*)\\*?√\\(?(\\d+)\\)?", rat = "\\d+(?:\\/\\d+)?";
const ms = rr.match(new RegExp("^\\(?-?" + rat + "[+-]" + rad + "\\)?(?:\\/\\d+)?$")) || rr.match(new RegExp("^\\(?-?" + rad + "[+-]" + rat + "\\)?(?:\\/\\d+)?$"));
if (ms && sqf(+ms[2]) && +ms[2] > 1) return { status: "correct" };
if (!(/^-?\d+(\/\d+|\.\d+)?$/.test(raw) || (m && sqf(+m[2])))) return { status: "form", message: "La valeur est juste ; simplifie : écris a√b avec b le plus petit possible (par exemple 6√3)." };
}
return { status: "correct" };
}
if (!spec.sci && Math.abs(v - spec.value) <= 1e-3 * (tiny ? Math.abs(spec.value) : Math.max(1, Math.abs(spec.value)))) return { status: "close", message: "Très proche : donne la valeur exacte (fraction, racine, π…)." };
return { status: "wrong" };
}
if (spec.kind === "set") {
const items = tree.t === "list" ? tree.items : [tree];
if (items.some((i) => Expr.vars(i).size)) return { status: "invalid", message: "Sépare les solutions par « ; »." };
const got = items.map((i) => Expr.evaluate(i));
const want = spec.values;
const okAll = want.every((w) => got.some((g) => Expr.sameValue(g, w))) && got.every((g) => want.some((w) => Expr.sameValue(g, w)));
if (okAll) return { status: "correct" };

if (got.length === want.length && want.every((w) => items.some((it, k) => Expr.sameValue(got[k], w) || roundedFrac(it, w)))) return { status: "form", message: ROUNDED_FRAC };

if (want.some((w) => got.some((g) => Expr.sameValue(g, w)))) {
const manque = want.some((w) => !got.some((g) => Expr.sameValue(g, w))), trop = got.some((g) => !want.some((w) => Expr.sameValue(g, w)));
return { status: "close", message: manque && trop ? "Une partie est juste, mais il manque des solutions et certaines sont fausses." : manque ? "Ce que tu as trouvé est juste, mais il manque des solutions." : "Toutes les solutions sont là, mais certaines valeurs sont en trop : vérifie-les." };
}
return { status: "wrong" };
}
if (spec.kind === "pair") {
const items = tree.t === "list" ? tree.items : [tree];
const n = spec.values.length;
if (items.length !== n || items.some((i) => Expr.vars(i).size)) return { status: "invalid", message: n === 3 ? "Donne trois nombres séparés par « ; » (x, puis y, puis z)." : spec.ratio ? "Donne deux nombres séparés par « ; », dans l'ordre de l'énoncé." : "Donne deux nombres séparés par « ; » (x d'abord, puis y)." };

{ const g = items.map((i) => Expr.evaluate(i)); if (!g.every((x, k) => Expr.sameValue(x, spec.values[k])) && items.every((it, k) => Expr.sameValue(g[k], spec.values[k]) || roundedFrac(it, spec.values[k]))) return { status: "form", message: ROUNDED_FRAC }; }
if (n === 3) { const g = items.map((i) => Expr.evaluate(i)); if (g.every((v, k) => Expr.sameValue(v, spec.values[k]))) return { status: "correct" }; return g.filter((v, k) => Expr.sameValue(v, spec.values[k])).length >= 1 ? { status: "close", message: "Une partie est juste : vérifie chaque valeur dans les trois équations." } : { status: "wrong" }; }
const [u, v] = items.map((i) => Expr.evaluate(i));
if (Expr.sameValue(u, spec.values[0]) && Expr.sameValue(v, spec.values[1])) return { status: "correct" };
if (Expr.sameValue(u, spec.values[1]) && Expr.sameValue(v, spec.values[0])) return { status: "close", message: spec.ratio ? "Les deux nombres sont justes, mais dans le mauvais ordre : respecte l'ordre de l'énoncé." : "Les deux valeurs sont justes, mais dans le mauvais ordre : x d'abord." };

if (spec.ratio && v && spec.values[1] && Expr.sameValue(u / v, spec.values[0] / spec.values[1]) && Math.abs(u) > Math.abs(spec.values[0])) return { status: "close", message: "C'est le bon ratio, mais pas sous forme irréductible : divise encore les deux nombres par un même nombre." };
return { status: "wrong" };
}
if (spec.kind === "expr") {
const target = Expr.parse(spec.expr);
if (tree.t === "list" || tree.t === "eq") return { status: "invalid", message: "Donne une seule expression." };
if (!Expr.equivalent(tree, target, spec.pos)) return { status: "wrong" };
if (spec.form === "nodiv" && Expr.hasDiv(tree)) return { status: "form", message: "C'est égal, mais on peut encore simplifier : il ne doit plus rester de fraction." };
if (spec.form === "onefrac" && !Expr.isOneFrac(tree)) return { status: "form", message: "C'est égal, mais écris le résultat comme une seule fraction." };
if (spec.maxNodes && Expr.nodes(tree) > spec.maxNodes) return { status: "form", message: "C'est égal, mais la fraction n'est pas simplifiée." };
if (spec.form === "product" && !Expr.isProduct(tree)) return { status: "form", message: "C'est égal, mais ce n'est pas factorisé : écris un produit." };
if (spec.form === "expanded" && !Expr.isExpanded(tree)) return { status: "form", message: "C'est égal, mais il reste des parenthèses : développe complètement." };
if (spec.form === "reduced" && !(Expr.isExpanded(tree) && Expr.isReduced(tree))) return { status: "form", message: "C'est égal, mais ce n'est pas réduit : enlève les parenthèses et regroupe les termes semblables (chaque lettre une seule fois par terme)." };
if (spec.minFactors && Expr.sumFactors(tree) < spec.minFactors) return { status: "form", message: "C'est égal et factorisé, mais pas au maximum : un des facteurs se factorise encore." };


if (spec.form === "product" && Expr.loose(tree) > Expr.loose(target)) return { status: "form", message: "C'est juste, mais pas au maximum : une parenthèse contient encore un facteur commun. Mets en évidence le plus grand facteur commun." };
return { status: "correct" };
}
return { status: "invalid" };
}




const FIG = (() => {
const svg = (w, h, body, label) =>
'<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "figure") + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
const t = (x, y, s, cls = "f-txt", anchor = "middle", size = 14) =>
'<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '" font-size="' + size + '">' + String(s).replace(/\{,\}/g, ",") + "</text>";
const L = (x1, y1, x2, y2, cls = "f-line", extra = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '" ' + extra + "/>";
const P = (pts, cls = "f-line") => '<polygon points="' + pts.map((p) => p.join(",")).join(" ") + '" class="' + cls + '"/>';
const fmt = (v) => String(+(+v).toFixed(3)).replace(".", ",");


const num = (s) => { const m = /(?:^|=)\s*(\d+(?:[.,]\d+)?)\s*(?:mm|cm|dm|m|km)?\s*$/.exec(String(s == null ? "" : s).replace(/\{,\}/g, ",").trim()); return m ? +m[1].replace(",", ".") : null; };
const f1 = (v) => (+v).toFixed(1);

const noScale = (x, y) => t(x, y, "(pas à l'échelle)", "f-txt", "end", 10);




function numberLine(start, jumps, opt = {}) {
const vals = [start];
jumps.forEach((j) => vals.push(vals[vals.length - 1] + j));
const pts = (opt.pts || []).filter(isFinite), all = [...vals, ...pts, ...(opt.span || []).filter(isFinite)];
let lo = Math.min(...all, 0) - 1, hi = Math.max(...all, 0) + 1;
if (hi - lo > 30) { lo = Math.min(...all) - 1; hi = Math.max(...all) + 1; }
const W = 340, X = (v) => 16 + ((v - lo) / (hi - lo)) * (W - 32);
let b = L(8, 70, W - 8, 70, "f-line", 'marker-end="url(#arr)"');
const step = hi - lo > 20 ? 5 : hi - lo > 10 ? 2 : 1;
for (let v = Math.ceil(lo); v <= hi; v++) {
b += L(X(v), 64, X(v), 76, v === 0 ? "f-accent" : "f-line");
if (v % step === 0) b += t(X(v), 94, v, v === 0 ? "f-accent f-txt f-tick" : "f-txt f-tick", "middle", 12);
}
vals.slice(0, -1).forEach((v, i) => {
const a = X(v), c = X(vals[i + 1]), mid = (a + c) / 2, up = 62 - 14 * (i % 2);
b += '<path d="M' + a + ",62 Q" + mid + "," + (up - 28) + " " + c + ',62" class="f-jump" marker-end="url(#arr2)"/>';
b += t(mid, up - 22, (jumps[i] > 0 ? "+" : "") + jumps[i], "f-accent f-txt", "middle", 12);
});
b += '<circle cx="' + X(start) + '" cy="70" r="5" class="f-dot"/>';
pts.forEach((v) => { b += '<circle cx="' + X(v) + '" cy="70" r="5" class="f-dot"/>'; });
return svg(W, 104, defs() + b, "droite graduée");
}
const defs = () => '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="f-head"/></marker><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="f-headacc"/></marker></defs>';


function fractionBars(list) {
const W = 340, H = 30 + list.length * 40;
let b = "";
list.forEach(([n, d], i) => {
const y = 14 + i * 40, w = 250, cw = w / d;
for (let k = 0; k < d; k++) b += '<rect x="' + (16 + k * cw) + '" y="' + y + '" width="' + cw + '" height="26" class="' + (k < n ? "f-fill" : "f-soft") + '"/>';
b += t(16 + w + 36, y + 19, n + "/" + d, "f-txt", "middle", 15);
});
return svg(W, H, b, "barres de fractions");
}


const brace = (x1, x2, y, s) => { const m = (x1 + x2) / 2, h = 8 * s;
return '<path d="M' + x1 + "," + y + " q0," + -h + " 8," + -h + " L" + (m - 8) + "," + (y - h) + " q8,0 8," + -h + " q0," + h + " 8," + h + " L" + (x2 - 8) + "," + (y - h) + " q8,0 8," + h + '" class="f-line" fill="none" stroke-width="1.6"/>'; };

function fractionOf(a, b, n) {
const x0 = 30, w = 280, y = 46, hh = 36, cw = w / b, part = n / b;
let g = brace(x0, x0 + w, y - 6, 1) + t(x0 + w / 2, y - 26, String(n), "f-txt", "middle", 15);
for (let k = 0; k < b; k++) {
g += '<rect x="' + (x0 + k * cw) + '" y="' + y + '" width="' + cw + '" height="' + hh + '" class="' + (k < a ? "f-fill" : "f-soft") + '" stroke="var(--ink)" stroke-width="1.5"/>';
g += t(x0 + k * cw + cw / 2, y + 23, fmt(part), k < a ? "f-on" : "f-txt", "middle", 14);
}
g += brace(x0, x0 + a * cw, y + hh + 6, -1) + t(x0 + (a * cw) / 2, y + hh + 38, a + "/" + b + " de " + n + " = " + fmt(part * a), "f-accent f-txt", "middle", 14);
g += t(x0 + w, y + hh + 38, "1 part = " + n + " ÷ " + b + " = " + fmt(part), "f-txt", "end", 11);
return svg(340, y + hh + 50, g, a + "/" + b + " de " + n);
}

function prioSteps(rows, result) {
let g = "";
rows.forEach(([pre, hi, post, step], i) => {
const y = 26 + i * 36;
g += '<text x="24" y="' + y + '" class="f-txt" font-size="18">' + (i ? "= " : "") + pre + '<tspan class="f-accent f-txt">' + hi + "</tspan>" + post + "</text>";
g += t(326, y, (i + 1) + ". " + step, "f-txt", "end", 12);
g += L(196, y - 5, 230, y - 5, "f-line", 'stroke-dasharray="3 3"');
});
const y = 26 + rows.length * 36;
g += '<text x="24" y="' + y + '" class="f-accent f-txt" font-size="18">= ' + result + "</text>";
return svg(340, y + 14, g, "priorités des opérations, étape par étape");
}


function percentBar(p, total, unit = "") {
const W = 340, w = 300 * p / 100;
let b = '<rect x="16" y="24" width="300" height="28" rx="6" class="f-soft"/>' + '<rect x="16" y="24" width="' + w + '" height="28" rx="6" class="f-fill"/>';

const lab = fmt(p) + " %", inside = w >= lab.length * 8 + 8;
b += (inside ? t(16 + w / 2, 43, lab, "f-on", "middle", 13) : t(16 + w + 6, 43, lab, "f-txt", "start", 13)) + t(316, 16, fmt(total) + unit, "f-txt", "end", 12) + t(16, 16, "0", "f-txt", "start", 12);
return svg(W, 62, b, "pourcentage");
}


function rightTriangle(lab) {
const A = [80, 130], B = [290, 130], C = [80, 30];
let b = P([A, B, C], "f-shape") + '<rect x="80" y="118" width="12" height="12" class="f-line" fill="none"/>';
b += t(185, 150, lab[0]) + t(72, 84, lab[1], "f-txt", "end") + t(196, 72, lab[2], "f-accent f-txt", "start");
return svg(320, 160, b, "triangle rectangle");
}


function thales(lab) {
const A = [150, 20], B = [40, 150], C = [290, 150], k = 0.45;
const D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
let b = P([A, B, C], "f-shape") + L(D[0], D[1], E[0], E[1], "f-accent", 'stroke-width="2.5"');
b += t(A[0], A[1] - 6, "A") + t(B[0] - 10, B[1] + 4, "B") + t(C[0] + 10, C[1] + 4, "C") + t(D[0] - 10, D[1], "D") + t(E[0] + 10, E[1], "E");
(lab || []).forEach(([x, y, s]) => (b += t(x, y, s, "f-accent f-txt", "middle", 12)));
return svg(330, 170, b, "configuration de Thalès");
}

function rectFig(w, h, lw, lh) {
const s = Math.min(200 / w, 110 / h), W = w * s, H = h * s;
return svg(300, H + 40, '<rect x="' + (150 - W / 2) + '" y="12" width="' + W + '" height="' + H + '" class="f-shape"/>' + t(150, H + 32, lw) + t(150 - W / 2 - 8, 12 + H / 2, lh, "f-txt", "end"), "rectangle");
}
function triangleFig(lb, lh) {
let b = P([[40, 130], [260, 130], [180, 30]], "f-shape") + L(180, 30, 180, 130, "f-accent", 'stroke-dasharray="5 4"');

return svg(300, 152, b + t(150, 148, lb) + t(172, 92, lh, "f-accent f-txt", "end"), "triangle");
}
function trapezoid(lB, lb, lh) {
let b = P([[30, 130], [270, 130], [210, 40], [90, 40]], "f-shape") + L(90, 40, 90, 130, "f-accent", 'stroke-dasharray="5 4"');
return svg(300, 152, b + t(150, 148, lB) + t(150, 32, lb) + t(98, 94, lh, "f-accent f-txt", "start"), "trapèze");
}

function disk(lr) {
if (/^\s*d\b/.test(String(lr || ""))) return svg(300, 150, '<circle cx="150" cy="75" r="62" class="f-shape"/>' + L(88, 75, 212, 75, "f-accent", 'stroke-width="2"') + '<circle cx="150" cy="75" r="3" class="f-dot"/>' + t(150, 68, lr, "f-accent f-txt"), "disque et son diamètre");
return svg(300, 150, '<circle cx="150" cy="75" r="62" class="f-shape"/>' + L(150, 75, 212, 75, "f-accent", 'stroke-width="2"') + '<circle cx="150" cy="75" r="3" class="f-dot"/>' + (String(lr).length * 7.5 > 56 ? t(219, 80, lr, "f-accent f-txt", "start") : t(181, 68, lr, "f-accent f-txt")), "disque");
}



function pipeSection(lR, lr, R0, r) {


const RR = 74, ri = Math.max(36, Math.min(RR - 20, (RR * r) / R0)), cx = 130, cy = 84, a = (35 * Math.PI) / 180;
const ex = cx + RR * Math.cos(a), ey = cy + RR * Math.sin(a);
return svg(300, 172, `<circle cx="${cx}" cy="${cy}" r="${RR}" class="f-shape"/><circle cx="${cx}" cy="${cy}" r="${ri.toFixed(1)}" class="f-line" style="fill:var(--card,#fff)"/>`
+ L(cx, cy, ex.toFixed(1), ey.toFixed(1), "f-accent", 'stroke-width="2"') + L(cx, cy, (cx - ri).toFixed(1), cy, "f-accent", 'stroke-width="2"') + `<circle cx="${cx}" cy="${cy}" r="3" class="f-dot"/>`
+ t((ex + 6).toFixed(1), (ey + 12).toFixed(1), lR, "f-accent f-txt", "start", 13) + t((cx - ri / 2).toFixed(1), cy - 8, lr, "f-accent f-txt", "middle", 12), "coupe d'un tuyau (couronne)");
}


function square(ls, ld) {
return svg(300, 160, '<rect x="80" y="14" width="130" height="130" class="f-shape"/>' + L(80, 144, 210, 14, "f-accent", 'stroke-dasharray="6 4"') + t(145, 158, ls, /\?/.test(ls) ? "f-accent f-txt" : "f-txt") + (ld ? t(139, 73, ld, "f-accent f-txt", "end", 14) : t(158, 74, "?", "f-accent f-txt", "start", 16)), "carré");
}





function box(la, lb, lc, o) {
const va = num(la), vb = num(lb), vc = num(lc);
let w = 150, h = 80, dx = 50, dy = -36, forced = false;
if (va && vb && vc) {
const k = 0.5 * Math.SQRT1_2, u = Math.min(190 / (va + vb * k), 110 / (vc + vb * k)), mn = 22, cl = (v) => { if (v < mn) { forced = forced || v < mn * 0.7; return mn; } return v; };
w = cl(va * u); h = cl(vc * u); const d = cl(vb * u * 0.5 * 1.414) / 1.414; dx = d; dy = -d;
}
const x = 60, y = 14 - dy;
let b = '<rect x="' + x + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" class="f-shape"/>';
b += P([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]].map((p) => p.map(f1)), "f-shape2") + P([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]].map((p) => p.map(f1)), "f-shape2");
b += t(f1(x + w / 2), f1(y + h + 18), la) + t(f1(x + w + dx / 2 + 10), f1(y + h + dy / 2 + 6), lb, "f-txt", "start") + t(x - 8, f1(y + h / 2 + 4), lc, "f-txt", "end");
if (o && (o.A || o.G)) {
b += L(x, f1(y + h), f1(x + w + dx), f1(y + dy), "f-accent", 'stroke-dasharray="5 4"');
if (o.A) b += t(x - 4, f1(y + h + 15), o.A, "f-txt", "end", 13);
if (o.G) b += t(f1(x + w + dx + 5), f1(y + dy - 2), o.G, "f-txt", "start", 13);
}
return svg(300, Math.round(y + h + 28), b + (forced ? noScale(296, Math.round(y + h + 24)) : ""), "pavé");
}


function cube(la, withPyr) {
const x = 70, y = 50, s = 110, dx = 39, dy = -39, D = 'stroke-dasharray="5 4"';
const F = [[x, y + s], [x + s, y + s], [x + s, y], [x, y]], B = F.map((p) => [p[0] + dx, p[1] + dy]);
let g = P([F[0], F[1], F[2], F[3]], "f-shape") + P([F[3], F[2], B[2], B[3]], "f-shape2") + P([F[1], B[1], B[2], F[2]], "f-shape2");
g += L(B[0][0], B[0][1], F[0][0], F[0][1], "f-line", D) + L(B[0][0], B[0][1], B[1][0], B[1][1], "f-line", D) + L(B[0][0], B[0][1], B[3][0], B[3][1], "f-line", D);
if (withPyr === true) {
const S = [(F[3][0] + B[2][0]) / 2, (F[3][1] + B[2][1]) / 2], H = [(F[0][0] + B[1][0]) / 2, (F[0][1] + B[1][1]) / 2];
g += '<polygon points="' + [F[0], F[1], S].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.18"/>' + '<polygon points="' + [F[1], B[1], S].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.28"/>';
const E = 'style="stroke:var(--margin);stroke-width:2.2"', Eh = 'style="stroke:var(--margin);stroke-width:1.6" stroke-dasharray="5 4"';
g += L(F[0][0], F[0][1], S[0], S[1], "f-line", E) + L(F[1][0], F[1][1], S[0], S[1], "f-line", E) + L(B[1][0], B[1][1], S[0], S[1], "f-line", E) + L(B[0][0], B[0][1], S[0], S[1], "f-line", Eh);
g += L(S[0], S[1], H[0], H[1], "f-line", 'style="stroke:var(--ink-soft);stroke-width:1.2" stroke-dasharray="2 3"');
g += '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="3" fill="var(--margin)"/>';
}


if (withPyr === "diag") {
const A = 'style="stroke:var(--margin);stroke-width:2.2"';
g += L(F[3][0], F[3][1], F[1][0], F[1][1], "f-line", A) + L(F[0][0], F[0][1], B[2][0], B[2][1], "f-line", 'style="stroke:var(--ok);stroke-width:2.4" stroke-dasharray="7 4"');
g += t(x + s * 0.3 + 14, y + s * 0.3 - 2, "d", "f-accent f-txt", "start")  + t(F[0][0] + (B[2][0] - F[0][0]) * 0.75 + 8, F[0][1] + (B[2][1] - F[0][1]) * 0.75 + 4, "D", "f-txt", "start").replace("<text ", '<text style="fill:var(--ok);font-weight:700" ');
return svg(300, 190, g + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start"), "cube : diagonale d'une face d et diagonale du cube D");
}
return svg(300, 190, g + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start") + t(x - 8, y + s / 2, la, "f-txt", "end"), withPyr ? "pyramide inscrite dans un cube" : "cube");
}


function pyramid(lc, lh, o = {}) {
let b = P([[60, 140], [200, 140], [250, 110], [110, 110]], "f-shape2") + P([[60, 140], [200, 140], [150, 20]], "f-shape") + P([[200, 140], [250, 110], [150, 20]], "f-shape2");
if (lh) b += L(155, 125, 150, 20, "f-accent", 'stroke-dasharray="5 4"');
if (o.apo) b += L(150, 20, 130, 140, "f-line", 'style="stroke:var(--blue);stroke-width:2"') + '<path d="M118.0,140.0 L120.0,128.2 L132.0,128.2" class="f-line" fill="none"/>' + t(111, 115, o.apo, "f-blue f-txt", "middle", 13);
if (o.edge) b += t(187, 104, o.edge, "f-txt", "start", 13);


if (o.letters) {
b += L(150, 20, 155, 125, "f-line", 'stroke-dasharray="5 4"') + L(155, 125, 130, 140, "f-line", 'stroke-dasharray="3 3"') + '<circle cx="155" cy="125" r="2.2" class="f-dot"/>';
b += t(150, 13, "S", "f-txt", "middle", 13) + t(54, 146, "A", "f-txt", "end", 13) + t(206, 148, "B", "f-txt", "start", 13) + t(256, 112, "C", "f-txt", "start", 13) + t(164, 125, "O", "f-txt", "start", 13) + t(130, 155, "M", "f-txt", "middle", 13);
return svg(300, 162, b + t(98, 157, lc), "pyramide SABCD, apothème SM et hauteur SO");
}

return svg(300, 162, b + t(130, 158, lc) + (lh ? (o.apo ? t(157, 134, lh, "f-accent f-txt", "start", 12) : t(147, 112, lh, "f-accent f-txt", "end")) : ""), o.apo ? "pyramide et apothème" : "pyramide");
}








function cone(lr, lh) {
const sr = String(lr == null ? "" : lr), sh = String(lh == null ? "" : lh);
const isD = /^\s*d\b/.test(sr), v = num(sr), r0 = v == null ? null : isD ? v / 2 : v;
const isG = /^\s*g\b/.test(sh), gv = isG ? num(sh) : null, hv = isG ? (gv && r0 && gv > r0 ? Math.sqrt(gv * gv - r0 * r0) : null) : num(sh);
let k = r0 && hv ? hv / r0 : 1.4; const forced = k < 1 - 1e-9 || k > 2.5 + 1e-9; k = Math.max(1, Math.min(2.5, k));
const R = Math.min(84, 118 / k), H = R * k, top = 20, by = top + H, ry = Math.max(10, R * 0.3);
const half = (y) => (R * (y - top)) / H, w14 = (x) => x.length * 7.6;

let rP = null, hP = null, cote = false, gP = null;
if (sr) { const w = w14(sr), mid = isD ? -R / 2 : R / 2;
const depth = (x) => (Math.abs(x) >= R ? 0 : ry * Math.sqrt(1 - (x / R) ** 2)), xo = Math.abs(mid) + w / 2;
rP = isD ? (depth(w / 2 + 2) >= 19 ? [0, by + 15, "middle"] : [R + 7, by + 5, "start"])
: depth(xo + 2) >= 19 && Math.abs(mid) - w / 2 >= 4 ? [mid, by + 15, "middle"] : [R + 7, by + 5, "start"]; }
const hl = isG ? "" : sh;
if (hl) { const w = w14(hl);
const Y = [top + 0.5 * H + 5, top + 0.58 * H + 5, top + 0.72 * H + 5, by - 26], fit = (y) => 6 + w + 3 <= half(y - 11);

for (const y of Y) if (y <= by - ry - 5 && fit(y)) { hP = [6, y, "start"]; break; }
const xe = 6 + w; if (!hP && !isD && xe < R && ry * Math.sqrt(1 - (xe / R) ** 2) >= 20) hP = [-6, by - 6, "end"];

if (!hP) cote = true; }
if (isG) { const L0 = Math.hypot(R, H), n = [H / L0, -R / L0]; gP = [R / 2 + 9 * n[0], top + H / 2 + 9 * n[1] + 4, "start"]; }

let lo = -R, hi = R;
if (cote) lo = Math.min(lo, -R - 14 - 7 - w14(hl));
if (rP && rP[2] === "start") hi = Math.max(hi, R + 7 + w14(sr));
if (gP) hi = Math.max(hi, gP[0] + w14(sh));
const cx = Math.max(150, 6 - lo), W = Math.max(300, Math.ceil(cx + hi + 6)), X = (x) => f1(cx + x);



const ty = by - (ry * ry) / H, tx = R * Math.sqrt(Math.max(0, 1 - (ry * ry) / (H * H)));
const A0 = X(-tx) + ',' + f1(ty), A1 = X(tx) + ',' + f1(ty), arc = (big) => ' ' + f1(R) + ' ' + f1(ry) + ' 0 ' + big + ' 1 ';
let b = '<path d="M' + A0 + ' L' + X(0) + ',' + top + ' L' + A1 + ' A' + arc(1) + A0 + ' Z" class="f-shape"/>' + '<path d="M' + A0 + ' A' + arc(0) + A1 + '" class="f-line" fill="none" stroke-dasharray="5 4"/>';
b += L(X(0), f1(by), X(0), top, "f-accent", 'stroke-dasharray="5 4"') + L(X(isD ? -R : 0), f1(by), X(R), f1(by), "f-accent", 'stroke-width="2"') + '<circle cx="' + X(0) + '" cy="' + f1(by) + '" r="2.5" fill="var(--ink)"/>';
if (isG) b += L(X(R), f1(by), X(0), top, "f-accent", 'stroke-width="2.4"');
if (rP) b += t(X(rP[0]), f1(rP[1]), sr, "f-accent f-txt", rP[2]);
if (hP) b += t(X(hP[0]), f1(hP[1]), hl, "f-accent f-txt", hP[2]);
if (cote) { const c = cx - R - 14, A = 'style="stroke:var(--margin)"';
b += L(f1(c), top, f1(c), f1(by), "f-line", A) + L(f1(c - 5), top, f1(c + 5), top, "f-line", A) + L(f1(c - 5), f1(by), f1(c + 5), f1(by), "f-line", A) + t(f1(c - 7), f1(top + H / 2 + 5), hl, "f-accent f-txt", "end"); }
if (gP) b += t(X(gP[0]), f1(gP[1]), sh, "f-accent f-txt", "start");
const Hs = Math.round(by + ry + (rP && rP[1] > by + ry ? 8 : 0) + (forced ? 24 : 12));
return svg(W, Hs, b + (forced ? noScale(W - 4, Hs - 6) : ""), "cône");
}



function scaling(k, kind) {
const ask = kind === "?", s = 30, S = 30 * Math.min(ask ? (k > 1 ? 2.2 : 0.6) : k, 4);
const lab = ask ? "× ?" : /^1\s*:/.test(kind || "") ? "échelle " + kind : "× " + String(k).replace(".", ",");
let b = '<rect x="16" y="' + (130 - s) + '" width="' + s + '" height="' + s + '" class="f-shape"/>' + '<rect x="' + (80) + '" y="' + (130 - S) + '" width="' + S + '" height="' + S + '" class="f-fill2"/>';
return svg(340, 140, b + t(31, 124 - s, "1") + t(80 + S + 10, 130 - S / 2, lab, "f-accent f-txt", "start"), "agrandissement");
}



function lineGraph(a, b, pts = [], o = {}) {
const xs = pts.map((p) => p[0]).concat(0), ys = pts.map((p) => p[1]).concat(0);
let x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 2, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 2;
if (x1 - x0 < 8) { const e = (8 - (x1 - x0)) / 2; x0 = Math.floor(x0 - e); x1 = Math.ceil(x1 + e); }
if (y1 - y0 < 6) { const e = (6 - (y1 - y0)) / 2; y0 = Math.floor(y0 - e); y1 = Math.ceil(y1 + e); }
const ratio = (y1 - y0) / (x1 - x0), big = Math.max(x1 - x0, y1 - y0) > 16;
return FIG.plot(a === null ? [] : [{ f: (x) => a * x + b }], pts, { xr: [x0, x1], yr: [y0, y1], numbers: true, step: big ? 2 : 1, squash: ratio > 1.4 ? 1.4 / ratio : 1, polys: o.poly ? [pts.map((p) => [p[0], p[1]])] : [], label: o.label || "repère" });
}

function areaSquare(label) {
return svg(300, 150, '<rect x="95" y="15" width="110" height="110" class="f-fill2"/>' + t(150, 76, label, "f-txt", "middle", 15) + t(150, 145, "côté = ?", "f-accent f-txt", "middle", 13), "carré d'aire donnée");
}



function tiles(a, b, la, lb) {


const k = Math.min(220 / a, 120 / b), W0 = a * k, H0 = b * k, fix = H0 < W0 / 4.2 || W0 < H0 / 4.2, H = Math.max(H0, W0 / 4.2), W = Math.max(W0, H0 / 4.2), s = Math.max(26, Math.min(W, H) / 3.2);
let g = '<rect x="64" y="20" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" class="f-fill2" stroke="var(--ink)" stroke-width="1.5"/>';
g += '<rect x="64" y="20" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" fill="none" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4 3"/>';
g += t(64 + s / 2, 25 + s / 2, "?", "f-accent f-txt");
if (fix) g += W >= H ? t(64 + W, H + 56, "(pas à l'échelle)", "f-txt", "end", 10) : t(72 + W, 20 + H, "(pas à l'échelle)", "f-txt", "start", 10);
return svg(300, H + (fix && W >= H ? 62 : 50), g + t(64 + W / 2, H + 40, la) + t(58, 24 + H / 2, lb, "f-txt", "end"), "rectangle à paver avec des carrés");
}


function parabola(f, pts = [], line = null, ticks = true) {
const W = 300, H = 190, X = (x) => 150 + x * 20, Y = (y) => 120 - y * 8;
let g = L(10, Y(0), 290, Y(0)) + L(X(0), 6, X(0), 184);
if (ticks) for (let x = -6; x <= 6; x++) g += L(X(x), Y(0) - 3, X(x), Y(0) + 3);
let d = "";
for (let x = -7; x <= 7.01; x += 0.1) { const y = f(x); if (Y(y) > -40 && Y(y) < H + 40) d += (d ? " L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); else if (d && !d.endsWith("B")) d += " B"; }
d = d.replace(/ B M/g, " M").replace(/ B/g, "");
g += '<clipPath id="cp"><rect x="6" y="6" width="288" height="178"/></clipPath><path d="' + d + '" class="f-accent" fill="none" stroke-width="2.5" clip-path="url(#cp)"/>';
if (line) g += '<line x1="' + X(-7) + '" y1="' + Y(line(-7)) + '" x2="' + X(7) + '" y2="' + Y(line(7)) + '" class="f-line" stroke-width="2" clip-path="url(#cp)"/>';
pts.forEach(([x, y, s]) => (g += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4.5" class="f-dot"/>' + t(X(x) + 8, Y(y) - 8, s, "f-txt", "start", 12)));
return svg(W, H, g, "parabole");
}




function trigTriangle(lab, angle, deg) {
const num = (s) => { const m = /^\s*(\d+(?:[.,]\d+)?)\s*(?:mm|cm|dm|m|km)?\s*$/.exec(String(s || "")); return m ? +m[1].replace(",", ".") : null; };
let th = deg;
if (th == null) { const m = /^\s*(\d+(?:[.,]\d+)?)\s*°\s*$/.exec(String(angle || "")); if (m) th = +m[1].replace(",", "."); }
if (th == null) {
const [a, o, h] = (lab || []).map(num), R = 180 / Math.PI;
if (a && o) th = Math.atan(o / a) * R; else if (a && h && a < h) th = Math.acos(a / h) * R; else if (o && h && o < h) th = Math.asin(o / h) * R;
}
th = th == null || !isFinite(th) ? 22.25 : Math.max(12, Math.min(78, th));
const r = (th * Math.PI) / 180, tn = Math.tan(r), W = Math.min(220, 130 / tn), H = W * tn;
const x0 = Math.round(160 - W / 2 - 10), A = [x0, H + 22], B = [x0 + W, H + 22], C = [x0 + W, 22], f1 = (v) => v.toFixed(1);
const ra = Math.min(40, W * 0.45), ex = A[0] + ra * Math.cos(r), ey = A[1] - ra * Math.sin(r), lr = ra + 8, lx = A[0] + lr * Math.cos(r / 2), ly = A[1] - lr * Math.sin(r / 2);
let b = P([A, B, C].map((p) => p.map(f1)), "f-shape") + '<rect x="' + f1(B[0] - 12) + '" y="' + f1(B[1] - 12) + '" width="12" height="12" class="f-line" fill="none"/>';
b += '<path d="M' + f1(A[0] + ra) + "," + f1(A[1]) + " A" + ra + "," + ra + " 0 0,0 " + f1(ex) + "," + f1(ey) + '" class="f-accent" fill="none" stroke-width="2"/>' + (th > 55 || th < 26 ? t(f1(A[0] - 8), f1(A[1] - 2), angle, "f-accent f-txt", "end", 13) : t(f1(lx + 2), f1(ly + 5), angle, "f-accent f-txt", "start", 13));
b += t(f1(A[0] + W / 2), f1(A[1] + 20), lab[0]) + t(f1(B[0] + 12), f1(22 + H / 2 + 4), lab[1], "f-txt", "start") + t(f1(A[0] + W / 2 - 10), f1(22 + H / 2 - 6), lab[2], "f-txt", "end");
return svg(320, Math.round(H + 52), b, "triangle rectangle et angle");
}

function circleAngles(lCenter, lInscribed) {

const cx = 150, cy = 92, r = 74, pt = (deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];


const deg = (s) => { const m = /^\s*(\d+(?:[.,]\d+)?)\s*°\s*$/.exec(String(s || "")); return m ? +m[1].replace(",", ".") : null; };
let th = deg(lCenter) != null ? deg(lCenter) : deg(lInscribed) != null ? 2 * deg(lInscribed) : 120;
th = Math.max(30, Math.min(170, th));
const A = pt(270 - th / 2), B = pt(270 + th / 2), C = pt(95), O = [cx, cy];
const wedge = (V, P1, P2, rr, style) => {
const a1 = Math.atan2(P1[1] - V[1], P1[0] - V[0]), a2 = Math.atan2(P2[1] - V[1], P2[0] - V[0]);
let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
const p1 = [V[0] + rr * Math.cos(a1), V[1] + rr * Math.sin(a1)], p2 = [V[0] + rr * Math.cos(a2), V[1] + rr * Math.sin(a2)], m = a1 + d / 2;
return { g: '<path d="M' + V[0].toFixed(1) + "," + V[1].toFixed(1) + " L" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " A" + rr + "," + rr + " 0 0," + (d > 0 ? 1 : 0) + " " + p2[0].toFixed(1) + "," + p2[1].toFixed(1) + ' Z" ' + style + "/>", m };
};
const wO = wedge(O, A, B, 20, 'fill="var(--blue)" fill-opacity="0.25" stroke="var(--blue)" stroke-width="2"');
const wC = wedge(C, A, B, 26, 'fill="var(--margin)" fill-opacity="0.25" stroke="var(--margin)" stroke-width="2"');
let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + wO.g + wC.g;
g += L(O[0], O[1], A[0], A[1], "f-line", 'style="stroke:var(--blue);stroke-width:2"') + L(O[0], O[1], B[0], B[1], "f-line", 'style="stroke:var(--blue);stroke-width:2"');
g += L(A[0], A[1], C[0], C[1], "f-line", 'style="stroke-width:2"') + L(B[0], B[1], C[0], C[1], "f-line", 'style="stroke-width:2"');
g += '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';


const SG = [[...O, ...A], [...O, ...B], [...A, ...C], [...B, ...C]];
const spot = (V, m0, ds, w, ext = []) => { for (const d of ds) for (const da of [0, 0.3, -0.3, 0.6, -0.6, 1, -1, 1.6, -1.6, 2.2, -2.2, Math.PI]) { const x = V[0] + d * Math.cos(m0 + da), y = V[1] + d * Math.sin(m0 + da) + 4; if (!segHits([x - w / 2, y - 11, x + w / 2, y], SG.concat(ext)) && !ringHit([x - w / 2, y - 11, x + w / 2, y], cx, cy, r)) return [x, y]; } return [V[0] + ds[0] * Math.cos(m0), V[1] + ds[0] * Math.sin(m0) + 4]; };
const pO = spot(O, -Math.PI / 2 - 0.7, [15, 19], 12), lw = (s) => String(s || "").length * 7.5 + 2;
const pC = spot(O, wO.m, [36, 44, 52], lw(lCenter)), pI = spot(C, wC.m, [42, 50, 58, 34], lw(lInscribed));
g += t(A[0] - 10, A[1] + 12, "A") + t(B[0] + 10, B[1] + 12, "B") + t(C[0], C[1] - 8, "C") + t(pO[0].toFixed(1), pO[1].toFixed(1), "O");
g += '<text x="' + pC[0].toFixed(1) + '" y="' + pC[1].toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">' + lCenter + "</text>";
g += '<text x="' + pI[0].toFixed(1) + '" y="' + pI[1].toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--margin)">' + lInscribed + "</text>";
return svg(300, 180, g, "angle au centre AOB (bleu) et angle inscrit ACB (rouge)");
}






const segHits = (box, segs) => segs.some(([x1, y1, x2, y2]) => { const n = Math.max(2, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2)); for (let i = 0; i <= n; i++) { const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n; if (x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) return true; } return false; });
const ringHit = (box, cx, cy, r) => { const near = Math.hypot(Math.max(box[0] - cx, 0, cx - box[2]), Math.max(box[1] - cy, 0, cy - box[3])), far = Math.max(...[[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]].map(([x, y]) => Math.hypot(x - cx, y - cy))); return near <= r + 2 && far >= r - 2; };
function unitAxes(cx, cy, r) {
return L(cx - r - 18, cy, cx + r + 22, cy, "f-line", 'marker-end="url(#arr)"') + L(cx, cy + r + 14, cx, cy - r - 18, "f-line", 'marker-end="url(#arr)"') + t(cx + r + 8, cy + 14, "1", "f-txt", "start", 11);
}
function unitCircle(deg, label) {
const cx = 150, cy = 98, r = 75, a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = cx + r * c, py = cy - r * s;
const lab = label == null ? deg + "°" : String(label);
let g = defs() + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + unitAxes(cx, cy, r);
const segs = [[cx - r - 18, cy, cx + r + 22, cy], [cx, cy + r + 14, cx, cy - r - 18], [cx, cy, px, py]];
if (Math.abs(c) > 0.02 && Math.abs(s) > 0.02) { g += L(f1(px), f1(py), f1(px), cy, "f-line", 'stroke-dasharray="4 4"') + L(f1(px), f1(py), cx, f1(py), "f-line", 'stroke-dasharray="4 4"'); segs.push([px, py, px, cy], [px, py, cx, py]); }
g += L(cx, cy, f1(px), f1(py), "f-accent", 'stroke-width="2.5"');
const m = deg % 360, AR = 22;
if (m !== 0) { const ax = cx + AR * c, ay = cy - AR * s; g += '<path d="M' + (cx + AR) + "," + cy + " A" + AR + "," + AR + " 0 " + (m > 180 ? 1 : 0) + ",0 " + f1(ax) + "," + f1(ay) + '" class="f-accent" fill="none" stroke-width="2"/>'; }
g += '<circle cx="' + f1(px) + '" cy="' + f1(py) + '" r="5" class="f-dot"/>';
if (lab) {
const w = lab.length * 7 + 2, h = 11, bis = (m === 0 ? 0 : m / 2) * (Math.PI / 180), box = (x, y) => [x - w / 2, y - h, x + w / 2, y + 1];
const ok = (x, y) => { const b = box(x, y); return b[0] > 2 && b[2] < 298 && b[1] > 2 && b[3] < 194 && !segHits(b, segs) && !ringHit(b, cx, cy, AR) && !ringHit(b, cx, cy, r) && Math.hypot(Math.max(b[0] - px, 0, px - b[2]), Math.max(b[1] - py, 0, py - b[3])) > 7; };
let pos = null;
for (const d of [34, 40, 46, 52, 58, 64, 96, 104]) for (const da of [0, 8, -8, 16, -16]) { const u = bis + (da * Math.PI) / 180, x = cx + d * Math.cos(u), y = cy - d * Math.sin(u) + h / 2; if (!pos && ok(x, y)) pos = [x, y]; }
if (!pos) pos = [cx + 46 * Math.cos(bis), cy - 46 * Math.sin(bis) + h / 2];
g += t(f1(pos[0]), f1(pos[1]), lab, "f-accent f-txt", "middle", 12);
}
return svg(300, 196, g, "cercle trigonométrique");
}


function triPts(al, be, x0 = 30, y0 = 30, W = 260, H = 110) {
const ra = (al * Math.PI) / 180, rb = (be * Math.PI) / 180, b = Math.sin(rb) / Math.sin(ra + rb);
const C = [b * Math.cos(ra), b * Math.sin(ra)], xs = [0, 1, C[0]], lo = Math.min(...xs), wd = Math.max(...xs) - lo;
const u = Math.min(W / wd, H / C[1]), ox = x0 + (W - wd * u) / 2 - lo * u, oy = y0 + C[1] * u;
return [[ox, oy], [ox + u, oy], [ox + C[0] * u, oy - C[1] * u]];
}


function solveTri(s, g) {
s = s.slice(); g = g.slice();
const R = 180 / Math.PI, D = Math.PI / 180;
for (let it = 0; it < 4; it++) {
const ka = g.filter((x) => x != null).length;
if (ka === 2) { const i = g.indexOf(null); g[i] = 180 - g.reduce((a, x) => a + (x || 0), 0); }
if (g.every((x) => x != null)) break;
if (s.every((x) => x)) { for (let i = 0; i < 3; i++) { const [p, q] = [s[(i + 1) % 3], s[(i + 2) % 3]], c = (p * p + q * q - s[i] * s[i]) / (2 * p * q); if (Math.abs(c) > 1) return null; g[i] = Math.acos(c) * R; } break; }
for (let i = 0; i < 3; i++) if (g[i] != null) {
const j = (i + 1) % 3, k = (i + 2) % 3;
if (!s[i] && s[j] && s[k]) s[i] = Math.sqrt(s[j] ** 2 + s[k] ** 2 - 2 * s[j] * s[k] * Math.cos(g[i] * D));
else if (s[i]) [j, k].forEach((m) => { if (g[m] == null && s[m] && g.filter((x) => x != null).length < 2) { const v = (s[m] * Math.sin(g[i] * D)) / s[i]; if (v <= 1) g[m] = Math.asin(v) * R; } });
}
}
if (g[0] == null || g[1] == null) {
const i = g.findIndex((x) => x != null); if (i < 0) return null;
const rest = (180 - g[i]) / 2; g = g.map((x, m) => (m === i ? x : m === (i + 1) % 3 ? rest * 1.15 : rest * 0.85));
}
return g[0] > 0 && g[1] > 0 && g[0] + g[1] < 180 ? [g[0], g[1]] : null;
}

function rightMark(V, P1, Q1, s = 11) {
const u = (P) => { const d = Math.hypot(P[0] - V[0], P[1] - V[1]); return [(P[0] - V[0]) / d, (P[1] - V[1]) / d]; }, a = u(P1), b = u(Q1);
return '<polyline points="' + [[V[0] + a[0] * s, V[1] + a[1] * s], [V[0] + (a[0] + b[0]) * s, V[1] + (a[1] + b[1]) * s], [V[0] + b[0] * s, V[1] + b[1] * s]].map((p) => p.map(f1).join(",")).join(" ") + '" class="f-line" fill="none"/>';
}

function arcMark(V, P1, Q1, r = 16) {
const a1 = Math.atan2(P1[1] - V[1], P1[0] - V[0]), a2 = Math.atan2(Q1[1] - V[1], Q1[0] - V[0]);
let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
return '<path d="M' + f1(V[0] + r * Math.cos(a1)) + "," + f1(V[1] + r * Math.sin(a1)) + " A" + r + "," + r + " 0 0," + (d > 0 ? 1 : 0) + " " + f1(V[0] + r * Math.cos(a2)) + "," + f1(V[1] + r * Math.sin(a2)) + '" class="f-accent" fill="none" stroke-width="2"/>';
}

function sideLab(P1, Q1, G, s, cls = "f-txt", size = 14, W = 300) {
if (!s) return "";
const M = [(P1[0] + Q1[0]) / 2, (P1[1] + Q1[1]) / 2]; let nx = Q1[1] - P1[1], ny = -(Q1[0] - P1[0]); const d = Math.hypot(nx, ny); nx /= d; ny /= d;
if (nx * (M[0] - G[0]) + ny * (M[1] - G[1]) < 0) { nx = -nx; ny = -ny; }

let x = M[0] + nx * 12, an = nx > 0.35 ? "start" : nx < -0.35 ? "end" : "middle"; const w = String(s).length * size * 0.56;
if (an === "start" && x + w > W - 4) { an = "end"; x = W - 4; } else if (an === "end" && x - w < 4) { an = "start"; x = 4; } else if (an === "middle") x = Math.min(Math.max(x, 4 + w / 2), W - 4 - w / 2);
return t(f1(x), f1(M[1] + ny * 12 + (ny > 0.5 ? 6 : 4)), s, cls, an, size);
}



function anyTriangle(lab) {
const g = [null, null, null], nm = { "α": 0, "β": 1, "γ": 2 };
String(lab[3] || "").replace(/([αβγ])\s*=\s*(\d+(?:[.,]\d+)?)\s*°/g, (_, l, v) => (g[nm[l]] = +v.replace(",", ".")));
const sol = solveTri([0, 1, 2].map((i) => num(lab[i]) || null), g) || [54, 31.4];
const [A, B, C] = triPts(sol[0], sol[1], 44, 30, 216, 108),  G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], V = [A, B, C];
let gg = P([A, B, C].map((p) => p.map(f1)), "f-shape") + t(f1(A[0] - 12), f1(A[1] + 6), "A") + t(f1(B[0] + 12), f1(B[1] + 6), "B") + t(f1(C[0]), f1(C[1] - 8), "C");
const ang = [sol[0], sol[1], 180 - sol[0] - sol[1]];
ang.forEach((a, i) => { if (Math.abs(a - 90) < 0.5 && g[i] != null) gg += rightMark(V[i], V[(i + 1) % 3], V[(i + 2) % 3]); });
gg += sideLab(B, C, G, lab[0], "f-txt", 14, 320) + sideLab(A, C, G, lab[1], "f-txt", 14, 320) + sideLab(A, B, G, lab[2], "f-txt", 14, 320);
if (lab[3]) {


const parts = String(lab[3]).split(/,\s*(?=[αβγ])/).map((txt) => [/^α/.test(txt) ? 0 : /^β/.test(txt) ? 1 : /^γ/.test(txt) ? 2 : lab[4] === "C" ? 2 : lab[4] === "B" ? 1 : 0, txt]);
for (const [i, txt] of parts) { const P1 = V[i];
if (!(Math.abs(ang[i] - 90) < 0.5 && g[i] != null)) gg += arcMark(P1, V[(i + 1) % 3], V[(i + 2) % 3], 16);




const U = V[(i + 1) % 3], Wv = V[(i + 2) % 3], wl = String(txt).length * 6.9;
const boxes = [...gg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)" font-size="(\d+)">([^<]*)<\/text>/g)].map((m) => { const x = +m[1], y = +m[2], w = m[5].length * +m[4] * 0.56, x0 = m[3] === "start" ? x : m[3] === "end" ? x - w : x - w / 2; return [x0 - 2, y - +m[4] * 0.75 - 2, x0 + w + 2, y + 3]; });
const free = (bx) => !boxes.some((q) => bx[0] < q[2] && q[0] < bx[2] && bx[1] < q[3] && q[1] < bx[3]) && bx[0] > 2 && bx[2] < 318 && bx[1] > 2 && bx[3] < 166;
const cutS = (bx, m = 0) => [[A, B], [A, C], [B, C]].some(([p, q]) => { for (let k = 0; k <= 60; k++) { const x = p[0] + ((q[0] - p[0]) * k) / 60, y = p[1] + ((q[1] - p[1]) * k) / 60; if (x >= bx[0] - m && x <= bx[2] + m && y >= bx[1] - m && y <= bx[3] + m) return true; } return false; });
const n1 = Math.hypot(U[0] - P1[0], U[1] - P1[1]), n2 = Math.hypot(Wv[0] - P1[0], Wv[1] - P1[1]), ux = (U[0] - P1[0]) / n1 + (Wv[0] - P1[0]) / n2, uy = (U[1] - P1[1]) / n1 + (Wv[1] - P1[1]) / n2, ul = Math.hypot(ux, uy) || 1;
let gl = null;
for (const d of [26, 30]) { const cx = P1[0] + (ux / ul) * d, cy = P1[1] + (uy / ul) * d + 4, bx = [cx - wl / 2 - 3, cy - 12, cx + wl / 2 + 3, cy + 3]; if (!gl && !cutS(bx) && free(bx)) gl = t(f1(cx), f1(cy), txt, "f-accent f-txt", "middle", 12); }
if (!gl) {
const inTri = (x, y) => { const sg = (p, q) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]), s1 = sg(A, B), s2 = sg(B, C), s3 = sg(C, A); return (s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0); };
const okBox = (bx) => free(bx) && !cutS(bx, 2) && !inTri((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2);
const arcP = []; { const a1 = Math.atan2(U[1] - P1[1], U[0] - P1[0]), a2 = Math.atan2(Wv[1] - P1[1], Wv[0] - P1[0]); let da = a2 - a1; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; for (let k = 0; k <= 12; k++) arcP.push([P1[0] + 16 * Math.cos(a1 + (da * k) / 12), P1[1] + 16 * Math.sin(a1 + (da * k) / 12)]); }
const dArc = (bx) => Math.min(...arcP.map(([x, y]) => Math.hypot(Math.max(bx[0] - x, 0, x - bx[2]), Math.max(bx[1] - y, 0, y - bx[3]))));
let best = null, bd = Infinity;
for (const an of ["start", "end", "middle"]) for (let k = 0; k < 24; k++) for (const rr of [8, 12, 16]) { const th = (k * Math.PI) / 12, x = P1[0] + rr * Math.cos(th) + (an === "start" ? 4 : an === "end" ? -4 : 0), y = P1[1] + (rr + 4) * Math.sin(th) + 4, bx = an === "start" ? [x, y - 11, x + wl, y + 1] : an === "end" ? [x - wl, y - 11, x, y + 1] : [x - wl / 2, y - 11, x + wl / 2, y + 1];
if ((an === "start" ? Math.cos(th) > 0.2 : an === "end" ? Math.cos(th) < -0.2 : Math.abs(Math.cos(th)) < 0.5) && okBox(bx)) { const dv = dArc(bx); if (dv < bd - 0.5) { bd = dv; best = [x, y, an]; } } }
gl = best ? t(f1(best[0]), f1(best[1]), txt, "f-accent f-txt", best[2], 12) : t(f1(i === 0 ? P1[0] + 24 : P1[0] - 24), f1(P1[1] - 7), txt, "f-accent f-txt", i === 0 ? "start" : "end", 12); }
gg += gl; }
}
return svg(320, 168, gg, "triangle quelconque");
}






function cylinder(lr, lh) {


const sr = String(lr == null ? "" : lr), sh = String(lh == null ? "" : lh), isD = /^\s*d\b/.test(sr), r0 = num(sr) && isD ? num(sr) / 2 : num(sr), h0 = num(sh);
let k = r0 && h0 ? h0 / r0 : 1.43; const forced = k < 0.7 - 1e-9 || k > 2.5 + 1e-9; k = Math.max(0.7, Math.min(2.5, k));
const R = Math.min(80, 120 / k), H = R * k, ry = Math.max(7, R * 0.23), top = 22 + ry, bot = top + H, w13 = (x) => x.length * 7;

const wr = w13(sr), m = isD ? 0 : R / 2, rim = (x) => ry * Math.sqrt(Math.max(0, 1 - (x / R) ** 2));
const inside = !sr || (isD ? wr / 2 <= R - 4 && rim(wr / 2) >= 12.5 : m - wr / 2 >= 4 && m + wr / 2 <= R - 2 && Math.min(rim(m - wr / 2), rim(m + wr / 2)) >= 12.5);
const coteLeft = !inside, wh = (sh.length || 1) * 7.6;
const lo = coteLeft ? -R - 20 - 10 - wh : -R, hi = coteLeft ? R + 6 + wr : R + 20 + 10 + wh;
const X0 = Math.max(135, 6 - lo), W = Math.max(300, Math.ceil(X0 + hi + 6)), xl = X0 - R, xr = X0 + R;
const A = (sw, cls, extra = "") => '<path d="M' + f1(xl) + " " + f1(bot) + " A" + f1(R) + " " + f1(ry) + " 0 0 " + sw + " " + f1(xr) + " " + f1(bot) + '" class="' + cls + '" fill="none" ' + extra + "/>";
let g = '<path d="M' + f1(xl) + " " + f1(top) + " L" + f1(xl) + " " + f1(bot) + " A" + f1(R) + " " + f1(ry) + " 0 0 0 " + f1(xr) + " " + f1(bot) + " L" + f1(xr) + " " + f1(top) + ' Z" fill="var(--blue-soft)" stroke="none"/>';
g += A(1, "f-line", 'stroke-dasharray="5 4"') + A(0, "f-line") + L(f1(xl), f1(top), f1(xl), f1(bot)) + L(f1(xr), f1(top), f1(xr), f1(bot));
g += '<ellipse cx="' + X0 + '" cy="' + f1(top) + '" rx="' + f1(R) + '" ry="' + f1(ry) + '" class="f-shape2"/>' + '<circle cx="' + X0 + '" cy="' + f1(top) + '" r="2.5" fill="var(--ink)"/>' + L(isD ? f1(xl) : X0, f1(top), f1(xr), f1(top), "f-accent", 'stroke-width="2.2"');
const cx = coteLeft ? xl - 20 : xr + 20;
g += L(f1(cx), f1(top), f1(cx), f1(bot)) + L(f1(cx - 5), f1(top), f1(cx + 5), f1(top)) + L(f1(cx - 5), f1(bot), f1(cx + 5), f1(bot));
const rT = !sr ? "" : inside ? t(f1(X0 + m), f1(isD ? top - 5 : top - 3), sr, "f-accent f-txt", "middle", 13) : t(f1(xr + 6), f1(top + 5), sr, "f-accent f-txt", "start", 13);
const Hs = Math.round(bot + ry + (forced ? 22 : 12));
return svg(W, Hs, g + rT + t(f1(coteLeft ? cx - 10 : cx + 10), f1((top + bot) / 2 + 5), sh, "f-txt", coteLeft ? "end" : "start") + (forced ? noScale(W - 4, Hs - 6) : ""), "cylindre");
}


function unitLine(axis, v, label) {
const cx = 150, cy = 98, r = 75;
let g = defs() + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + unitAxes(cx, cy, r);
if (axis === "y") g += L(50, f1(cy - v * r), 250, f1(cy - v * r), "f-accent", 'stroke-width="2" stroke-dasharray="6 4"') + t(254, f1(cy - v * r + 4), label, "f-accent f-txt", "start", 12);
else g += L(f1(cx + v * r), 8, f1(cx + v * r), 188, "f-accent", 'stroke-width="2" stroke-dasharray="6 4"') + (v < -0.01 ? t(f1(cx + v * r - 5), 16, label, "f-accent f-txt", "end", 12) : t(f1(cx + v * r + 5), 16, label, "f-accent f-txt", "start", 12));
return svg(320, 196, g, "cercle trigonométrique");
}




function hexTri(ls) {
const cx = 150, cy = 86, r = 72, pts = Array.from({ length: 6 }, (_, i) => [+(cx + r * Math.cos((Math.PI / 3) * i)).toFixed(1), +(cy - r * Math.sin((Math.PI / 3) * i)).toFixed(1)]);
let g = P(pts, "f-shape") + '<polygon points="' + [[cx, cy], pts[4], pts[5]].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.25" stroke="none"/>';
pts.forEach((p) => (g += L(cx, cy, p[0], p[1], "f-line", 'stroke-dasharray="5 4"')));
return svg(300, 182, g + '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + t(cx, f1(pts[4][1] + 20), ls), "hexagone régulier découpé en six triangles équilatéraux");
}

function squareDisk(ls) {
const x = 85, y = 12, s = 130;
const g = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" style="fill:var(--margin);fill-opacity:0.25;stroke:var(--ink);stroke-width:1.6"/>' + '<circle cx="' + (x + s / 2) + '" cy="' + (y + s / 2) + '" r="' + s / 2 + '" class="f-shape"/>';
return svg(300, 166, g + t(x + s / 2, y + s + 20, ls), "disque inscrit dans un carré");
}


function quarterSquare(ls) {
const x = 85, y = 12, s = 130;
const g = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" style="fill:var(--margin);fill-opacity:0.25;stroke:var(--ink);stroke-width:1.6"/>' + '<path d="M' + x + "," + (y + s) + " L" + (x + s) + "," + (y + s) + " A" + s + "," + s + " 0 0,0 " + x + "," + y + ' Z" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.6"/>' + '<circle cx="' + x + '" cy="' + (y + s) + '" r="3" class="f-dot"/>';
return svg(300, 166, g + t(x + s / 2, y + s + 20, ls), "carré dont on a retiré un quart de disque");
}


function notchRect(lw, lh, lx) {
const x = 50, y = 14, W = 210, H = 100, s = 64;
const g = P([[x, y + H], [x + W, y + H], [x + W, y], [x + s, y], [x + s, y + s], [x, y + s]], "f-shape");
return svg(300, H + 42, g + t(x + W / 2, y + H + 22, lw) + t(x + W + 8, y + H / 2 + 5, lh, "f-txt", "start") + t(x + s * 0.4, y + s - 7, lx, "f-accent f-txt") + t(x + s - 7, y + s * 0.4 + 5, lx, "f-accent f-txt", "end"), "rectangle dont on a retiré un carré dans un coin");
}

function capsule(ld, lL, vd, vL) {
const u = Math.min(230 / vL, 90 / vd), r = (vd * u) / 2, w = vL * u, x0 = 150 - w / 2, x1 = 150 + w / 2, cy = r + 28;
let g = '<path d="M' + f1(x0 + r) + "," + f1(cy - r) + " L" + f1(x1 - r) + "," + f1(cy - r) + " A" + f1(r) + "," + f1(r) + " 0 0 1 " + f1(x1 - r) + "," + f1(cy + r) + " L" + f1(x0 + r) + "," + f1(cy + r) + " A" + f1(r) + "," + f1(r) + " 0 0 1 " + f1(x0 + r) + "," + f1(cy - r) + ' Z" class="f-shape"/>';
g += L(f1(x0 + r), f1(cy - r), f1(x0 + r), f1(cy + r), "f-line", 'stroke-dasharray="4 4"') + L(f1(x1 - r), f1(cy - r), f1(x1 - r), f1(cy + r), "f-line", 'stroke-dasharray="4 4"');
g += L(150, f1(cy - r), 150, f1(cy + r), "f-accent", 'stroke-width="2"') + t(150, f1(cy - r - 7), ld, "f-accent f-txt", "middle", 13);
const yb = cy + r + 16;
g += L(f1(x0), yb, f1(x1), yb) + L(f1(x0), yb - 5, f1(x0), yb + 5) + L(f1(x1), yb - 5, f1(x1), yb + 5) + t(150, yb + 18, lL);
return svg(300, Math.round(yb + 26), g, "gélule : cylindre et deux demi-boules");
}

function iceCone(lr, lh, vr, vh) {
const kk = Math.max(0.7, Math.min(2.6, vh / vr)), R = Math.min(70, 150 / (kk + 1)), H = R * kk, ry = Math.max(6, R * 0.22), by = 14 + R, cx = 168;
let g = '<path d="M' + f1(cx - R) + "," + f1(by) + " A" + f1(R) + "," + f1(R) + " 0 0 1 " + f1(cx + R) + "," + f1(by) + ' Z" class="f-shape2"/>';
g += P([[cx - R, by], [cx + R, by], [cx, by + H]].map((p) => p.map(f1)), "f-shape") + '<ellipse cx="' + cx + '" cy="' + f1(by) + '" rx="' + f1(R) + '" ry="' + f1(ry) + '" class="f-line"/>';
g += L(cx, f1(by), f1(cx + R), f1(by), "f-accent", 'stroke-width="2"') + L(cx, f1(by), cx, f1(by + H), "f-accent", 'stroke-dasharray="5 4"');
const xl = cx - R - 14;
const A = 'style="stroke:var(--margin)"'; g += L(f1(xl), f1(by), f1(xl), f1(by + H), "f-line", A) + L(f1(xl - 5), f1(by), f1(xl + 5), f1(by), "f-line", A) + L(f1(xl - 5), f1(by + H), f1(xl + 5), f1(by + H), "f-line", A) + t(f1(xl - 7), f1(by + H / 2 + 5), lh, "f-accent f-txt", "end", 13);
g += t(f1(cx + R + 6), f1(by + 4), lr, "f-accent f-txt", "start", 12);
return svg(300, Math.round(by + H + 14), g, "cornet : cône et demi-boule");
}

function cubeHole(la, lr, k) {
const x = 70, y = 50, s = 110, dx = 39, dy = -39, D = 'stroke-dasharray="5 4"', rr = Math.max(8, Math.min(0.42, k) * s), cx = x + s / 2, cy = y + s / 2;
const F = [[x, y + s], [x + s, y + s], [x + s, y], [x, y]], B = F.map((p) => [p[0] + dx, p[1] + dy]);
let g = P(F, "f-shape") + P([F[3], F[2], B[2], B[3]], "f-shape2") + P([F[1], B[1], B[2], F[2]], "f-shape2");
g += L(B[0][0], B[0][1], F[0][0], F[0][1], "f-line", D) + L(B[0][0], B[0][1], B[1][0], B[1][1], "f-line", D) + L(B[0][0], B[0][1], B[3][0], B[3][1], "f-line", D);
g += '<circle cx="' + f1(cx + dx) + '" cy="' + f1(cy + dy) + '" r="' + f1(rr) + '" class="f-line" stroke-dasharray="4 4"/>' + '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(rr) + '" class="f-soft"/>';
g += L(cx, cy, f1(cx + rr), cy, "f-accent", 'stroke-width="2"') + '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';
return svg(300, 190, g + (cx + rr + 5 + String(lr).length * 7.5 <= x + s - 4 ? t(f1(cx + rr + 5), cy + 5, lr, "f-accent f-txt", "start", 13) : t(f1(cx + rr / 2), cy - 6, lr, "f-accent f-txt f-halo-t", "middle", 13))   + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start"), "cube percé d'un trou cylindrique");
}


function halfBall(lr) {
const cx = 150, cy = 42, R = 90, ry = 22;
let g = '<path d="M' + (cx - R) + "," + cy + " A" + R + "," + R + " 0 0 0 " + (cx + R) + "," + cy + ' Z" class="f-shape"/>' + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + R + '" ry="' + ry + '" class="f-shape2"/>';
g += L(cx, cy, cx + R, cy, "f-accent", 'stroke-width="2"') + '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';
return svg(300, cy + R + 12, g + t(cx + R * 0.45, cy - 5, lr, "f-accent f-txt", "middle", 13), "demi-boule");
}


function ballCut(vR, vd, labs = {}) {
const cx = 150, cy = 92, R = 76, e = Math.max(0.12, Math.min(0.88, vd / vR)) * R, hy = cy - e, hw = Math.sqrt(R * R - e * e);
let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="f-shape"/>' + '<ellipse cx="' + cx + '" cy="' + f1(hy) + '" rx="' + f1(hw) + '" ry="' + f1(Math.max(5, hw * 0.18)) + '" class="f-shape2"/>';
g += L(cx, cy, cx, f1(hy), "f-line", 'stroke-dasharray="5 4"') + L(cx, cy, f1(cx + hw), f1(hy), "f-line", 'style="stroke:var(--blue);stroke-width:2"') + L(cx, f1(hy), f1(cx + hw), f1(hy), "f-accent", 'stroke-width="2"');
g += '<path d="M' + (cx + 8) + "," + f1(hy) + " L" + (cx + 8) + "," + f1(hy + 8) + " L" + cx + "," + f1(hy + 8) + '" class="f-line" fill="none"/>' + '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + t(cx - 8, cy + 14, "O", "f-txt", "end", 13);
if (labs.d) g += t(cx - 6, f1((cy + hy) / 2 + 4), labs.d, "f-txt", "end", 13);
if (labs.R) g += t(f1(cx + hw / 2 + 10), f1((cy + hy) / 2 + 12), labs.R, "f-blue f-txt", "start", 13);
if (labs.r) g += t(f1(cx + hw / 2), f1(hy - 9), labs.r, "f-accent f-txt", "middle", 13);
return svg(300, 180, g, "boule coupée par un plan");
}

return { num, triPts, solveTri, rightMark, arcMark, sideLab, unitLine, cylinder, unitCircle, anyTriangle, parabola, trigTriangle, circleAngles, numberLine, fractionBars, percentBar, rightTriangle, thales, rectFig, triangleFig, trapezoid, disk, pipeSection, square, box, cube, pyramid, cone, hexTri, squareDisk, quarterSquare, notchRect, capsule, iceCone, cubeHole, halfBall, ballCut, scaling, lineGraph, fractionOf, prioSteps, areaSquare, tiles, fmt };
})();




function GEO() {
const pts = [], back = [], ops = [], SG = [], LB = [], ARC = [];
const P = (p) => (Array.isArray(p) ? p : g.p[p]);
const g = {
p: {},
pt(name, x, y, show = true) { g.p[name] = [x, y]; pts.push([x, y]); if (show) ops.push((T) => T.name(name, [x, y])); return g; },
add(...ps) { ps.forEach((p) => pts.push(P(p))); return g; },
poly(names, cls = "f-shape") { const ps = names.map(P); ps.forEach((p, i) => SG.push([p, ps[(i + 1) % ps.length]])); ps.forEach((p) => pts.push(p)); back.push((T) => '<polygon points="' + ps.map((p) => T.X(p) + "," + T.Y(p)).join(" ") + '" class="' + cls + '"/>'); return g; },
seg(a, b, o = {}) { const A = P(a), B = P(b); SG.push([A, B]); ops.push((T) => '<line x1="' + T.X(A) + '" y1="' + T.Y(A) + '" x2="' + T.X(B) + '" y2="' + T.Y(B) + '" class="' + (o.cls || "f-line") + '"' + (o.dash ? ' stroke-dasharray="5 4"' : "") + (o.w ? ' stroke-width="' + o.w + '"' : "") + "/>"); return g; },
side(a, b, label, o = {}) { if (o.draw) g.seg(a, b, o); const A = P(a), B = P(b); ops.push((T) => T.lab([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], label, A, B, o.inside)); return g; },
right(v, a, b) { const V = P(v), A = P(a), B = P(b); ops.push((T) => { const u = T.dir(V, A, 10), w = T.dir(V, B, 10), x = T.X(V), y = T.Y(V); return '<path d="M' + (x + u[0]) + "," + (y + u[1]) + " L" + (x + u[0] + w[0]) + "," + (y + u[1] + w[1]) + " L" + (x + w[0]) + "," + (y + w[1]) + '" class="f-line" fill="none"/>'; }); return g; },
angle(v, a, b, label, o = {}) {
const V = P(v), A = P(a), B = P(b);
ops.push((T) => {
const r = o.r || 20, u = T.dir(V, A, r), w = T.dir(V, B, r), x = T.X(V), y = T.Y(V);
const cross = u[0] * w[1] - u[1] * w[0], m = T.dir(V, A, 1), n = T.dir(V, B, 1), bis = [m[0] + n[0], m[1] + n[1]], bl = Math.hypot(...bis) || 1;
const ang = Math.acos(Math.max(-1, Math.min(1, m[0] * n[0] + m[1] * n[1]))), off = r + 14 + (ang < 0.45 ? 22 : 0);


const bx = bis[0] / bl, an = String(label || "").length > 4 ? (bx > 0.3 ? "start" : bx < -0.3 ? "end" : "middle") : "middle", o2 = an === "middle" ? off : r + 6;
let lx = x + bx * o2, ly = y + (bis[1] / bl) * o2 + 4;


if (label && an === "middle") {
const wl = String(label).length * 7 + 2, hit = (cx, cy) => { const b = [cx - wl / 2, cy - 11, cx + wl / 2, cy]; return ARC.some(([ax, ay, ar]) => { const nr = Math.hypot(Math.max(b[0] - ax, 0, ax - b[2]), Math.max(b[1] - ay, 0, ay - b[3])), fr = Math.max(Math.hypot(b[0] - ax, b[1] - ay), Math.hypot(b[2] - ax, b[1] - ay), Math.hypot(b[0] - ax, b[3] - ay), Math.hypot(b[2] - ax, b[3] - ay)); return nr <= ar + 1 && fr >= ar - 1; }) || LB.some((q) => b[0] < q[2] && q[0] < b[2] && b[1] < q[3] && q[1] < b[3]) || SG.some(([A0, B0]) => { const a0 = [T.X(A0), T.Y(A0)], b0 = [T.X(B0), T.Y(B0)]; for (let i = 0; i <= 30; i++) { const px = a0[0] + ((b0[0] - a0[0]) * i) / 30, py = a0[1] + ((b0[1] - a0[1]) * i) / 30; if (px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3]) return true; } return false; }); };
if (hit(lx, ly)) { const ba = Math.atan2(bis[1], bis[0]); let done = false;
for (const d of [r + 12, r + 20, r + 28, r + 36, off + 10]) for (const da of [0, 0.25, -0.25, 0.5, -0.5].filter((x) => Math.abs(x) <= 0.4 * ang) ) { if (done) break; const cx = x + d * Math.cos(ba + da), cy = y + d * Math.sin(ba + da) + 4; if (!hit(cx, cy)) { lx = cx; ly = cy; done = true; } } }
LB.push([lx - wl / 2, ly - 11, lx + wl / 2, ly]); ARC.push([x, y, r]);
}
return '<path d="M' + (x + u[0]) + "," + (y + u[1]) + " A" + r + "," + r + " 0 0 " + (cross > 0 ? 1 : 0) + " " + (x + w[0]) + "," + (y + w[1]) + '" class="' + (/\?/.test(label) ? "f-accent" : "f-line") + '" fill="none"/>' + (label ? T.txt(lx, ly, label, an) : "");
});
return g;
},
circle(c, r, cls = "f-shape") { const C = P(c); pts.push([C[0] - r, C[1] - r], [C[0] + r, C[1] + r]); back.push((T) => '<circle cx="' + T.X(C) + '" cy="' + T.Y(C) + '" r="' + r * T.s + '" class="' + cls + '"/>'); return g; },
dot(p) { const A = P(p); ops.push((T) => '<circle cx="' + T.X(A) + '" cy="' + T.Y(A) + '" r="3" class="f-dot"/>'); return g; },
text(p, s, dx = 0, dy = 0) { const A = P(p); ops.push((T) => T.txt(T.X(A) + dx, T.Y(A) + dy, s)); return g; },

raw(fn) { ops.push(fn); return g; },
under(fn) { back.push(fn); return g; },
svg(label = "figure", W = 300, Hmax = 190, cls = "") {
const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), m = 24, mx = 44;
const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
const s = Math.min((W - 2 * mx) / Math.max(x1 - x0, 1e-6), (Hmax - 2 * m) / Math.max(y1 - y0, 1e-6));
const H = Math.round((y1 - y0) * s + 2 * m), ox = (W - (x1 - x0) * s) / 2;
const cx = xs.reduce((a, b) => a + b, 0) / xs.length, cy = ys.reduce((a, b) => a + b, 0) / ys.length;
const T = {
s,
X: (p) => +(ox + (p[0] - x0) * s).toFixed(1),
Y: (p) => +(H - m - (p[1] - y0) * s).toFixed(1),
dir(V, A, len) { const dx = (A[0] - V[0]) * s, dy = -(A[1] - V[1]) * s, l = Math.hypot(dx, dy) || 1; return [(dx / l) * len, (dy / l) * len]; },
txt: (x, y, str, anchor = "middle") => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="' + (/\?/.test(str) ? "f-accent f-txt" : "f-txt") + '" text-anchor="' + anchor + '" font-size="13">' + String(str).replace(/\{,\}/g, ",") + "</text>",
name: (nm, p) => { const dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return T.txt(T.X(p) + (dx / l) * 13, T.Y(p) - (dy / l) * 13 + 4, nm); },
lab(mid, str, A, B, inside) {
if (!str) return "";
let nx = -(B[1] - A[1]), ny = B[0] - A[0];
const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
if ((mid[0] - cx) * nx + (mid[1] - cy) * ny < 0 !== !!inside) { nx = -nx; ny = -ny; }

if (Math.abs(nx) > 0.75) return T.txt(T.X(mid) + nx * 8, T.Y(mid) - ny * 8 + 4, str, nx > 0 ? "start" : "end");

const dd = Math.max(14, Math.abs(nx) * String(str).length * 3.6 + Math.abs(ny) * 6 + 5);
return T.txt(T.X(mid) + nx * dd, T.Y(mid) - ny * dd + 4, str);
},
};
const body = back.concat(ops).map((f) => f(T)).join("");

let vx0 = 0, vx1 = W, vy0 = 0, vy1 = H;
for (const m of body.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)" font-size="(\d+)">([^<]*)<\/text>/g)) {
const x = +m[1], y = +m[2], fs = +m[4], w = m[5].length * fs * 0.58, a0 = m[3] === "start" ? x : m[3] === "end" ? x - w : x - w / 2;
vx0 = Math.min(vx0, a0 - 3); vx1 = Math.max(vx1, a0 + w + 3); vy0 = Math.min(vy0, y - fs - 2); vy1 = Math.max(vy1, y + 4);
}
const vb = [vx0, vy0, vx1 - vx0, vy1 - vy0].map((v) => +v.toFixed(1)).join(" ");
return '<svg class="fig' + (cls ? " " + cls : "") + '" viewBox="' + vb + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
},
};
return g;
}


const GF = {


rightTri(a, b, { la = "", lb = "", lc = "", angA = "", names = true } = {}) {
const [C, B, A] = Array.isArray(names) ? names : ["C", "B", "A"], show = names !== false;



const fix = !angA && Math.min(a, b) < Math.max(a, b) * 0.4;
if (fix) { if (a < b) a = b * 0.4; else b = a * 0.4; }
const g = GEO().pt(C, 0, 0, show).pt(B, 0, a, show).pt(A, b, 0, show).poly([A, B, C]).right(C, A, B);
g.side(B, C, la).side(A, C, lb).side(A, B, lc);
if (angA) g.angle(A, B, C, angA, { r: 24 });
if (fix) g.raw((T) => '<text x="' + (T.X([b, a]) - 6).toFixed(1) + '" y="' + (T.Y([b, a]) + 8).toFixed(1) + '" class="f-txt" text-anchor="start" font-size="10">(pas à l\'échelle)</text>');
return g.svg("triangle rectangle");
},

altitude(p, q, { lp = "p", lq = "q", lh = "h", la = "", lb = "", lc = "" } = {}) {




const r = Math.min(0.78, Math.max(0.22, p / (p + q))), P0 = r * (p + q), Q0 = (p + q) - P0, h = Math.sqrt(P0 * Q0), sd = Q0 >= P0 ? 1 : -1;
const g = GEO().pt("B", 0, 0).pt("A", p + q, 0).pt("C", P0, h).pt("H", P0, 0, false).poly(["A", "B", "C"]).text("H", "H", sd * 9, -6);
g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", sd > 0 ? "B" : "A", "C").right("C", "A", "B");
g.side("B", "H", lp).side("H", "A", lq).side("B", "C", la).side("A", "C", lb);
if (lh) g.raw((T) => { const hp = h * T.s, yp = Math.min(0.7 * hp, Math.max(30, 0.36 * hp)); return T.txt(T.X([P0, 0]) + sd * 7, T.Y([0, 0]) - yp + 4, lh, sd > 0 ? "start" : "end"); });
if (lc) g.raw((T) => { const y = T.Y([0, 0]) + 27, x0 = T.X([0, 0]), x1 = T.X([p + q, 0]);
return '<path d="M' + x0 + "," + (y - 4) + " v8 M" + x0 + "," + y + " H" + x1 + " M" + x1 + "," + (y - 4) + ' v8" class="f-line" stroke-width="1" fill="none"/>' + T.txt((x0 + x1) / 2, y + 15, lc); });
return g.svg("hauteur sur l'hypoténuse");
},


isoH(b, s, { lb = "", ls = "", lh = "", names = ["A", "B", "C"] } = {}) {
const h = Math.sqrt(Math.max(s * s - (b * b) / 4, 0.01)), [nA, nB, nC] = names || ["A", "B", "C"], sh = names !== false;
const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b / 2, h, false).pt("H", b / 2, 0, false).poly(["A", "B", "C"]);
if (sh) g.text("A", nA, -11, 4).text("B", nB, 11, 4).text("C", nC, 0, -8);
g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", "B", "C").side("A", "B", lb).side("B", "C", ls);

if (lh) g.raw((T) => T.txt(T.X([b / 2, h * 0.36]) + 6, T.Y([b / 2, h * 0.36]) + 4, lh, "start"));
return g.svg("triangle isocèle et sa hauteur");
},

para(b, h, { lb = "", lh = "", ls = "", k = h * 0.6, noH = false } = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b + k, h, false).pt("D", k, h, false).pt("K", k, 0, false).poly(["A", "B", "C", "D"]);
if (!noH) g.seg("D", "K", { cls: "f-accent", dash: true }).right("K", "B", "D").side("D", "K", lh, { inside: true });
g.side("A", "B", lb).side("B", "C", ls);
return g.svg("parallélogramme");
},

paraAngles(deg, { la = "", lb = "", b = 5, s = 3.2 } = {}) {
const r = (deg * Math.PI) / 180, dx = s * Math.cos(r), dy = s * Math.sin(r);
const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b + dx, dy, false).pt("D", dx, dy, false).poly(["A", "B", "C", "D"]);
if (la) g.angle("A", "B", "D", la, { r: 22 });
if (lb) g.angle("B", "C", "A", lb, { r: 22 });
return g.svg("parallélogramme");
},
losange(D0, d0, { lD = "", ld = "" } = {}) {


const big = Math.max(D0, d0), sm = Math.min(D0, d0), fix = sm < 0.4 * big, sm1 = fix ? 0.4 * big : sm, D = D0 >= d0 ? big : sm1, d = D0 >= d0 ? sm1 : big;
const g = GEO().pt("A", 0, 0, false).pt("B", D / 2, -d / 2, false).pt("C", D, 0, false).pt("E", D / 2, d / 2, false).poly(["A", "B", "C", "E"]);
g.seg("A", "C", { dash: true }).seg("B", "E", { dash: true }).right([D / 2, 0], "C", "E");

g.text([D * 0.3, 0], lD, 0, -5).raw((T) => T.txt(T.X([D / 2, d * 0.2]) + 6, T.Y([D / 2, d * 0.2]) + 4, ld, "start"));
if (fix) g.raw((T) => '<text x="' + T.X([D, -d / 2]).toFixed(1) + '" y="' + (T.Y([D, -d / 2]) + 4).toFixed(1) + '" class="f-txt" text-anchor="end" font-size="10">(pas à l\'échelle)</text>');
return g.svg("losange");
},
rect(w, h, { lw = "", lh = "", diag = "" } = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"]).side("A", "B", lw).side("B", "C", lh);

if (diag) g.seg("A", "C", { dash: true }).seg("B", "D", { dash: true }).raw((T) => { const l = Math.hypot(w, h); return T.txt(T.X([w * 0.3, h * 0.3]) - (h / l) * 10, T.Y([w * 0.3, h * 0.3]) - (w / l) * 10, diag, "end"); });
return g.svg("rectangle");
},

notch(a, b, c, e, { la = "", lb = "", lc = "", le = "" } = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b - e, false).pt("D", a - c, b - e, false).pt("E", a - c, b, false).pt("F", 0, b, false).poly(["A", "B", "C", "D", "E", "F"]);



g.side("A", "B", la).side("F", "A", lb);



g.seg([a - c, b], [a, b], { dash: true }).seg([a, b], [a, b - e], { dash: true });
if (lc || le) g.add([a + Math.max(1.2, a * 0.14), b]);
if (lc) g.raw((T) => T.txt((T.X([a - c, 0]) + T.X([a, 0])) / 2, T.Y([0, b]) - 7, lc));
if (le) g.raw((T) => T.txt(T.X([a, 0]) + 7, (T.Y([0, b]) + T.Y([0, b - e])) / 2 + 5, le, "start"));
return g.svg("rectangle découpé");
},

lshape(a, b, c, e, labs = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", a + c, 0, false).pt("C", a + c, e, false).pt("D", a, e, false).pt("E", a, b, false).pt("F", 0, b, false).poly(["A", "B", "C", "D", "E", "F"]);
g.seg([a, 0], [a, Math.min(b, e)], { dash: true }).side([0, 0], [a, 0], labs.a || "").side("F", "A", labs.b || "").side([a, 0], "B", labs.c || "").side("B", "C", labs.e || "");
return g.svg("figure composée");
},
house(a, b, h, labs = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("S", a / 2, b + h, false).pt("D", 0, b, false).poly(["A", "B", "C", "S", "D"]);
g.seg("D", "C", { dash: true }).seg("S", [a / 2, b], { cls: "f-accent", dash: true }).side("A", "B", labs.a || "").side("B", "C", labs.b || "");


if (labs.h) g.add([a * 1.45, b]).raw((T) => { const half = (T.X([a, 0]) - T.X([0, 0])) * 0.35, lw = String(labs.h).length * 7.6 + 8;
if (half >= lw) return T.txt(T.X([a / 2, b + h * 0.3]) + 6, T.Y([a / 2, b + h * 0.3]) + 4, labs.h, "start");
const x = T.X([a, 0]) + 12, y0 = T.Y([a, b]), y1 = T.Y([a, b + h]);
return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h, "start"); });
return g.svg("façade");
},
frame(a, b, w, labs = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("D", 0, b, false).poly(["A", "B", "C", "D"]).poly([[w, w], [a - w, w], [a - w, b - w], [w, b - w]], "f-soft");


g.side("A", "B", labs.a || "").side("B", "C", labs.b || "");
if (labs.w) g.seg([0, b / 2], [w, b / 2], { w: 1.2 }).raw((T) => T.txt(T.X([w, 0]) + 5, T.Y([0, b / 2]) + 5, labs.w, "start"));
return g.svg("cadre");
},

sas(a, b, gamma, { la = "", lb = "", lg = "", lc = "", names = ["A", "B", "C"] } = {}) {
const t = (gamma * Math.PI) / 180, g = GEO().pt(names[2], 0, 0).pt(names[1], a, 0).pt(names[0], b * Math.cos(t), b * Math.sin(t)).poly([names[0], names[1], names[2]]);
g.side(names[2], names[1], la).side(names[2], names[0], lb).side(names[0], names[1], lc).angle(names[2], names[1], names[0], lg);
return g.svg("triangle");
},

straight(a, la, lb) {
const t = (a * Math.PI) / 180;
const u = [4 * Math.cos(t), 4 * Math.sin(t)];
return GEO().pt("O", 0, 0, false).add([-4, 0], [4, 0], [0, 3.2]).seg([-4, 0], [4, 0]).seg("O", u).angle("O", [4, 0], u, la, { r: 22 }).angle("O", u, [-4, 0], lb, { r: 28 }).svg("angle plat");
},
around(a, b, la, lb, lc) {
const r = 3.5, d = (x) => [r * Math.cos((x * Math.PI) / 180), r * Math.sin((x * Math.PI) / 180)], u = d(0), v = d(a), w = d(a + b);


const g = GEO().pt("O", 0, 0, false).add([-r - 1.2, -r - 1.2], [r + 1.2, r + 1.2]).seg("O", u).seg("O", v).seg("O", w);
const sector = (s0, s1, rr, lab) => { const cls = /\?/.test(lab) ? "f-accent" : "f-line", n = Math.max(4, Math.ceil((s1 - s0) / 6)), P = (t) => [rr * Math.cos((t * Math.PI) / 180), rr * Math.sin((t * Math.PI) / 180)];
for (let i = 0; i < n; i++) g.seg(P(s0 + ((s1 - s0) * i) / n), P(s0 + ((s1 - s0) * (i + 1)) / n), { cls, w: 1.6 });
const m = (s0 + s1) / 2, lr = rr + 1.05; g.text([lr * Math.cos((m * Math.PI) / 180), lr * Math.sin((m * Math.PI) / 180)], lab); };
sector(0, a, 1.2, la); sector(a, a + b, 1.45, lb); sector(a + b, 360, 1.7, lc);
return g.dot("O").svg("angles autour d'un point");
},




diam(cAng, { lA = "", lB = "", lAC = "", lBC = "", lAB = "", center = false, lACO = "", lBCO = "", right = false } = {}) {
const t = (cAng * Math.PI) / 180, g = GEO().pt("A", -1, 0).pt("B", 1, 0).pt("C", Math.cos(t), Math.sin(t)).circle([0, 0], 1, "f-soft").poly(["A", "B", "C"]);
if (right && !lACO && !lBCO) g.right("C", "A", "B");
g.side("A", "C", lAC).side("B", "C", lBC).side("A", "B", lAB, { inside: true });
if (lA) g.angle("A", "B", "C", lA, { r: 24 });
if (lB) g.angle("B", "C", "A", lB, { r: 24 });
if (center || lACO || lBCO) g.pt("O", 0, 0).dot("O");
if (lACO || lBCO) g.seg("C", "O", { dash: true }).angle("C", "A", "O", lACO, { r: 14 }).angle("C", "O", "B", lBCO, { r: 20 });

return g.svg("cercle de Thalès", 300, 190, "f-halo");
},



tangent(r, d, { lr = "", ld = "", lt = "", lP = "", lO = "", both = false, right = false } = {}) {
const ang = Math.acos(r / d), T = [r * Math.cos(ang), r * Math.sin(ang)];


const g = GEO(), arcOnly = d < 1.6 * r;
if (!arcOnly) g.circle([0, 0], r, "f-soft");
else { const a0 = both ? -ang - 0.6 : -0.45, a1 = ang + 0.6, n = 24, A = []; for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n; A.push([r * Math.cos(t), r * Math.sin(t)]); }
g.add(...A).under((Tr) => '<path d="M' + A.map((p) => Tr.X(p) + "," + Tr.Y(p)).join(" L") + '" class="f-soft" style="fill:none"/>'); }
g.pt("O", 0, 0).pt("P", d, 0).pt("T", T[0], T[1]).poly(both ? ["O", "T", "P"] : ["O", "P", "T"]).dot("O");
if (right) g.right("T", "O", "P");
if (both) { g.pt("T'", T[0], -T[1]).poly(["O", "T'", "P"]).seg("O", "P", { dash: true }); if (right) g.right("T'", "O", "P"); }
g.side("O", "T", lr).side("O", "P", both ? "" : ld).side("P", "T", lt);
if (both && ld) g.text([d * 0.62, 0], ld, 0, -6);
if (lP) g.angle("P", "O", "T", lP, { r: 16 });
if (lO) g.angle("O", "P", "T", lO, { r: 16 });
return g.svg("tangente au cercle");
},

thales(k, labs = {}) {


const k0 = k; k = Math.max(0.3, Math.min(0.75, k)); const kE = labs.kE ? (labs.kE * k) / k0 : k, A = [0, 0], B = [6, -4], C = [7.5, 1.5], D = [B[0] * k, B[1] * k], E = [C[0] * kE, C[1] * kE];

const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];


const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D, false).pt("E", ...E, false).poly(["A", "B", "C"]).seg("D", "E", { cls: "f-accent", w: 2 });
g.raw((T) => { const d = [T.X(E) - T.X(D), T.Y(E) - T.Y(D)], l = Math.hypot(...d) || 1; let n = [-d[1] / l, d[0] / l]; const m = [(T.X(D) + T.X(E)) / 2, (T.Y(D) + T.Y(E)) / 2];
if ((T.X(A) - m[0]) * n[0] + (T.Y(A) - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
const Gs = [T.X(G), T.Y(G)], nm = (P, Q, s) => { const u = [T.X(Q) - T.X(P), T.Y(Q) - T.Y(P)], ul = Math.hypot(...u) || 1; let v = [-u[1] / ul, u[0] / ul]; if ((Gs[0] - T.X(P)) * v[0] + (Gs[1] - T.Y(P)) * v[1] < 0) v = [-v[0], -v[1]];
return T.txt(T.X(P) + (n[0] + v[0]) * 10, T.Y(P) + (n[1] + v[1]) * 10 + 4, s); };
let out = nm(D, B, "D") + nm(E, C, "E");
if (labs.DE) out += T.txt(m[0] - n[0] * 9, m[1] - n[1] * 9 + 4, labs.DE, -n[0] > 0.3 ? "start" : -n[0] < -0.3 ? "end" : "middle");
return out; });
for (const [k2, a, b] of [["AD", "A", "D"], ["DB", "D", "B"], ["AE", "A", "E"], ["EC", "E", "C"], ["BC", "B", "C"]]) if (labs[k2]) g.side(a, b, labs[k2]);
if (labs.AB) g.side([B[0] * 0.55, B[1] * 0.55], [B[0] * 0.95, B[1] * 0.95], "", { inside: false }).text([B[0] * 0.78 + 0.6, B[1] * 0.78 - 0.9], labs.AB);
if (labs.AC) g.text([C[0] * 0.78 - 0.4, C[1] * 0.78 + 0.9], labs.AC);

if (labs.ABout) g.text([B[0] * 0.68 - 0.55, B[1] * 0.68 - 0.85], labs.ABout);
return g.svg("configuration de Thalès");
},

shadows(h, s, S, labs = {}) {
const r = h / s, b1 = 2.2, b2 = 6;
const g = GEO().poly([[0, 0], [b1, 0], [0, b1 * r]], "f-fill2").poly([[b1 + 1.5, 0], [b1 + 1.5 + b2, 0], [b1 + 1.5, b2 * r]]);
g.side([0, 0], [b1, 0], labs.s || "").side([0, 0], [0, b1 * r], labs.h || "").side([b1 + 1.5, 0], [b1 + 1.5 + b2, 0], labs.S || "").side([b1 + 1.5, 0], [b1 + 1.5, b2 * r], labs.H || "");
return g.svg("ombres");
},

slope(angDeg, labs = {}) {
const t = Math.min(angDeg, 35) * Math.PI / 180, L = 6, g = GEO().pt("A", 0, 0, false).pt("B", L, 0, false).pt("C", L, L * Math.tan(t), false).poly(["A", "B", "C"]).right("B", "A", "C");
g.angle("A", "B", "C", labs.a || "", { r: 30 }).side("A", "B", labs.h || "").side("B", "C", labs.v || "");
return g.svg("pente");
},

profile(kind, w, h1, h2, labs = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h1, false).pt("D", 0, h1, false);
if (kind === "dome") {
const n = 24, arc = []; for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; arc.push([w / 2 + (w / 2) * Math.cos(a), h1 + (w / 2) * Math.sin(a)]); }
g.poly(["A", "B", ...arc]).seg("D", "C", { dash: true });
} else g.pt("S", w / 2, h1 + h2, false).poly(["A", "B", "C", "S", "D"]).seg("D", "C", { dash: true }).seg("S", [w / 2, h1], { cls: "f-accent", dash: true });
if (kind === "cone" || kind === "dome") g.seg([w / 2, 0], "B", { cls: "f-accent" }).text([w * 0.75, 0], labs.r || "", 0, 16);
else g.side("A", "B", labs.a || "");
g.side("B", "C", labs.h1 || "");



if (kind !== "dome" && labs.h2) g.add([w * 1.45, h1]).raw((T) => { const half = (T.X([w, 0]) - T.X([0, 0])) * 0.35, lw = String(labs.h2).length * 7.6 + 8;
if (half >= lw) return T.txt(T.X([w / 2, h1 + h2 * 0.3]) + 6, T.Y([w / 2, h1 + h2 * 0.3]) + 4, labs.h2, "start");
const x = T.X([w, 0]) + 12, y0 = T.Y([w, h1]), y1 = T.Y([w, h1 + h2]);
return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h2, "start"); });
return g.svg("solide composé");
},

clock(k) {
const g = GEO().circle([0, 0], 1, "f-soft").pt("O", 0, 0, false);
for (let i = 1; i <= 12; i++) { const a = Math.PI / 2 - (i * Math.PI) / 6; g.text([0.82 * Math.cos(a), 0.82 * Math.sin(a)], String(i), 0, 4); }
const a = Math.PI / 2 - (k * Math.PI) / 6;
return g.seg("O", [0, 0.68], { w: 2.5 }).seg("O", [0.68 * Math.cos(a), 0.68 * Math.sin(a)], { cls: "f-accent", w: 2.5 }).dot("O").svg("horloge");
},

boats(a, b, ang, labs = {}) {
const t = (ang * Math.PI) / 180, g = GEO().pt("P", 0, 0).pt("A", a, 0).pt("B", b * Math.cos(t), b * Math.sin(t)).seg("P", "A", { w: 2 }).seg("P", "B", { w: 2 }).seg("A", "B", { cls: "f-accent", dash: true });
g.side("P", "A", labs.a || "").side("P", "B", labs.b || "").side("A", "B", labs.d || "").angle("P", "A", "B", labs.g || "");
return g.svg("trajets");
},

assoc(alpha, beta, la = "α", lb = "") {
const r = 1, d = (x) => [Math.cos((x * Math.PI) / 180), Math.sin((x * Math.PI) / 180)];
const g = GEO().add([-1.2, -1.2], [1.2, 1.2]).circle([0, 0], r, "f-soft").seg([-1.2, 0], [1.2, 0]).seg([0, -1.2], [0, 1.2]).pt("O", 0, 0, false);
g.seg("O", d(alpha), { w: 2 }).dot(d(alpha)).angle("O", [1, 0], d(alpha), la, { r: 18 });
if (beta !== undefined) g.seg("O", d(beta), { cls: "f-accent", w: 2 }).dot(d(beta)).text(d(beta), lb, d(beta)[0] < 0 ? -16 : 16, d(beta)[1] < 0 ? 16 : -8);
return g.svg("cercle trigonométrique");
},


complement(a, la, lb) {
const r = (a * Math.PI) / 180, u = [4 * Math.cos(r), 4 * Math.sin(r)];


const g = GEO().pt("O", 0, 0, false).add([-0.6, -0.6], [4.4, 4.4]).seg("O", [4.4, 0]).seg("O", [0, 4.4]).seg("O", u).right("O", [4, 0], [0, 4]);
if (a < 45) g.angle("O", u, [0, 4], lb, { r: 46 }).angle("O", [4, 0], u, la, { r: 34 }); else g.angle("O", [4, 0], u, la, { r: 34 }).angle("O", u, [0, 4], lb, { r: 46 });
return g.svg("angle droit partagé");
},

centralTri(deg, lo, la) {
const t = (deg * Math.PI) / 180, A = [Math.cos(-Math.PI / 2 - t / 2), Math.sin(-Math.PI / 2 - t / 2)], B = [Math.cos(-Math.PI / 2 + t / 2), Math.sin(-Math.PI / 2 + t / 2)];
const g = GEO().circle([0, 0], 1, "f-soft").pt("O", 0, 0).pt("A", ...A).pt("B", ...B).poly(["A", "O", "B"]).dot("O");
g.angle("O", "A", "B", lo, { r: 18 }).angle("A", "O", "B", la, { r: 22 });
return g.svg("angle au centre et triangle AOB");
},

footH(B, lb, lh) {
const t = (B * Math.PI) / 180, A = [4.5 * Math.cos(t), 4.5 * Math.sin(t)], H = [A[0], 0];
const g = GEO().pt("B", 0, 0).pt("C", 6.5, 0).pt("A", ...A).pt("H", ...H, false).poly(["A", "B", "C"]).seg("A", "H", { cls: "f-accent", dash: true }).right("H", "C", "A").text("H", "H", 0, 16);
g.angle("B", "C", "A", lb, { r: 24 }).angle("A", "B", "H", lh, { r: 30 });
return g.svg("triangle et hauteur issue de A");
},

trapIso(B, b, h, { lB = "", lb = "", ll = "", lh = "" } = {}) {
const k = (B - b) / 2, g = GEO().pt("A", 0, 0, false).pt("B", B, 0, false).pt("C", B - k, h, false).pt("D", k, h, false).pt("K", k, 0, false).poly(["A", "B", "C", "D"]);
g.seg("D", "K", { cls: "f-accent", dash: true }).right("K", "B", "D").side("A", "B", lB).side("D", "C", lb).side("B", "C", ll).side("D", "K", lh, { inside: true });
return g.svg("trapèze isocèle");
},

elev(al, be, labs = {}) {
const ta = Math.tan((al * Math.PI) / 180), tb = Math.tan((be * Math.PI) / 180), x = ta / (tb - ta), H = x * tb;
const g = GEO().pt("S", 0, H, false).pt("F", 0, 0, false).pt("P", x, 0, false).pt("Q", x + 1, 0, false).seg("F", "Q", { w: 2 }).seg("F", "S", { w: 3 }).seg("P", "S").seg("Q", "S");
g.angle("P", "F", "S", labs.be || "", { r: 26 }).angle("Q", "F", "S", labs.al || "", { r: 40 }).side("P", "Q", labs.d || "").side("F", "S", labs.h || "");
return g.svg("deux visées du sommet d'une tour");
},

allees(L, l, labs = {}) {
const e = Math.min(L, l) * 0.16, cx = L * 0.42, cy = l * 0.55;
const g = GEO().pt("A", 0, 0, false).pt("B", L, 0, false).pt("C", L, l, false).pt("D", 0, l, false).poly(["A", "B", "C", "D"]);
g.poly([[cx - e / 2, 0], [cx + e / 2, 0], [cx + e / 2, l], [cx - e / 2, l]], "f-shape2").poly([[0, cy - e / 2], [L, cy - e / 2], [L, cy + e / 2], [0, cy + e / 2]], "f-shape2");
g.side("A", "B", labs.L || "").side("D", "A", labs.l || "").raw((T) => T.txt(T.X([cx + e / 2, l]) + 5, T.Y([cx, l]) + 15, labs.x || "", "start"));
return g.svg("jardin traversé par deux allées");
},

silo(w, h1, h2, labs = {}) {
const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h1, false).pt("D", 0, h1, false).pt("S", w / 2, -h2, false).poly(["S", "B", "C", "D", "A"]);
g.seg("A", "B", { dash: true }).seg("S", [w / 2, 0], { cls: "f-accent", dash: true }).seg([w / 2, h1], "C", { cls: "f-accent", w: 2 }).text([w * 0.75, h1], labs.r || "", 0, -8);
g.side("B", "C", labs.h1 || "");

if (labs.h2) g.add([w + 0.35 * w, 0]).raw((T) => { const x = T.X([w, 0]) + 12, y0 = T.Y([w, 0]), y1 = T.Y([w, -h2]); return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h2, "start"); });
return g.svg("silo : cylindre et fond conique");
},
};








const R = {
_s: 1,
seed(n) { R._s = (n >>> 0) || 1; },
rand() { let t = (R._s = (R._s + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; },
int: (a, b) => a + Math.floor(R.rand() * (b - a + 1)),
nz: (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; },
pick: (arr) => arr[Math.floor(R.rand() * arr.length)],
sign: () => (R.rand() < 0.5 ? -1 : 1),
};
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const M = (t) => "\\(" + t + "\\)";


const plainTeX = (s) => typeof s !== "string" || !/\{,\}|\\text\{['’]\}/.test(s) ? s
: s.split(/(\\\(.*?\\\))/s).map((t, i) => (i % 2 ? t : t.replace(/\{,\}/g, ",").replace(/\\text\{(['’])\}/g, "$1"))).join("");



const colonBreak = (s) => {
s = plainTeX(s);
if (typeof s !== "string" || !/[:;?!]/.test(s)) return s;
const parts = s.split(/(\\\(.*?\\\))/), BR = "<br>\u2063";


let depth = 0;
const outQ = (t, f) => { let out = "", buf = "", q = depth > 0; for (const ch of t) { if (!q && ch === "«") { out += f(buf); buf = ch; q = true; } else if (q && ch === "»") { out += buf + ch; buf = ""; q = false; } else buf += ch; } out += q ? buf : f(buf); return out; };
for (let i = 0; i < parts.length; i += 2) {
let t = parts[i];


const phrase = i > 0 && (String(parts[i - 2] || "").split(/[.;!?]|<br>/).pop().match(/\p{L}{2,}/gu) || []).length >= 3;






const rel = i > 0 && /=|<|>|\\[lg]e|\\neq|\\iff|\\Rightarrow|\\approx|[≤≥≠≈]/.test(String(parts[i - 1] || ""));
if (i > 0 && !depth) t = t.replace(/^\s*:\s+(?=«)/, " : ").replace(/^\s*:\s+(?=[^\s«])/, BR).replace(/^\s*:\s*$/, i + 1 < parts.length && phrase ? (rel ? BR : "\u00a0:" + BR) : " : ");
t = outQ(t, (u) => {
u = u.replace(/(^|[.!?]\s+|<br>)([^.!?<:«»]*?=[^.!?<:«»]*?[0-9A-Za-zÀ-ÿ²³⁴)\]]) : (?=\S)/g, "$1$2" + BR);

return u.replace(/([0-9)²³°]) : (?=[-−0-9(]|$)/g, "$1 :<br>");
});
if (i + 1 < parts.length && !(depth + (t.split("«").length - t.split("»").length) > 0)) t = t.replace(/([0-9)²³°]) :\s*$/, "$1 :<br>");
depth = Math.max(0, depth + (t.split("«").length - 1) - (t.split("»").length - 1));
parts[i] = t.replace(/ ([:;?!])/g, "\u00a0$1");
}






const VAR = /^[a-zâçéèêëîïôûù](?:(?:['’″](?!\p{L}))+|[²³⁴]|\^\S+|_\S+|\([^)]*\))*\s*(?:[=<>≤≥≠+\-−·×÷]|(?:est|et|sont|vaut|ou)(?![\p{L}]))/u;
const up = (m, sp, c, o, all) => VAR.test(all.slice(o + m.length - 1)) ? m : "<br>" + sp + c.toUpperCase();
return parts.join("").replace(/<br>\u2063(\s*)([a-zàâçéèêëîïôûù])/g, up).replace(/([.!?]\s*(?:<\/[a-z]+>)?\s*)<br>(\s*)([a-zàâçéèêëîïôûù])/g, (m, pre, sp, c, o, all) => VAR.test(all.slice(o + m.length - 1)) ? m : pre + "<br>" + sp + c.toUpperCase()).replace(/\u2063/g, "");
};




const plurTidy = (s) => s.replace(/(^|[^\d,.])(\d+) (\p{L}+)\(s\)/gu, (m, b, n, w) => b + n + " " + w + (+n >= 2 ? "s" : ""));


const ELIDE_W = "heures?|habitants?|années?|élèves?|enfants?|euros?|œufs?|arbres?|amis?|entrées?|ordinateurs?|abonnés?|images?|unités?|objets?|exercices?|issues?|angles?|arêtes?|étages?|essais?|oranges?|ampoules?|abricots?|avions?|eau|il|ils|elle|elles|on|abord|autres?|essence|argent|huile|herbe|hiver|hôtel|été|automne|aire|axe|intervalle|ensemble|équation|expression|inconnue|entier|un|une" ;
const elideTidy = (s) => s.replace(new RegExp("(^|[^\\p{L}'’\\\\])([dD]e|[qQ]ue|[jJ]usque|[lL]orsque|[pP]uisque) (?=(?:" + ELIDE_W + ")(?![\\p{L}]))", "gu"), (m, b, w) => b + w.slice(0, -1) + "'");

const moneyTidy = (s) => typeof s !== "string" ? s : elideTidy(plurTidy(s)).replace(/(^|[^\p{L}])([dD]e|[qQ]ue) (?=(?:[AEIOUÉÈÊÎ]|Y(?=[^aeiouyéèêëîïôûù]))[a-zàâçéèêëîïôûù]+)/gu, (m, b, w) => b + w.slice(0, -1) + "'").replace(/(^|[^\p{L}])([dD]e|[àÀ]) Le (?=\p{Lu})/gu, (m, b, w) => b + (/^[dD]/.test(w) ? w[0] + "u" : w === "à" ? "au" : "Au") + " ").replace(/(^|[^\p{L}])([dD]e|[àÀ]) Les (?=\p{Lu})/gu, (m, b, w) => b + (/^[dD]/.test(w) ? w[0] + "es" : w === "à" ? "aux" : "Aux") + " ").replace(/(\d(?:\{,\}|,))(\d)(?![\d{]|\{,|,\d)((?:\\\))?(?:\s|\\[ ,;]|~|&nbsp;|\\text\{\s*|\\mathrm\{\s*)*(?:CHF|€|francs?(?![a-z])|euros?(?![a-z])))/g, (m, a, b, c) => a + b + "0" + c);

const ONE_N = "boules|billes|jetons|cartes|perles|bonbons|stylos|livres|pièces|bleues|vertes|rouges|blanches|noires|jaunes|connexions|lancers|élèves|personnes|filles|garçons|enfants|adultes|flèches|tirs|paniers|buts";
const ONE_A = "réussies|réussis|francs|rouges|bleues|vertes|blanches|noires|jaunes|gagnants|gagnantes|défectueuses|ratés|manqués";
const oneTidy = (s) => typeof s !== "string" ? s : s.replace(new RegExp("(^|[^\\d,.'\\-−\\w])((?:\\\\\\()?1(?:\\\\\\))?) (" + ONE_N + ")(?: (" + ONE_A + "))?(?![\\p{L}])", "gu"), (m, b, one, n, a) => b + one + " " + n.slice(0, -1) + (a ? " " + a.slice(0, -1) : ""));




const coef1 = (s, par = true) => typeof s !== "string" || !/1[a-z(]/.test(s) ? s : s.split(/(\\\([\s\S]*?\\\))/).map((t, i) => i % 2 ? (() => {
t = t.replace(/(^\\\(|[\s(=+\-−])1([a-fi-kn-rt-z])(?![a-zA-Z{])(?!\s*=\s*\2(?![a-zA-Z]))/g, "$1$2");
return par ? t.replace(/([+\-−]\s*)1\(([^()]*)\)/g, (m, a, x) => (/.\s*(?:[+\-−]|\\cdot|\\times)\s*./.test(x.trim()) ? a + "(" + x + ")" : m)) : t; })() : t).join("");
const coefQ = (q) => { const o = { ...q, q: coef1(q.q, false), sol: coef1(q.sol) }; if (Array.isArray(q.hints)) o.hints = q.hints.map(coef1);
if (Array.isArray(q.parts)) o.parts = q.parts.map((p) => (p && typeof p === "object" ? { ...p, label: coef1(p.label, false), sol: coef1(p.sol) } : p));
if (Array.isArray(q.guide)) o.guide = q.guide.map((g) => (g && typeof g === "object" ? { ...g, ask: coef1(g.ask), sol: coef1(g.sol) } : g));
if (Array.isArray(q.traps)) o.traps = q.traps.map((t) => (t && typeof t === "object" ? { ...t, m: coef1(t.m) } : t)); return o; };
const moneyQ = (q) => {
if (!q || typeof q !== "object") return q;
q = coefQ(q);
const o = { ...q, q: oneTidy(moneyTidy(q.q)), sol: moneyTidy(q.sol) };
if (Array.isArray(q.hints)) o.hints = q.hints.map(moneyTidy);
if (Array.isArray(q.parts)) o.parts = q.parts.map((p) => (p && typeof p === "object" ? { ...p, label: oneTidy(moneyTidy(p.label)) } : p));
if (Array.isArray(q.guide)) o.guide = q.guide.map((g) => ({ ...g, ask: moneyTidy(g.ask), sol: moneyTidy(g.sol) }));
if (Array.isArray(q.traps)) o.traps = q.traps.map((t) => ({ ...t, m: moneyTidy(t.m) }));
return o;
};

const GS = (ask, value, sol, round) => ({ ask, spec: Object.assign({ kind: "value", value }, round ? { round } : {}), sol });
const TRAP = (v, m) => ({ v, m });

const GSR = (ask, value, sol) => ({ ask, spec: { kind: "value", value, radical: true }, sol });




const pickForm = (L) => {
const one = () => L[Math.floor(R.rand() * L.length)];
for (let t = 0; t < 4; t++) {
const f = one(); let first = null;
for (let k = 0; k < 25; k++) { const q = f(); if (!q) continue; if (q.traps && q.traps.length) return q; first = first || q; if (k >= 8) break; }
if (first) return first;
}
return null;
};


const pgdcGuide = (x, y, g) => { const a = Math.min(x, y), b = Math.max(x, y);
const P = typeof Engine !== "undefined" && Engine.curProf; if (P && P.system === "FR" && P.grade <= 9) return [
GS("Par quel nombre peux-tu diviser à la fois " + M(a) + " et " + M(b) + " ? Utilise les critères de divisibilité, et prends le plus grand possible.", g, M(a + " = " + g + " \\times " + a / g) + " et " + M(b + " = " + g + " \\times " + b / g) + " : on divise les deux par " + M(g) + ", et on ne peut plus simplifier.")];
return [
GS("Tout diviseur commun de " + M(a) + " et " + M(b) + " divise aussi leur différence. Calcule " + M(b + " - " + a) + ".", b - a, M(b + " - " + a + " = " + (b - a)) + "."),
GS("Cherche le plus grand diviseur de " + M(b - a) + " qui divise aussi " + M(a) + " : PGDC = ?", g, M(a + " = " + g + " \\cdot " + a / g) + " et " + M(b + " = " + g + " \\cdot " + b / g) + " : PGDC " + M("= " + g) + ".")]; };
const dec = (v) => String(+(+v).toFixed(10)).replace(".", "{,}");
const decTxt = (v) => String(+(+v).toFixed(10)).replace(".", ",");
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
function frac(n, d) {
if (d < 0) { n = -n; d = -d; }
const g = gcd(n, d) || 1; n /= g; d /= g;
if (d === 1) return String(n);
return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";
}

function poly(cs, x = "x") {
const deg = cs.length - 1;
let out = "";
cs.forEach((c, i) => {
const p = deg - i;
if (c === 0) return;
const abs = Math.abs(c);

const fq = (v) => { if (Number.isInteger(v)) return String(v); for (let q = 2; q <= 60; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-9) return "\\frac{" + Math.round(v * q) + "}{" + q + "}"; return String(+v.toFixed(6)).replace(".", "{,}"); };
const coef = p === 0 ? fq(abs) : abs === 1 ? "" : fq(abs);
const term = coef + (p === 0 ? "" : p === 1 ? x : x + "^" + p);
out += out === "" ? (c < 0 ? "-" : "") + term : (c < 0 ? " - " : " + ") + term;
});
return out || "0";
}
const plain = (t) => t.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)").replace(/\\cdot/g, "*").replace(/[{}\\]/g, "").replace(/ /g, "");

const GEN = {
prio(d) {
if (d === 1) {
const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9);
return {  q: "Calcule : " + M(a + " + " + b + " \\cdot " + c), spec: { kind: "value", value: a + b * c }, sol: M(a + " + " + b * c + " = " + (a + b * c)) + " : la multiplication passe avant l'addition.",
traps: [TRAP((a + b) * c, "Tu as calculé de gauche à droite. Mais la multiplication passe avant l'addition.")],
guide: [GS("On commence par la multiplication : combien font " + M(b + " \\cdot " + c) + " ?", b * c, M(b + " \\cdot " + c + " = " + b * c) + "."), GS("Il reste l'addition : " + M(a + " + " + b * c) + " = ?", a + b * c, M(a + " + " + b * c + " = " + (a + b * c)) + ".")] };
}
if (d === 2) {
const a = R.int(10, 30), b = R.int(2, 6), c = R.int(5, 9), e = R.int(1, 4);
return { q: "Calcule : " + M(a + " - " + b + " \\cdot (" + c + " - " + e + ")"), spec: { kind: "value", value: a - b * (c - e) }, sol: M(a + " - " + b + " \\cdot " + (c - e) + " = " + a + " - " + b * (c - e) + " = " + (a - b * (c - e))),
traps: [TRAP((a - b) * (c - e), "Tu as fait la soustraction avant la multiplication. Ordre : parenthèses, puis multiplications, puis additions et soustractions."), TRAP(a - b * c - e, "La parenthèse compte : on calcule d'abord ce qu'elle contient.")],
guide: [GS("D'abord la parenthèse : " + M(c + " - " + e) + " = ?", c - e, M(c + " - " + e + " = " + (c - e)) + "."), GS("Puis la multiplication : " + M(b + " \\cdot " + (c - e)) + " = ?", b * (c - e), M(b + " \\cdot " + (c - e) + " = " + b * (c - e)) + "."), GS("Enfin la soustraction : " + M(a + " - " + b * (c - e)) + " = ?", a - b * (c - e), M(a + " - " + b * (c - e) + " = " + (a - b * (c - e))) + ".")] };
}
const a = R.int(2, 6), b = R.int(1, 5), e = R.int(2, 5), k = R.int(2, 6), c = e * k, dd = R.int(2, 5);
const v = (a + b) ** 2 - c * dd / e;
return { q: "Calcule : " + M("(" + a + " + " + b + ")^2 - " + c + " \\cdot " + dd + " : " + e), spec: { kind: "value", value: v }, sol: M((a + b) ** 2 + " - " + c * dd + " : " + e + " = " + (a + b) ** 2 + " - " + c * dd / e + " = " + v) };
},

rel(d) {
if (d === 1) {
const a = R.nz(-12, 12), b = R.nz(-12, 12);
const same = a * b > 0, big = Math.abs(a) >= Math.abs(b) ? a : b, A = Math.abs(a), B = Math.abs(b);
return { q: "Calcule : " + M(par(a) + " + " + par(b)), spec: { kind: "value", value: a + b }, sol: M(par(a) + " + " + par(b) + " = " + (a + b)),
guide: [same ? GS("Même signe : on additionne les distances à zéro. " + M(A + " + " + B) + " = ?", A + B, M(A + " + " + B + " = " + (A + B)) + ".")
: GS("Signes contraires : on soustrait les distances à zéro (la grande moins la petite). " + M(Math.max(A, B) + " - " + Math.min(A, B)) + " = ?", Math.abs(A - B), M(Math.max(A, B) + " - " + Math.min(A, B) + " = " + Math.abs(A - B)) + "."),
GS(same ? "Le résultat garde le signe commun : résultat ?" : "Le résultat prend le signe du nombre le plus loin de zéro (" + M(par(big)) + ") : résultat ?", a + b, M(par(a) + " + " + par(b) + " = " + (a + b)) + ".")] };
}
if (d === 2) {
const a = R.nz(-9, 9), b = R.int(2, 6), c = R.nz(-6, 6);
return { q: "Calcule : " + M(par(a) + " - " + b + " \\cdot " + par(c)), spec: { kind: "value", value: a - b * c }, sol: M(par(a) + " - " + par(b * c) + " = " + (a - b * c)),
traps: [TRAP((a - b) * c, "La multiplication passe avant la soustraction."), ...(c < 0 ? [TRAP(a - b * -c, "Le produit " + M(b + " \\cdot " + par(c)) + " est négatif ; soustraire un négatif, c'est ajouter.")] : [])],
guide: [GS("D'abord le produit : " + M(b + " \\cdot " + par(c)) + " = ?", b * c, M(b + " \\cdot " + par(c) + " = " + b * c) + "."), GS("Puis " + M(par(a) + " - " + par(b * c)) + " = ?", a - b * c, M(par(a) + " - " + par(b * c) + " = " + (a - b * c)) + (b * c < 0 ? " (soustraire un négatif, c'est ajouter)" : "") + ".")] };
}

const a = R.int(2, 5), b = R.int(2, 4), c = R.int(2, 3), form = R.int(0, 2);
if (form === 0) { const v = -(a ** 2) - (-b) ** 2 + c * (-2) ** 3;
return { guide: [GS(M("-" + a + "^2") + " = ? (le carré ne porte que sur " + M(a) + ")", -(a * a), M("-" + a + "^2 = -" + a * a) + "."), GS(M("(-" + b + ")^2") + " = ?", b * b, M("(-" + b + ")^2 = " + b * b) + " (exposant pair : positif)."), GS(M(c + " \\cdot (-2)^3") + " = ?", -8 * c, M("(-2)^3 = -8") + ", donc " + M(c + " \\cdot (-8) = " + -8 * c) + "."), GS("Assemble : " + M("-" + a * a + " - " + b * b + " - " + 8 * c) + " = ?", v, M("-" + a * a + " - " + b * b + " - " + 8 * c + " = " + v) + ".")],
q: "Calcule : " + M("-" + a + "^2 - (-" + b + ")^2 + " + c + " \\cdot (-2)^3"), spec: { kind: "value", value: v }, sol: M("-" + a * a + " - " + b * b + " + " + c + " \\cdot (-8) = " + v) + " : " + M("-" + a + "^2 = -" + a * a) + " (le carré ne porte que sur " + M(a) + "), " + M("(-" + b + ")^2 = " + b * b) + "." }; }
if (form === 1) { const v = (-a) ** 3 * (-b) ** 2;
return { guide: [GS(M("(-" + a + ")^3") + " = ?", -(a ** 3), M("(-" + a + ")^3 = " + -(a ** 3)) + " (exposant impair : négatif)."), GS(M("(-" + b + ")^2") + " = ?", b * b, M("(-" + b + ")^2 = " + b * b) + "."), GS("Le produit : " + M(par(-(a ** 3)) + " \\cdot " + b * b) + " = ?", v, M(par(-(a ** 3)) + " \\cdot " + b * b + " = " + v) + ".")],
q: "Calcule : " + M("(-" + a + ")^3 \\cdot (-" + b + ")^2"), spec: { kind: "value", value: v }, sol: M("(-" + a + ")^3 = " + (-(a ** 3))) + " (exposant impair : négatif), " + M("(-" + b + ")^2 = " + b * b) + " ; produit : " + M(String(v)) + "." }; }
const k = R.int(2, 6), v = -(b ** 2) * k / -b + (-c) ** 2;
return { guide: [GS("D'abord les puissances : " + M("-" + b + "^2") + " = ?", -(b * b), M("-" + b + "^2 = -" + b * b) + "."), GS("De gauche à droite : " + M("-" + b * b + " \\cdot " + k + " : (-" + b + ")") + " = ?", b * k, M("-" + b * b * k + " : (-" + b + ") = " + b * k) + "."), GS("Il reste " + M(b * k + " + (-" + c + ")^2") + " = ?", v, M("(-" + c + ")^2 = " + c * c) + ", donc " + M(b * k + " + " + c * c + " = " + v) + ".")],
q: "Calcule : " + M("-" + b + "^2 \\cdot " + k + " : (-" + b + ") + (-" + c + ")^2"), spec: { kind: "value", value: v }, sol: M("-" + b * b + " \\cdot " + k + " : (-" + b + ") + " + c * c + " = " + (-(b * b) * k) + " : (-" + b + ") + " + c * c + " = " + (b * k) + " + " + c * c + " = " + v) + "." };
},

fracadd(d) {
if (d === 1) {
const b = R.int(3, 9), a = R.int(1, b - 1), c = R.int(1, b - 1);
return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + b + "}"), spec: { kind: "value", value: (a + c) / b }, sol: M("\\frac{" + (a + c) + "}{" + b + "}" + (gcd(a + c, b) > 1 ? " = " + frac(a + c, b) : "")),
traps: [TRAP((a + c) / (2 * b), "On n'additionne pas les dénominateurs : ils sont déjà égaux, on garde " + M(b) + " et on additionne les numérateurs.")],
guide: [GS("Les dénominateurs sont égaux. On additionne les numérateurs : " + M(a + " + " + c) + " = ?", a + c, M(a + " + " + c + " = " + (a + c)) + ", donc " + M("\\frac{" + (a + c) + "}{" + b + "}") + "."), GS("Écris le résultat (simplifié si possible) :", (a + c) / b, M("\\frac{" + (a + c) + "}{" + b + "}" + (gcd(a + c, b) > 1 ? " = " + frac(a + c, b) : "")) + ".")] };
}
if (d === 2) {
let b, e; do { b = R.int(2, 9); e = R.int(2, 9); } while (b === e);
const a = R.int(1, b - 1), c = R.int(1, e - 1);
return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: a / b + c / e }, sol: M("\\frac{" + a * e + " + " + c * b + "}{" + b * e + "} = " + frac(a * e + c * b, b * e)) + " (dénominateur commun).",
traps: [TRAP((a + c) / (b + e), "On n'additionne ni les numérateurs ni les dénominateurs directement : il faut d'abord un dénominateur commun."), TRAP((a + c) / (b * e), "Le dénominateur commun est bon, mais il faut aussi transformer les numérateurs (multiplier par le même nombre).")],
guide: [GS("Dénominateur commun : " + M(b + " \\cdot " + e) + " = ?", b * e, M(b + " \\cdot " + e + " = " + b * e) + "."), GS("On écrit " + M("\\frac{" + a + "}{" + b + "}") + " avec le dénominateur " + M(b * e) + " : quel numérateur ? (" + M(a + " \\cdot " + e) + ")", a * e, M("\\frac{" + a + "}{" + b + "} = \\frac{" + a * e + "}{" + b * e + "}") + "."), GS("Et " + M("\\frac{" + c + "}{" + e + "}") + " : quel numérateur ? (" + M(c + " \\cdot " + b) + ")", c * b, M("\\frac{" + c + "}{" + e + "} = \\frac{" + c * b + "}{" + b * e + "}") + "."), GS("On additionne les numérateurs et on simplifie : le résultat ?", a / b + c / e, M("\\frac{" + (a * e + c * b) + "}{" + b * e + "} = " + frac(a * e + c * b, b * e)) + ".")] };
}
const b = R.pick([2, 3, 4]), e = R.pick([3, 4, 6]), f = 12;
const a = R.int(1, b), c = R.int(1, e), g = R.int(1, 11);
const num = a * (f / b) - c * (f / e) + g;
return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + e + "} + \\frac{" + g + "}{12}"), spec: { kind: "value", value: num / 12 }, sol: M("\\frac{" + a * (f / b) + " - " + c * (f / e) + " + " + g + "}{12} = " + frac(num, 12)) };
},

fracmul(d) {
if (d === 1) {
const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), e = R.int(2, 9);
if (a === b || c === e) return GEN.fracmul(1);
return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: (a * c) / (b * e) }, sol: M("\\frac{" + a + " \\cdot " + c + "}{" + b + " \\cdot " + e + "} = " + frac(a * c, b * e)) };
}
if (d === 2) {
const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), e = R.int(2, 9);
return { q: "Calcule et simplifie : " + M("\\frac{" + a + "}{" + b + "} : \\frac{" + c + "}{" + e + "}"), spec: { kind: "value", value: (a * e) / (b * c) }, sol: "Diviser, c'est multiplier par l'inverse : " + M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + e + "}{" + c + "} = " + frac(a * e, b * c)) };
}
const a = R.int(1, 3), b = 4, c = R.int(1, 2), e = 3, f = R.int(2, 5), g = R.int(2, 7);
const inner = a / b - c / e;
return { q: "Calcule et simplifie : " + M("\\left(\\frac{" + a + "}{4} - \\frac{" + c + "}{3}\\right) : \\frac{" + f + "}{" + g + "}"), spec: { kind: "value", value: inner * g / f }, sol: M("\\frac{" + (3 * a - 4 * c) + "}{12} \\cdot \\frac{" + g + "}{" + f + "} = " + frac((3 * a - 4 * c) * g, 12 * f)) };
},

pct(d) {
if (d === 1) {
const p = R.pick([10, 20, 25, 50, 75]), n = 20 * R.int(2, 15);
return { q: "Calcule " + M(p + "\\,\\%") + " de " + M(n) + ".", spec: { kind: "value", value: (p * n) / 100 }, sol: M("\\frac{" + p + "}{100} \\cdot " + n + " = " + dec((p * n) / 100)),
traps: [TRAP(n / p, "Tu as divisé " + n + " par " + p + ". Or " + p + " % de " + n + ", c'est " + p + " centièmes de " + n + " : " + M("\\frac{" + p + "}{100} \\cdot " + n) + "."), TRAP(n - (p * n) / 100, "Ça, c'est ce qui reste après avoir retiré " + p + " %. On demande seulement " + p + " % de " + n + ".")],
guide: [GS("Combien vaut " + M("1\\,\\%") + " de " + M(n) + " ? (on divise par 100)", n / 100, M(n + " : 100 = " + dec(n / 100)) + "."), GS("Et " + M(p + "\\,\\%") + ", c'est " + M(p) + " fois plus : combien ?", (p * n) / 100, M(p + " \\cdot " + dec(n / 100) + " = " + dec((p * n) / 100)) + ".")] };
}
if (d === 2) {
const p = R.pick([10, 20, 25, 30, 40]), n = 10 * R.int(3, 20), up = R.rand() < 0.5;
const v = n * (1 + (up ? p : -p) / 100);
return { q: "Un article coûte " + M(n) + " CHF. Son prix " + (up ? "augmente" : "baisse") + " de " + M(p + "\\,\\%") + ". Quel est le nouveau prix ?", spec: { kind: "value", value: v }, sol: M(n + " \\cdot " + dec(1 + (up ? p : -p) / 100) + " = " + dec(v)) + " CHF.",
traps: [TRAP((n * p) / 100, "Ça, c'est " + (up ? "l'augmentation" : "la baisse") + " seulement. Il faut encore " + (up ? "l'ajouter au" : "la retirer du") + " prix de départ."), TRAP(n * (1 + (up ? -p : p) / 100), "Attention au sens : le prix " + (up ? "augmente" : "baisse") + ".")],
guide: [GS("Combien font " + M(p + "\\,\\%") + " de " + M(n) + " CHF ?", (n * p) / 100, M("\\frac{" + p + "}{100} \\cdot " + n + " = " + dec((n * p) / 100)) + " CHF."), GS("Le prix " + (up ? "augmente" : "baisse") + " : nouveau prix ?", v, M(n + (up ? " + " : " - ") + dec((n * p) / 100) + " = " + dec(v)) + " CHF.")] };
}
const p = R.pick([10, 20, 25, 50]), n = 4 * R.int(5, 30), f = n * (1 + p / 100);
return { traps: [TRAP(f * (1 - p / 100), "On ne retire pas " + p + " % du nouveau prix : la hausse était calculée sur le prix de départ.")],
guide: [GS("Une hausse de " + M(p + "\\,\\%") + " : le prix de départ a été multiplié par quel nombre ?", 1 + p / 100, M("1 + \\frac{" + p + "}{100} = " + dec(1 + p / 100)) + "."), GS("Pour revenir en arrière, on divise : " + M(dec(f) + " : " + dec(1 + p / 100)) + " = ?", n, M(dec(f) + " : " + dec(1 + p / 100) + " = " + n) + " CHF.")],
q: "Après une hausse de " + M(p + "\\,\\%") + ", un prix vaut " + M(dec(f)) + " CHF. Quel était le prix de départ ?", spec: { kind: "value", value: n }, sol: M(dec(f) + " : " + dec(1 + p / 100) + " = " + n) + " CHF (on divise, on ne retire pas " + p + " %)." };
},

puiss(d) {
if (d === 1) {
const a = R.pick([2, 3, 10]), m = R.int(1, 3), n = R.int(1, 3);
return { q: "Calcule : " + M(a + "^" + m + " \\cdot " + a + "^" + n), spec: { kind: "value", value: a ** (m + n) }, sol: M(a + "^{" + (m + n) + "} = " + a ** (m + n)) };
}
if (d === 2) {
const m = R.int(2, 7), n = R.int(-6, -1);
return { q: "Écris sous la forme d'une puissance de 10, puis calcule si tu veux : " + M("10^{" + m + "} \\cdot 10^{" + n + "}"), spec: { kind: "value", value: 10 ** (m + n) }, sol: M("10^{" + m + " + (" + n + ")} = 10^{" + (m + n) + "}") + " (on accepte aussi " + M(dec(10 ** (m + n))) + ")." };
}
const a = R.pick([2, 3]), m = R.int(2, 3), n = 2, k = R.int(2, 5);
return { q: "Calcule : " + M("\\frac{(" + a + "^" + m + ")^" + n + "}{" + a + "^" + k + "}"), spec: { kind: "value", value: a ** (m * n - k) }, sol: M(a + "^{" + m * n + " - " + k + "} = " + a + "^{" + (m * n - k) + "}" + " = " + frac(m * n - k >= 0 ? a ** (m * n - k) : 1, m * n - k >= 0 ? 1 : a ** (k - m * n))) };
},

sci(d) {
if (d === 1) {
const m = R.int(11, 99) / 10, e = R.int(-5, -2);
const v = m * 10 ** e;
return { q: "Écris " + M(dec(v)) + " en notation scientifique (par exemple " + M("2{,}5 \\cdot 10^{-3}") + ").", spec: { kind: "value", value: v }, sol: M(dec(v) + " = " + dec(m) + " \\cdot 10^{" + e + "}") };
}
if (d === 2) {
const a = R.int(2, 9), b = R.int(2, 9), m = R.int(3, 8), n = R.int(-6, -2);
const v = a * b * 10 ** (m + n);
const mant = a * b >= 10 ? a * b / 10 : a * b, ex = a * b >= 10 ? m + n + 1 : m + n;
return { q: "Calcule et donne le résultat en notation scientifique : " + M("(" + a + " \\cdot 10^{" + m + "}) \\cdot (" + b + " \\cdot 10^{" + n + "})"), spec: { kind: "value", value: v }, sol: M(a * b + " \\cdot 10^{" + (m + n) + "} = " + dec(mant) + " \\cdot 10^{" + ex + "}") };
}
const b = R.pick([2, 4, 5]), q = R.int(1, 9) * b, m = R.int(5, 9), n = R.int(-4, -1);
const v = (q / b) * 10 ** (m - n);
return { q: "Calcule : " + M("(" + q + " \\cdot 10^{" + m + "}) : (" + b + " \\cdot 10^{" + n + "})"), spec: { kind: "value", value: v }, sol: M(q / b + " \\cdot 10^{" + m + " - (" + n + ")} = " + q / b + " \\cdot 10^{" + (m - n) + "}") };
},

rac(d) {
if (d === 1) {
const k = R.int(2, 20);
return { q: "Calcule " + M("\\sqrt{" + k * k + "}") + ".", spec: { kind: "value", value: k }, sol: M("\\sqrt{" + k * k + "} = " + k) + " car " + M(k + "^2 = " + k * k) + ".",
guide: [GS("On cherche le nombre qui, multiplié par lui-même, donne " + M(k * k) + ". Essaie " + M(k - 1) + " : " + M((k - 1) + "^2") + " = ?", (k - 1) ** 2, M((k - 1) + "^2 = " + (k - 1) ** 2) + " : c'est moins que " + M(k * k) + ", essaie un peu plus."), GS("Alors " + M("\\sqrt{" + k * k + "}") + " = ?", k, M(k + "^2 = " + k * k) + ", donc " + M("\\sqrt{" + k * k + "} = " + k) + ".")] };
}
if (d === 2) {
const k = R.int(2, 7), m = R.pick([2, 3, 5, 6, 7]);
return { q: "Écris " + M("\\sqrt{" + k * k * m + "}") + " sous la forme " + M("a\\sqrt{b}") + " (tape par exemple " + M("3\\sqrt{2}") + " avec la touche √).", spec: { kind: "value", value: k * Math.sqrt(m), radical: true }, canon: k + "√" + m, sol: M("\\sqrt{" + k * k + " \\cdot " + m + "} = " + k + "\\sqrt{" + m + "}"),
guide: [GS("Quel est le plus grand carré parfait qui divise " + M(k * k * m) + " ? (4, 9, 16, 25, 36, 49…)", k * k, M(k * k * m + " = " + k * k + " \\cdot " + m) + "."), GS("La racine de ce carré : " + M("\\sqrt{" + k * k + "}") + " = ?", k, M("\\sqrt{" + k * k + "} = " + k) + "."), GSR("Donc " + M("\\sqrt{" + k * k * m + "} = \\sqrt{" + k * k + "} \\cdot \\sqrt{" + m + "}") + " = ? (forme " + M("a\\sqrt{b}") + ")", k * Math.sqrt(m), M("\\sqrt{" + k * k * m + "} = " + k + "\\sqrt{" + m + "}") + ".")] };
}
const m = R.pick([2, 3, 5]), a = R.int(2, 4), b = R.int(2, 5);
return { q: "Simplifie : " + M("\\sqrt{" + a * a * m + "} + \\sqrt{" + b * b * m + "}") + " (réponse sous la forme " + M("a\\sqrt{b}") + ").", spec: { kind: "value", value: (a + b) * Math.sqrt(m), radical: true }, canon: (a + b) + "√" + m, sol: M(a + "\\sqrt{" + m + "} + " + b + "\\sqrt{" + m + "} = " + (a + b) + "\\sqrt{" + m + "}"),
guide: [GSR("Simplifie la première racine : " + M("\\sqrt{" + a * a * m + "} = \\sqrt{" + a * a + " \\cdot " + m + "}") + " = ?", a * Math.sqrt(m), M("\\sqrt{" + a * a * m + "} = " + a + "\\sqrt{" + m + "}") + "."), GSR("Puis la seconde : " + M("\\sqrt{" + b * b * m + "}") + " = ?", b * Math.sqrt(m), M("\\sqrt{" + b * b * m + "} = " + b + "\\sqrt{" + m + "}") + "."), GSR("Les deux termes contiennent " + M("\\sqrt{" + m + "}") + " : on les additionne comme " + M(a + "x + " + b + "x") + ". Résultat ?", (a + b) * Math.sqrt(m), M(a + "\\sqrt{" + m + "} + " + b + "\\sqrt{" + m + "} = " + (a + b) + "\\sqrt{" + m + "}") + ".")] };
},

valnum(d) {
const x = R.nz(-5, 5);
if (d === 1) {
const a = R.nz(-6, 6), b = R.nz(-9, 9);
return { q: "Calcule " + M(poly([a, b])) + " pour " + M("x = " + x) + ".", spec: { kind: "value", value: a * x + b }, sol: M(a + " \\cdot " + par(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + (a * x + b)) };
}
if (d === 2) {
const a = R.nz(-4, 4), b = R.nz(-6, 6);
return { q: "Calcule " + M(poly([a, b, 0])) + " pour " + M("x = " + x) + ".", spec: { kind: "value", value: a * x * x + b * x }, sol: M(a + " \\cdot " + par(x) + "^2 " + (b < 0 ? "- " + -b : "+ " + b) + " \\cdot " + par(x) + " = " + (a * x * x + b * x)) };
}
let a, b; do { a = R.int(-6, 8); b = R.nz(-6, 6); } while (a + b === 0);
return { q: "Calcule " + M("\\frac{(a - b)^2}{a + b}") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", spec: { kind: "value", value: (a - b) ** 2 / (a + b) }, sol: M("\\frac{" + par(a - b) + "^2}{" + (a + b) + "} = " + frac((a - b) ** 2, a + b)) };
},

reduire(d) {
if (d === 1) {
const a = R.int(2, 9), b = R.nz(-9, 9), c = R.nz(-5, 5), e = R.nz(-9, 9);
const t = poly([a, b]) + (c < 0 ? " - " : " + ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "x" + (e < 0 ? " - " : " + ") + Math.abs(e);
return { q: "Réduis : " + M(t), spec: { kind: "expr", expr: (a + c) + "x+(" + (b + e) + ")", form: "expanded" }, sol: M(poly([a + c, b + e])) };
}
if (d === 2) {
const a = R.int(2, 6), b = R.nz(-6, 6), c = R.nz(-5, 5), e = R.nz(-6, 6), f = R.nz(-9, 9);
const t = poly([a, b, 0]) + (c < 0 ? " - " : " + ") + Math.abs(c) + "x^2" + (e < 0 ? " - " : " + ") + Math.abs(e) + "x" + (f < 0 ? " - " : " + ") + Math.abs(f);
return { q: "Réduis : " + M(t), spec: { kind: "expr", expr: (a + c) + "x^2+(" + (b + e) + ")x+(" + f + ")", form: "expanded" }, sol: M(poly([a + c, b + e, f])) };
}
const a = R.int(2, 5), b = R.int(1, 7), c = R.int(2, 5), e = R.int(1, 7);
return { q: "Réduis : " + M("-(" + a + "x - " + b + ") + " + c + "(x - " + e + ")"), spec: { kind: "expr", expr: "-" + a + "x+" + b + "+" + c + "x-" + c * e, form: "expanded" }, sol: M("-" + a + "x + " + b + " + " + c + "x - " + c * e + " = " + poly([c - a, b - c * e])) };
},

distrib(d) {
if (d === 1) {
const k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), a = R.int(1, 6), b = R.nz(-9, 9);
return { q: "Développe : " + M(k + "(" + poly([a, b]) + ")"), spec: { kind: "expr", expr: k + "*(" + a + "x+(" + b + "))", form: "expanded" }, sol: M(poly([k * a, k * b])) };
}
if (d === 2) {
const a = R.nz(-8, 8), b = R.nz(-8, 8);
return { q: "Développe et réduis : " + M("(" + poly([1, a]) + ")(" + poly([1, b]) + ")"), spec: { kind: "expr", expr: "(x+(" + a + "))(x+(" + b + "))", form: "expanded" }, sol: M("x^2 " + (b < 0 ? "- " + -b : "+ " + b) + "x " + (a < 0 ? "- " + -a : "+ " + a) + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b) + " = " + poly([1, a + b, a * b])) };
}
const a = R.int(2, 5), b = R.nz(-7, 7), c = R.int(2, 5), e = R.nz(-7, 7);
return { q: "Développe et réduis : " + M("(" + poly([a, b]) + ")(" + poly([c, e]) + ")"), spec: { kind: "expr", expr: "(" + a + "x+(" + b + "))(" + c + "x+(" + e + "))", form: "expanded" }, sol: M(poly([a * c, a * e + b * c, b * e])) };
},

idrem(d) {
const a = R.int(1, 9);
if (d === 1) return { q: "Développe : " + M("(x + " + a + ")^2"), spec: { kind: "expr", expr: "(x+" + a + ")^2", form: "expanded" }, sol: M("x^2 + 2 \\cdot " + a + "x + " + a + "^2 = " + poly([1, 2 * a, a * a])) };
if (d === 2) {
if (R.rand() < 0.5) return { q: "Développe : " + M("(x - " + a + ")^2"), spec: { kind: "expr", expr: "(x-" + a + ")^2", form: "expanded" }, sol: M(poly([1, -2 * a, a * a])) + " (n'oublie pas le double produit)." };
return { q: "Développe : " + M("(x + " + a + ")(x - " + a + ")"), spec: { kind: "expr", expr: "x^2-" + a * a, form: "expanded" }, sol: M("x^2 - " + a * a) };
}
const k = R.int(2, 5), b = R.int(1, 7);
return { q: "Développe : " + M("(" + k + "x - " + b + ")^2"), spec: { kind: "expr", expr: "(" + k + "x-" + b + ")^2", form: "expanded" }, sol: M(k * k + "x^2 - " + 2 * k * b + "x + " + b * b) };
},

factor(d) {
if (d === 1) {
const g = R.int(2, 6), a = R.int(1, 5), b = R.nz(-7, 7);
if (gcd(a, b) !== 1) return GEN.factor(1);
return { q: "Factorise : " + M(poly([g * a, g * b, 0])), spec: { kind: "expr", expr: g + "x(" + a + "x+(" + b + "))", form: "product" }, sol: M(g + "x(" + poly([a, b]) + ")") + " : mise en évidence de " + M(g + "x") + "." };
}
if (d === 2) {
const a = R.int(1, 9), k = R.pick([1, 1, 2, 3]);
const t = (k === 1 ? "" : k * k) + "x^2 - " + a * a;
return { q: "Factorise : " + M(t), spec: { kind: "expr", expr: "(" + k + "x-" + a + ")(" + k + "x+" + a + ")", form: "product" }, sol: M("(" + (k === 1 ? "" : k) + "x - " + a + ")(" + (k === 1 ? "" : k) + "x + " + a + ")") + " : identité " + M("a^2 - b^2") + "." };
}
if (R.rand() < 0.5) {
const a = R.nz(-9, 9);
return { q: "Factorise : " + M(poly([1, 2 * a, a * a])), spec: { kind: "expr", expr: "(x+(" + a + "))^2", form: "product" }, sol: M("(" + poly([1, a]) + ")^2") };
}
let a, b; do { a = R.nz(-8, 8); b = R.nz(-8, 8); } while (a === -b || a === b);
return { q: "Factorise : " + M(poly([1, a + b, a * b])), spec: { kind: "expr", expr: "(x+(" + a + "))(x+(" + b + "))", form: "product" }, sol: M("(" + poly([1, a]) + ")(" + poly([1, b]) + ")") + " : deux nombres de somme " + M(a + b) + " et de produit " + M(a * b) + "." };
},

eq1(d) {
if (d === 1) {
const a = R.nz(-6, 7), x = R.nz(-9, 9), b = R.nz(-12, 12);
return { q: "Résous : " + M(poly([a, b]) + " = " + (a * x + b)), spec: { kind: "value", value: x }, sol: "On " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des deux côtés : " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x = " + (a * x + b) + (b > 0 ? " - " + b : " + " + -b) + " = " + a * x) + (a === 1 ? "." : ", puis on divise par " + M(par(a)) + " : " + M("x = " + x) + "."),
traps: [TRAP((a * x + 2 * b) / a, "Quand on fait passer " + M(b) + " de l'autre côté, il change de signe : on " + (b > 0 ? "soustrait" : "ajoute") + " " + M(Math.abs(b)) + " des deux côtés."), ...(a !== 1 ? [TRAP(a * x * a, "Pour isoler " + M("x") + ", on divise par " + M(a) + " (on ne multiplie pas).")] : [])],
guide: [GS("On enlève " + M(b) + " des deux côtés : " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x = \\ ?"), a * x, M((a === 1 ? "" : a === -1 ? "-" : a) + "x = " + (a * x + b) + (b > 0 ? " - " + b : " + " + -b) + " = " + a * x) + "."), ...(a !== 1 ? [GS("On divise par " + M(par(a)) + " : " + M("x") + " = ?", x, M("x = " + a * x + " : " + par(a) + " = " + x) + ".")] : [])] };
}
if (d === 2) {
let a, c; do { a = R.int(2, 6); c = R.int(1, 5); } while (a === c);
const b = R.nz(-6, 6), e = R.nz(-9, 9);
const x = (e - a * b) / (a - c);
return { q: "Résous : " + M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = " + poly([c, e])), spec: { kind: "value", value: x }, sol: M(a + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b) + " = " + poly([c, e]) + " \\iff " + (a - c) + "x = " + (e - a * b) + " \\iff x = " + frac(e - a * b, a - c)),
traps: [TRAP((e - b) / (a - c), "En développant, il faut multiplier les deux termes de la parenthèse : " + M(a + " \\cdot " + par(b)) + " aussi.")],
guide: [GS("On développe " + M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ")") + " : quel est le nombre seul obtenu (" + M(a + " \\cdot " + par(b)) + ") ?", a * b, M(a + "(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = " + a + "x " + (a * b < 0 ? "- " + -a * b : "+ " + a * b)) + "."), GS("On regroupe les " + M("x") + " à gauche et les nombres à droite : " + M((a - c) + "x = \\ ?"), e - a * b, M((a - c) + "x = " + (e - a * b)) + "."), GS("On divise par " + M(a - c) + " : " + M("x") + " = ? (fraction acceptée)", x, M("x = " + frac(e - a * b, a - c)) + ".")] };
}
const p = R.pick([2, 3, 4]), r = R.pick([3, 5, 6]), b = R.nz(-5, 5);
if (p === r) return GEN.eq1(3);

const x = -b / (1 / p - 1 / r);
return { q: "Résous : " + M("\\frac{x}{" + p + "} " + (b < 0 ? "- " + -b : "+ " + b) + " = \\frac{x}{" + r + "}"), spec: { kind: "value", value: x }, sol: "On multiplie par " + M(p * r / gcd(p, r)) + " : la solution est " + M("x = " + frac(-b * p * r, r - p)) + "." };
},

eq2(d) {
if (d === 1) {
const a = R.nz(-9, 9), b = R.nz(-9, 9);
return { q: "Résous : " + M("(" + poly([1, -a]) + ")(" + poly([1, b]) + ") = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [...new Set([a, -b])] }, sol: "Un produit est nul si l'un des facteurs est nul : " + M("x = " + a) + " ou " + M("x = " + -b) + "." };
}
if (d === 2) {
const k = R.int(2, 12);
return { q: "Résous : " + M("x^2 - " + k + "x = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [0, k] }, sol: M("x(x - " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + k) + "." };
}
const a = R.int(2, 5), b = R.int(1, 9);
if (gcd(a, b) !== 1) return GEN.eq2(3);
return { q: "Résous : " + M(a * a + "x^2 - " + b * b + " = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [b / a, -b / a] }, sol: M("(" + a + "x - " + b + ")(" + a + "x + " + b + ") = 0") + " : " + M("x = " + frac(b, a)) + " ou " + M("x = -" + frac(b, a)) + "." };
},

prop(d) {
if (d === 1) {
const k = R.int(2, 6), u = R.int(2, 9), n = R.int(2, 12);
return { guide: [GS("Prix d'un cahier : " + M(k * u + " : " + k) + " = ? (en CHF)", u, M(u) + " CHF."), GS("Prix de " + n + " cahiers ?", n * u, M(n + " \\cdot " + u + " = " + n * u) + " CHF.")], q: M(k) + " cahiers coûtent " + M(k * u) + " CHF. Combien coûtent " + M(n) + " cahiers ?", spec: { kind: "value", value: n * u },
traps: [TRAP(k * u * n, "Tu as multiplié le prix de " + k + " cahiers par " + n + ". Cherche d'abord le prix d'un seul cahier."), TRAP(k * u + n - k, "En proportionnalité, on ne rajoute pas la différence de quantité : on passe par le prix d'un cahier.")], sol: "Un cahier coûte " + M(u) + " CHF, donc " + M(n + " \\cdot " + u + " = " + n * u) + " CHF." };
}
if (d === 2) {
const g = 25 * R.int(4, 16), p1 = R.pick([4, 6, 8]), p2 = R.pick([3, 5, 10, 12]);
return { guide: [GS("Farine pour 1 personne : " + M(g + " : " + p1) + " = ? (en g)", g / p1, M(dec(g / p1)) + " g."), GS("Pour " + p2 + " personnes ?", (g * p2) / p1, M(dec(g / p1) + " \\cdot " + p2 + " = " + dec((g * p2) / p1)) + " g.")], q: "Pour " + M(p1) + " personnes, une recette demande " + M(g) + " g de farine. Combien en faut-il pour " + M(p2) + " personnes ?", spec: { kind: "value", value: (g * p2) / p1 }, traps: [TRAP((g * p1) / p2, "Tu as inversé le rapport : " + (p2 > p1 ? "plus" : "moins") + " de personnes, donc " + (p2 > p1 ? "plus" : "moins") + " de farine."), TRAP(g * p2, "Tu as oublié de diviser par " + p1 + " : cherche d'abord la farine pour une personne.")], sol: M("\\frac{" + g + "}{" + p1 + "} \\cdot " + p2 + " = " + dec((g * p2) / p1)) + " g." };
}
const rate = R.pick([0.92, 0.94, 0.95, 1.05, 1.08]), e = 10 * R.int(2, 30);
return { guide: [GS("1 € = " + dec(rate) + " CHF : pour avoir des euros, on multiplie ou on divise par " + dec(rate) + " ? Calcule " + M(dec(e * rate) + " : " + dec(rate)) + ".", e, M(e) + " euros.")], q: "1 euro vaut " + M(dec(rate)) + " CHF. Combien d'euros obtient-on pour " + M(dec(e * rate)) + " CHF ?", spec: { kind: "value", value: e }, traps: [TRAP(+(e * rate * rate).toFixed(4), "Tu as multiplié par " + dec(rate) + " : ça convertit des euros en francs. Pour passer des francs aux euros, on divise.")], sol: M(dec(e * rate) + " : " + dec(rate) + " = " + e) + " euros." };
},

vitesse(d) {
if (d === 1) {
const v = 10 * R.int(3, 12), t = R.int(2, 5);
return { q: "Une voiture parcourt " + M(v * t) + " km en " + M(t) + " h. Quelle est sa vitesse moyenne (en km/h) ?", spec: { kind: "value", value: v }, sol: M("v = \\frac{" + v * t + "}{" + t + "} = " + v) + " km/h." };
}
if (d === 2) {
const v = R.pick([60, 72, 80, 90, 120]), mins = R.pick([15, 20, 30, 40, 45]), dist = (v * mins) / 60;
return { q: "À " + M(v) + " km/h, combien de minutes faut-il pour parcourir " + M(dec(dist)) + " km ?", spec: { kind: "value", value: mins }, sol: M("t = \\frac{" + dec(dist) + "}{" + v + "} \\text{ h} = " + mins) + " min." };
}
const v = 18 * R.int(1, 7);
return { q: "Convertis " + M(v) + " km/h en m/s.", spec: { kind: "value", value: v / 3.6 }, sol: M(v + " : 3{,}6 = " + dec(v / 3.6)) + " m/s." };
},

echelle(d) {
if (d === 1) {
const k = R.pick([50, 200, 250, 500, 1000]), c = R.int(2, 12);
return { guide: [GS("Longueur réelle en cm : " + M(c + " \\cdot " + k) + " = ?", c * k, M(c * k) + " cm."), GS("En mètres (: 100) ?", (c * k) / 100, M(dec((c * k) / 100)) + " m.")], q: "Sur un plan à l'échelle " + M("1\\,:\\, " + k) + ", un mur mesure " + M(c) + " cm. Quelle est sa longueur réelle, en mètres ?", spec: { kind: "value", value: (c * k) / 100 }, traps: [TRAP(c * k, "C'est la longueur réelle en centimètres ; convertis-la en mètres (1 m = 100 cm)."), TRAP((c * k) / 1000, "1 m = 100 cm (et non 1000) : divise par 100.")], sol: M(c + " \\cdot " + k + " = " + c * k) + " cm, soit " + M(dec((c * k) / 100)) + " m." };
}
if (d === 2) {
const k = R.int(2, 5), A = R.int(2, 12);
return { guide: [GS("Les longueurs sont multipliées par " + k + ". Les aires sont multipliées par " + M(k + "^2") + " = ?", k * k, M(k * k) + "."), GS("Nouvelle aire ?", A * k * k, M(A + " \\cdot " + k * k + " = " + A * k * k) + " cm².")], q: "On agrandit une figure de rapport " + M(k) + ". Son aire était de " + M(A) + " cm². Quelle est sa nouvelle aire (en cm²) ?", spec: { kind: "value", value: A * k * k }, traps: [TRAP(A * k, "Les longueurs sont multipliées par " + k + ", mais les aires par " + k + "² = " + k * k + ".")], sol: "Les aires sont multipliées par " + M(k + "^2 = " + k * k) + " : " + M(A * k * k) + " cm²." };
}
const k = R.int(2, 4), V = R.int(2, 9);
return { guide: [GS("Les volumes sont multipliés par " + M(k + "^3") + " = ?", k ** 3, M(k ** 3) + "."), GS("Volume réel ?", V * k ** 3, M(V + " \\cdot " + k ** 3 + " = " + V * k ** 3) + " dm³.")], q: "Une maquette est " + M(k) + " fois plus petite que l'objet réel. Son volume est de " + M(V) + " dm³. Quel est le volume de l'objet réel (en dm³) ?", spec: { kind: "value", value: V * k ** 3 }, traps: [TRAP(V * k, "Les longueurs sont multipliées par " + k + ", mais les volumes par " + k + "³ = " + k ** 3 + "."), TRAP(V * k * k, k + "², c'est pour les aires. Les volumes sont multipliés par " + k + "³ = " + k ** 3 + ".")], sol: "Les volumes sont multipliés par " + M(k + "^3 = " + k ** 3) + " : " + M(V * k ** 3) + " dm³." };
},

aires(d) {
if (d === 1) {
const b = R.int(3, 15), h = 2 * R.int(2, 8);
return { fig: FIG.triangleFig(b + " cm", h + " cm"), q: "Calcule l'aire d'un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: (b * h) / 2 }, sol: M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm²." };
}
if (d === 2) {
const B = R.int(6, 14), b = R.int(2, B - 2), h = 2 * R.int(2, 6);
return { fig: FIG.trapezoid(B + " cm", b + " cm", h + " cm"), q: "Calcule l'aire d'un trapèze de bases " + M(B) + " cm et " + M(b) + " cm, de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: ((B + b) * h) / 2 }, sol: M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + ((B + b) * h) / 2) + " cm²." };
}
const r = R.int(2, 9);
return { fig: FIG.disk("r = " + r + " cm"), q: "Calcule l'aire d'un disque de rayon " + M(r) + " cm (valeur exacte avec π, ou arrondie au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, sol: M("\\pi \\cdot " + r + "^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
},

pyth(d) {
const tr = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]]), k = R.int(1, 3);
const [a, b, c] = tr.map((v) => v * k);
if (d === 1) return { fig: FIG.rightTriangle([a + " cm", b + " cm", "?"]), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Calcule l'hypoténuse (en cm).", spec: { kind: "value", value: c }, sol: M("\\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + " cm.",
traps: [TRAP(a + b, "On n'additionne pas les côtés : on additionne leurs carrés, puis on prend la racine."), TRAP(c * c, "C'est " + M("c^2") + " : il manque la racine carrée.")],
guide: [GS("Calcule le carré de la première cathète : " + M(a + "^2") + " = ?", a * a, M(a + "^2 = " + a * a) + "."), GS("Le carré de l'autre : " + M(b + "^2") + " = ?", b * b, M(b + "^2 = " + b * b) + "."), GS("Pythagore : " + M("c^2 = " + a * a + " + " + b * b) + ". Combien vaut " + M("c^2") + " ?", c * c, M("c^2 = " + c * c) + "."), GS("Il reste la racine carrée : " + M("c = \\sqrt{" + c * c + "}") + " = ?", c, M("c = " + c) + " cm.")] };
if (d === 2) return { fig: FIG.rightTriangle([a + " cm", "?", c + " cm"]), q: "Dans un triangle rectangle, l'hypoténuse mesure " + M(c) + " cm et une cathète " + M(a) + " cm. Calcule l'autre cathète (en cm).", spec: { kind: "value", value: b }, sol: M("\\sqrt{" + c + "^2 - " + a + "^2} = \\sqrt{" + b * b + "} = " + b) + " cm.",
traps: [TRAP(Math.sqrt(c * c + a * a), "Pour une cathète, on soustrait : " + M("b^2 = c^2 - a^2") + " (l'hypoténuse est le plus grand côté)."), TRAP(b * b, "C'est " + M("b^2") + " : il manque la racine carrée."), TRAP(c - a, "On ne soustrait pas les côtés : on soustrait leurs carrés.")],
guide: [GS("L'hypoténuse au carré : " + M(c + "^2") + " = ?", c * c, M(c + "^2 = " + c * c) + "."), GS("La cathète connue au carré : " + M(a + "^2") + " = ?", a * a, M(a + "^2 = " + a * a) + "."), GS("Pour une cathète, on soustrait : " + M(c * c + " - " + a * a) + " = ?", b * b, M("b^2 = " + b * b) + "."), GS("Racine carrée : " + M("b = \\sqrt{" + b * b + "}") + " = ?", b, M("b = " + b) + " cm.")] };
const s = R.int(2, 9);
return { fig: FIG.square(s + " cm"), q: "Calcule la diagonale d'un carré de côté " + M(s) + " cm (valeur exacte, ou arrondie au centième).", spec: { kind: "value", value: s * Math.SQRT2, round: 0.01, exactOk: true }, sol: M("\\sqrt{" + s + "^2 + " + s + "^2} = " + s + "\\sqrt{2} \\approx " + dec((s * Math.SQRT2).toFixed(2))) + " cm." };
},

vol(d) {
if (d === 1) {
const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9);
return { fig: FIG.box(a + " cm", b + " cm", c + " cm"), q: "Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", spec: { kind: "value", value: a * b * c }, sol: M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³." };
}
if (d === 2) {
const c = R.int(2, 9), h = 3 * R.int(1, 5);
return { fig: FIG.pyramid(c + " cm", "h = " + h), q: "Calcule le volume d'une pyramide à base carrée de côté " + M(c) + " cm et de hauteur " + M(h) + " cm (en cm³).", spec: { kind: "value", value: (c * c * h) / 3 }, sol: M("\\frac{" + c + "^2 \\cdot " + h + "}{3} = " + (c * c * h) / 3) + " cm³." };
}
const r = R.int(1, 6), h = 3 * R.int(1, 4);
return { fig: FIG.cone("r = " + r, "h = " + h), q: "Calcule le volume d'un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou arrondie au centième).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01, exactOk: true }, sol: M("\\frac{\\pi \\cdot " + r + "^2 \\cdot " + h + "}{3} = " + (r * r * h) / 3 + "\\pi \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
},

thales(d) {
const k = R.pick([2, 3, 4]), ad = R.int(2, 6), ae = R.int(2, 6), de = R.int(2, 7);
const ab = ad * k, ac = ae * k, bc = de * k;
if (d === 1) return { fig: FIG.thales([[95, 96, "?"], [165, 168, String(bc)]]), q: "Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On sait que " + M("AD = " + ad) + ", " + M("AB = " + ab) + " et " + M("BC = " + bc) + ". Calcule " + M("DE") + ".", spec: { kind: "value", value: de }, sol: M("\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{" + ad + "}{" + ab + "}") + ", donc " + M("DE = " + bc + " \\cdot \\frac{" + ad + "}{" + ab + "} = " + de) + "." };
if (d === 2) return { fig: FIG.thales([[110, 52, String(ad)], [80, 124, String(ab - ad)], [205, 52, String(ae)]]), q: "Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On sait que " + M("AD = " + ad) + ", " + M("DB = " + (ab - ad)) + " et " + M("AE = " + ae) + ". Calcule " + M("AC") + ".", spec: { kind: "value", value: ac }, sol: M("AB = AD + DB = " + ab) + " ; Thalès : " + M("\\frac{AE}{AC} = \\frac{AD}{AB}") + ", donc " + M("AC = " + ae + " \\cdot \\frac{" + ab + "}{" + ad + "} = " + ac) + "." };
const b = R.pick([1, 1.2, 1.5, 2]), o = R.pick([1.5, 2, 2.5]), O = R.int(4, 12) * o;
return { fig: GF.shadows(b, o, O, { h: decTxt(b) + " m", s: decTxt(o) + " m", S: decTxt(O) + " m", H: "?" }), q: "Un bâton vertical de " + M(dec(b)) + " m a une ombre de " + M(dec(o)) + " m. Au même moment, l'ombre d'un arbre mesure " + M(dec(O)) + " m. Quelle est la hauteur de l'arbre (en m) ?", spec: { kind: "value", value: (b * O) / o }, sol: M("h = " + dec(b) + " \\cdot \\frac{" + dec(O) + "}{" + dec(o) + "} = " + dec((b * O) / o)) + " m." };
},

affine(d) {
const a = R.nz(-5, 5), b = R.nz(-9, 9);
if (d === 1) {
const x = R.nz(-6, 6);
return { q: "Soit " + M("f(x) = " + poly([a, b])) + ". Calcule " + M("f(" + x + ")") + ".", spec: { kind: "value", value: a * x + b }, sol: M("f(" + x + ") = " + a + " \\cdot " + par(x) + (b < 0 ? " - " + -b : " + " + b) + " = " + (a * x + b)) };
}
if (d === 2) {
const x1 = R.int(-4, 1), x2 = x1 + R.int(1, 4);
return { fig: FIG.lineGraph(a, b, [[x1, a * x1 + b, "A"], [x2, a * x2 + b, "B"]]), q: "Une droite passe par " + M("A(" + x1 + " ; " + (a * x1 + b) + ")") + " et " + M("B(" + x2 + " ; " + (a * x2 + b) + ")") + ". Calcule sa pente.", spec: { kind: "value", value: a }, sol: M("\\frac{" + (a * x2 + b) + " - " + par(a * x1 + b) + "}{" + x2 + " - " + par(x1) + "} = " + a) };
}
const x = R.nz(-6, 6), y = a * x + b;
return { q: "Soit " + M("f(x) = " + poly([a, b])) + ". Pour quelle valeur de " + M("x") + " a-t-on " + M("f(x) = " + y) + " ?", spec: { kind: "value", value: x }, sol: M(poly([a, b]) + " = " + y + " \\iff x = " + x) };
},
};


Object.assign(GEN, {
eq3(d) {
if (d === 1) {
const k = R.int(1, 9);
return { q: "Résous : " + M("x^3 - " + k * k + "x = 0") + ". Sépare les solutions par « ; ».", spec: { kind: "set", values: [0, k, -k] }, sol: M("x(x^2 - " + k * k + ") = x(x - " + k + ")(x + " + k + ") = 0") + " : " + M("S = \\{-" + k + " ; 0 ; " + k + "\\}") };
}
if (d === 2) {
const b = R.nz(-9, 9);
return { q: "Résous : " + M("x^3 " + (b < 0 ? "- " + -b : "+ " + b) + "x^2 = 0") + ".", spec: { kind: "set", values: [0, -b] }, sol: M("x^2(x " + (b < 0 ? "- " + -b : "+ " + b) + ") = 0") + " : " + M("S = \\{0 ; " + -b + "\\}") + " (0 est une solution double)." };
}
const a = R.nz(-5, 5), b = R.int(1, 6);
if (a === b || a === -b) return GEN.eq3(3);
return { q: "Résous : " + M("(x " + (a < 0 ? "+ " + -a : "- " + a) + ")(x^2 - " + b * b + ") = 0") + ".", spec: { kind: "set", values: [a, b, -b] }, sol: M("(x " + (a < 0 ? "+ " + -a : "- " + a) + ")(x - " + b + ")(x + " + b + ") = 0") + " : " + M("S = \\{" + [a, b, -b].sort((u, v) => u - v).join(" ; ") + "\\}") };
},

eq2disc(d) {
if (d === 1) {
const p = R.nz(-8, 8), q = R.nz(-8, 8), b = -(p + q), c = p * q;
return { q: "Résous : " + M(poly([1, b, c]) + " = 0") + ".", spec: { kind: "set", values: [...new Set([p, q])] }, sol: M("\\Delta = " + par(b) + "^2 - 4 \\cdot " + par(c) + " = " + (b * b - 4 * c)) + " ; " + M("x = \\frac{" + -b + " \\pm " + Math.abs(p - q) + "}{2}") + " : " + (p === q ? "discriminant nul, une seule solution : " : "") + M("S = \\{" + [...new Set([p, q])].sort((u, v) => u - v).join(" ; ") + "\\}") };
}
if (d === 2) {
if (R.rand() < 0.3) {
const a = R.int(1, 3), b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / (4 * a)) + 1, 9);
return { q: "Résous : " + M(poly([a, b, c]) + " = 0") + ". (S'il n'y a pas de solution, écris « aucune ».)", spec: { kind: "set", values: [] }, sol: M("\\Delta = " + (b * b - 4 * a * c) + " < 0") + " : aucune solution réelle, la parabole ne coupe pas l'axe des x." };
}
const a = R.int(2, 4), p = R.nz(-5, 5), q = R.int(1, 5);

const B = -(a * p + q), C = p * q;
return { q: "Résous : " + M(poly([a, B, C]) + " = 0") + ".", spec: { kind: "set", values: [...new Set([p, q / a])] }, sol: M("\\Delta = " + (B * B - 4 * a * C)) + " ; " + M("x = \\frac{" + -B + " \\pm " + Math.round(Math.sqrt(B * B - 4 * a * C)) + "}{" + 2 * a + "}") + " : " + (p * a === q ? "discriminant nul, une seule solution : " + M("S = \\{" + p + "\\}") : M("S = \\{" + p + " ; " + frac(q, a) + "\\}")) };
}
let b, c, D;
do { b = R.int(-6, 6); c = R.int(-6, 4); D = b * b - 4 * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
return { q: "Résous : " + M(poly([1, b, c]) + " = 0") + " (valeurs exactes, par exemple " + M("(3 + \\sqrt{5})/2") + ").", spec: { kind: "set", values: [(-b + Math.sqrt(D)) / 2, (-b - Math.sqrt(D)) / 2] }, sol: M("\\Delta = " + D) + " ; " + M("x = \\frac{" + -b + " \\pm \\sqrt{" + D + "}}{2}") };
},

sys2(d) {
const x = R.nz(-6, 8), y = R.nz(-6, 8);
if (d === 1) return { q: "Résous le système " + M("\\begin{cases} x + y = " + (x + y) + " \\\\ x - y = " + (x - y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "En additionnant : " + M("2x = " + 2 * x) + ", donc " + M("x = " + x) + " et " + M("y = " + y) + "." };
if (d === 2) {
let a, b, c, e; do { a = R.nz(-5, 5); b = R.nz(-5, 5); c = R.nz(-5, 5); e = R.nz(-5, 5); } while (a * e - b * c === 0);
return { q: "Résous le système " + M("\\begin{cases} " + poly([a, 0]).replace("x", "x") + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "y = " + (a * x + b * y) + " \\\\ " + poly([c, 0]) + (e < 0 ? " - " + (e === -1 ? "" : -e) : " + " + (e === 1 ? "" : e)) + "y = " + (c * x + e * y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "Par combinaison ou substitution : " + M("(x ; y) = (" + x + " ; " + y + ")") + "." };
}
const pa = R.int(12, 20), pe = R.int(5, 10), na = R.int(2, 6), ne = R.int(2, 6), nb = R.int(1, 5), nf = R.int(1, 5);
if (na * nf === nb * ne) return GEN.sys2(3);
return { q: M(na) + " billets adultes et " + M(ne) + " billets enfants coûtent " + M(na * pa + ne * pe) + " CHF ; " + M(nb) + " adultes et " + M(nf) + " enfants coûtent " + M(nb * pa + nf * pe) + " CHF. Prix d'un billet adulte et d'un billet enfant ? Réponds « adulte ; enfant ».", spec: { kind: "pair", values: [pa, pe] }, sol: M("\\begin{cases} " + na + "a + " + ne + "e = " + (na * pa + ne * pe) + " \\\\ " + nb + "a + " + nf + "e = " + (nb * pa + nf * pe) + " \\end{cases}") + " : " + M("a = " + pa) + " CHF, " + M("e = " + pe) + " CHF." };
},

fimg(d) {
if (d === 1) {
const b = R.nz(-5, 5), c = R.nz(-6, 6), x = R.nz(-4, 4);
return { q: "Soit " + M("f(x) = " + poly([1, b, c])) + ". Calcule " + M("f(" + x + ")") + ".", spec: { kind: "value", value: x * x + b * x + c }, sol: M(par(x) + "^2 " + (b < 0 ? "- " + -b : "+ " + b) + " \\cdot " + par(x) + (c < 0 ? " - " + -c : " + " + c) + " = " + (x * x + b * x + c)) };
}
if (d === 2) {
const k = R.int(-5, 5), r = R.int(1, 6);
return { q: "Soit " + M("f(x) = \\sqrt{x " + (k < 0 ? "- " + -k : "+ " + k) + "}") + ". Calcule " + M("f(" + (r * r - k) + ")") + ".", spec: { kind: "value", value: r }, sol: M("\\sqrt{" + (r * r - k) + " " + (k < 0 ? "- " + -k : "+ " + k) + "} = \\sqrt{" + r * r + "} = " + r) };
}
const c = R.int(-6, 4), v = R.int(1, 7), y = v * v + c;
return { q: "Soit " + M("f(x) = x^2 " + (c < 0 ? "- " + -c : c > 0 ? "+ " + c : "")) + ". Détermine les préimages de " + M(y) + ".", spec: { kind: "set", values: [v, -v] }, sol: M("x^2 = " + v * v) + " : " + M("x = " + v) + " ou " + M("x = -" + v) + "." };
},

f2(d) {
if (d === 1) {
const p = R.nz(-5, 5), q = R.nz(-5, 5);
return { q: "Quels sont les zéros de " + M("f(x) = (x " + (p < 0 ? "+ " + -p : "- " + p) + ")(x " + (q < 0 ? "+ " + -q : "- " + q) + ")") + " ?", spec: { kind: "set", values: [...new Set([p, q])] }, sol: "Un produit est nul si un facteur est nul : " + M(p) + " et " + M(q) + "." };
}
if (d === 2) {
const h = R.nz(-4, 4), k = R.int(-6, 6);
const b = -2 * h, c = h * h + k;
return { q: "Détermine le sommet de " + M("f(x) = " + poly([1, b, c])) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [h, k] }, sol: M("x_S = -\\frac{b}{2a} = " + h) + " ; " + M("f(" + h + ") = " + k) + " : " + M("S(" + h + " ; " + k + ")") };
}
const a = R.pick([-2, -1, 2, 3]), b = R.nz(-6, 6), c = R.int(-5, 5);
const xs = -b / (2 * a), ys = a * xs * xs + b * xs + c;
return { q: "Détermine le sommet de " + M("f(x) = " + poly([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [xs, ys] }, sol: M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + frac(-b, 2 * a)) + " ; " + M("y_S = f(x_S) = " + frac(Math.round(ys * 4 * a * a), 4 * a * a)) };
},

inter(d) {
if (d === 1) {
const p = R.int(-3, 0), q = R.int(1, 4);

return { fig: FIG.plot([{ f: (x) => x * x }, { f: (x) => (p + q) * x - p * q }], [], { xr: [Math.min(p, -1) - 2, Math.max(q, 1) + 2], yr: [-2, Math.max(p * p, q * q, 1) + 2], grid: false, ticks: false, minH: 170, maxH: 260, label: "parabole et droite" }), q: "Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + poly([p + q, -p * q])) + " se coupent-ils ?", spec: { kind: "set", values: [...new Set([p, q])] }, sol: M("x^2 = " + poly([p + q, -p * q]) + " \\iff " + poly([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." };
}

const p = R.nz(-4, 3), q = p + R.int(1, 5), m = R.nz(-3, 3), c = R.int(-5, 5);
const B = m - (p + q), k = c - p * q;
return { q: "Détermine les abscisses des points d'intersection de " + M("f(x) = " + poly([1, B, c])) + " et " + M("g(x) = " + poly([m, k])) + ".", spec: { kind: "set", values: [p, q] }, sol: M("f(x) = g(x) \\iff " + poly([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." };
},

angles(d) {
const ins = R.int(15, 80);
if (d === 1) return { fig: FIG.circleAngles("?", ins + "°"), q: "Dans un cercle de centre " + M("O") + ", l'angle inscrit " + M("\\widehat{ACB}") + " mesure " + M(ins + "°") + ". Que mesure l'angle au centre " + M("\\widehat{AOB}") + " (en degrés) ?", spec: { kind: "value", value: 2 * ins }, sol: "L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc : " + M(2 * ins + "°") + "." };
if (d === 2) return { fig: FIG.circleAngles(2 * ins + "°", "?"), q: "L'angle au centre " + M("\\widehat{AOB}") + " mesure " + M(2 * ins + "°") + ". Que mesure l'angle inscrit " + M("\\widehat{ACB}") + " ?", spec: { kind: "value", value: ins }, sol: M(2 * ins + "° : 2 = " + ins + "°") };
const a = R.int(20, 70);
return { fig: GF.diam(2 * a, { lA: a + "°", lB: "?" }), q: M("[AB]") + " est un diamètre d'un cercle et " + M("C") + " un point du cercle. Si " + M("\\widehat{CAB} = " + a + "°") + ", que mesure " + M("\\widehat{CBA}") + " ?", spec: { kind: "value", value: 90 - a }, sol: "Un angle inscrit dans un demi-cercle est droit : " + M("\\widehat{ACB} = 90°") + ", donc " + M("180° - 90° - " + a + "° = " + (90 - a) + "°") + "." };
},

euclide(d) {
const p = R.int(1, 9), q = R.int(1, 9), h2 = p * q;
if (d === 1) {
const pp = R.pick([1, 2, 3, 4]), qq = R.pick([4, 9, 16, 1]) * pp;
return { fig: FIG.trigTriangle(["p = " + pp + " ; q = " + qq, "", "h = ?"], ""), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en " + M("p = " + pp) + " et " + M("q = " + qq) + ". Calcule la hauteur " + M("h") + ".", spec: { kind: "value", value: Math.sqrt(pp * qq) }, sol: M("h^2 = p \\cdot q = " + pp * qq) + ", donc " + M("h = " + dec(Math.sqrt(pp * qq))) + "." };
}
if (d === 2) return { q: "Dans un triangle rectangle d'hypoténuse " + M("c = " + (p + q)) + ", la projection d'une cathète " + M("a") + " sur l'hypoténuse mesure " + M(p) + ". Calcule " + M("a") + " (valeur exacte ou au centième).", spec: { kind: "value", value: Math.sqrt(p * (p + q)), round: 0.01, exactOk: true }, sol: "Euclide : " + M("a^2 = " + p + " \\cdot " + (p + q) + " = " + p * (p + q)) + ", donc " + M("a = \\sqrt{" + p * (p + q) + "} \\approx " + dec(Math.sqrt(p * (p + q)).toFixed(2))) + "." };
return { fig: GF.altitude(p, q, { lp: p + " cm", lq: "?", lh: "h = √" + h2 }), q: "Dans un triangle rectangle, la hauteur sur l'hypoténuse mesure " + M("h = \\sqrt{" + h2 + "}") + " et découpe l'hypoténuse en deux segments dont l'un mesure " + M(p) + ". Que mesure l'autre ?", spec: { kind: "value", value: q }, sol: M("h^2 = p \\cdot q") + " : " + M(h2 + " = " + p + " \\cdot q") + ", donc " + M("q = " + q) + "." };
},

trigo(d) {
const a = R.int(20, 70), hyp = R.int(4, 15);
if (d === 1) return { fig: FIG.trigTriangle(["", "?", hyp + " cm"], a + "°"), q: "Dans un triangle rectangle, l'hypoténuse mesure " + M(hyp) + " cm et un angle aigu " + M(a + "°") + ". Calcule le côté opposé à cet angle, au centième.", spec: { kind: "value", value: hyp * Math.sin((a * Math.PI) / 180), round: 0.01 }, sol: M("\\text{opposé} = " + hyp + " \\cdot \\sin " + a + "° \\approx " + dec((hyp * Math.sin((a * Math.PI) / 180)).toFixed(2))) + " cm.",
traps: [TRAP(hyp * Math.cos((a * Math.PI) / 180), "Tu as utilisé le cosinus. Le côté opposé à l'angle va avec le sinus : " + M("\\sin = \\frac{\\text{opposé}}{\\text{hypoténuse}}") + "."), TRAP(hyp * Math.tan((a * Math.PI) / 180), "La tangente utilise les deux cathètes ; ici on connaît l'hypoténuse : c'est le sinus."), TRAP(hyp * Math.sin(a), "Ta calculatrice est en radians : passe-la en degrés (DEG).")],
guide: [GS("On connaît l'hypoténuse et on cherche l'opposé : c'est le sinus. Calcule " + M("\\sin " + a + "°") + " (au millième).", Math.sin((a * Math.PI) / 180), M("\\sin " + a + "° \\approx " + dec(Math.sin((a * Math.PI) / 180).toFixed(3))) + " (calculatrice en degrés).", 0.001), GS("Opposé = hypoténuse " + M("\\cdot \\sin " + a + "°") + " : " + M(hyp + " \\cdot \\sin " + a + "°") + " = ? (au centième)", hyp * Math.sin((a * Math.PI) / 180), M(hyp + " \\cdot \\sin " + a + "° \\approx " + dec((hyp * Math.sin((a * Math.PI) / 180)).toFixed(2))) + " cm.", 0.01)] };
if (d === 2) {
const o = R.int(3, 12), ad = R.int(3, 12), ang = (Math.atan(o / ad) * 180) / Math.PI;
return { fig: FIG.trigTriangle([ad + " cm", o + " cm", ""], "α ?"), q: "Les cathètes d'un triangle rectangle mesurent " + M(o) + " cm (opposée à " + M("\\alpha") + ") et " + M(ad) + " cm (adjacente). Calcule " + M("\\alpha") + " en degrés, au centième.", spec: { kind: "value", value: ang, round: 0.01 }, sol: M("\\tan \\alpha = \\frac{" + o + "}{" + ad + "}") + ", " + M("\\alpha \\approx " + dec(ang.toFixed(2)) + "°") };
}
const dist = R.int(10, 60);
return { fig: FIG.trigTriangle([dist + " m", "?", ""], a + "°"), q: "À " + M(dist) + " m du pied d'un immeuble, on voit son sommet sous un angle de " + M(a + "°") + ". Quelle est sa hauteur, au centième ?", spec: { kind: "value", value: dist * Math.tan((a * Math.PI) / 180), round: 0.01 }, sol: M("h = " + dist + " \\cdot \\tan " + a + "° \\approx " + dec((dist * Math.tan((a * Math.PI) / 180)).toFixed(2))) + " m." };
},
});


const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180;
Object.assign(GEN, {
cart(d) {
const xa = R.int(-5, 3), ya = R.int(-4, 4);
if (d === 1) {
const tr = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), sx = R.sign(), sy = R.sign();
const xb = xa + sx * tr[0], yb = ya + sy * tr[1];
return { fig: FIG.lineGraph(null, 0, [[xa, ya, "A"], [xb, yb, "B"]], { poly: true, label: "segment AB" }), guide: [GS("Écart horizontal " + M("x_B - x_A") + " ?", xb - xa, M(xb + " - " + par(xa) + " = " + (xb - xa)) + "."), GS("Écart vertical " + M("y_B - y_A") + " ?", yb - ya, M(yb + " - " + par(ya) + " = " + (yb - ya)) + "."), GS("Pythagore : " + M(par(xb - xa) + "^2 + " + par(yb - ya) + "^2") + " = ?", tr[2] ** 2, M(tr[0] ** 2 + " + " + tr[1] ** 2 + " = " + tr[2] ** 2) + "."), GS("Distance = la racine ?", tr[2], M("\\sqrt{" + tr[2] ** 2 + "} = " + tr[2]) + ".")], q: "Calcule la distance entre " + M("A(" + xa + " ; " + ya + ")") + " et " + M("B(" + xb + " ; " + yb + ")") + ".", spec: { kind: "value", value: tr[2] }, traps: [TRAP(tr[0] + tr[1], "La distance n'est pas la somme des écarts : on utilise Pythagore, " + M("\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}") + "."), TRAP(tr[2] ** 2, "C'est le carré de la distance : prends la racine.")], sol: M("\\sqrt{" + par(xb - xa) + "^2 + " + par(yb - ya) + "^2} = \\sqrt{" + tr[2] ** 2 + "} = " + tr[2]) };
}
if (d === 2) {
const xb = xa + 2 * R.nz(-3, 3), yb = ya + 2 * R.nz(-3, 3);
return { guide: [GS("Abscisse du milieu : moyenne " + M("\\frac{" + xa + " + " + par(xb) + "}{2}") + " = ?", (xa + xb) / 2, M((xa + xb) / 2) + "."), GS("Ordonnée : " + M("\\frac{" + ya + " + " + par(yb) + "}{2}") + " = ?", (ya + yb) / 2, M((ya + yb) / 2) + "."), { ask: "Milieu ? Réponds « x ; y ».", spec: { kind: "pair", values: [(xa + xb) / 2, (ya + yb) / 2] }, sol: M("(" + (xa + xb) / 2 + " ; " + (ya + yb) / 2 + ")") + "." }], q: "Donne les coordonnées du milieu de " + M("[AB]") + " avec " + M("A(" + xa + " ; " + ya + ")") + " et " + M("B(" + xb + " ; " + yb + ")") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [(xa + xb) / 2, (ya + yb) / 2] }, sol: M("M\\left(\\frac{" + xa + " + " + par(xb) + "}{2} ; \\frac{" + ya + " + " + par(yb) + "}{2}\\right) = (" + (xa + xb) / 2 + " ; " + (ya + yb) / 2 + ")") };
}
const m = R.nz(-3, 3), hh = R.nz(-5, 5), x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3);
return { fig: FIG.lineGraph(m, hh, [[x1, m * x1 + hh, "A"], [x2, m * x2 + hh, "B"]]), guide: [GS("Pente : " + M("\\frac{" + (m * x2 + hh) + " - " + par(m * x1 + hh) + "}{" + x2 + " - " + par(x1) + "}") + " = ?", m, M(m) + "."), GS("Ordonnée à l'origine : y = " + m + "x + h passe par A ; " + M("h = " + (m * x1 + hh) + " - " + par(m) + " \\cdot " + par(x1)) + " = ?", hh, M(hh) + "."), { ask: "Équation de la droite (« y = … ») ?", spec: { kind: "expr", expr: m + "x+(" + hh + ")" }, sol: M("y = " + poly([m, hh])) + "." }], q: "Donne l'équation de la droite passant par " + M("A(" + x1 + " ; " + (m * x1 + hh) + ")") + " et " + M("B(" + x2 + " ; " + (m * x2 + hh) + ")") + " (par exemple « y = 2x + 1 »).", spec: { kind: "expr", expr: m + "x+(" + hh + ")" }, sol: "Pente " + M("\\frac{" + (m * x2 + hh) + " - " + par(m * x1 + hh) + "}{" + x2 + " - " + par(x1) + "} = " + m) + ", puis " + M("y = " + poly([m, hh])) + "." };
},

recip(d) {
const a = R.nz(-4, 5), b = R.nz(-6, 6);
if (d === 1) {
const x = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), y = a * x + b;
return { guide: [GS("On cherche x tel que " + M(poly([a, b]) + " = " + y) + ". D'abord " + M(y + " - " + par(b)) + " = ?", y - b, M(y - b) + "."), GS("Puis divise par " + a + " : x = ?", x, M("x = " + x) + ".")], q: "Soit " + M("f(x) = " + poly([a, b])) + ". Calcule " + M("f^{-1}(" + y + ")") + ".", spec: { kind: "value", value: x }, traps: [TRAP(a * y + b, "Tu as calculé " + M("f(" + y + ")") + ". " + M("f^{-1}(" + y + ")") + " est le nombre dont l'image est " + M(y) + "."), TRAP((y + b) / a, "Attention au signe : pour isoler x, on " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + ", puis on divise par " + M(a) + ".")], sol: "On cherche " + M("x") + " tel que " + M(poly([a, b]) + " = " + y) + " : " + M("x = " + x) + "." };
}
if (d === 2) {
const c = R.nz(-3, 3), x = R.nz(-3, 3);
return { guide: [GS("D'abord " + M("g(" + x + ")") + " = ?", x * x + c, M(x * x + c) + "."), GS("Puis " + M("f(" + (x * x + c) + ")") + " = ?", a * (x * x + c) + b, M(a * (x * x + c) + b) + ".")], q: "Soit " + M("f(x) = " + poly([a, b])) + " et " + M("g(x) = x^2 " + (c < 0 ? "- " + -c : "+ " + c)) + ". Calcule " + M("(f \\circ g)(" + x + ")") + ".", spec: { kind: "value", value: a * (x * x + c) + b }, traps: [TRAP((a * x + b) ** 2 + c, "Ça, c'est " + M("(g \\circ f)(" + x + ")") + ". Pour " + M("f \\circ g") + ", on applique d'abord " + M("g") + ", puis " + M("f") + ".")], sol: M("g(" + x + ") = " + (x * x + c)) + ", puis " + M("f(" + (x * x + c) + ") = " + (a * (x * x + c) + b)) + "." };
}
return { guide: [GS("On pose " + M("y = " + poly([a, b])) + " et on isole x : " + M("x = \\frac{y - (" + b + ")}{?}") + " : dénominateur ?", a, M(a) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " ?", spec: { kind: "expr", expr: "(x-(" + b + "))/(" + a + ")" }, sol: M("f^{-1}(x) = \\frac{x " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + "." }], q: "Soit " + M("f(x) = " + poly([a, b])) + ". Donne l'expression de " + M("f^{-1}(x)") + ".", spec: { kind: "expr", expr: "(x-(" + b + "))/(" + a + ")" }, sol: M("y = " + poly([a, b]) + " \\iff x = \\frac{y " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + ", donc " + M("f^{-1}(x) = \\frac{x " + (b < 0 ? "+ " + -b : "- " + b) + "}{" + a + "}") + "." };
},

sinlaw(d) {
if (d === 1) {
const a = R.int(5, 15), al = R.int(30, 70), be = R.int(30, 70);
const b = (a * Math.sin(rad(be))) / Math.sin(rad(al));
return { fig: FIG.anyTriangle(["a = " + a, "b = ?", "", "α = " + al + "°, β = " + be + "°", "A"]), q: "Dans le triangle " + M("ABC") + ", " + M("a = " + a) + " (côté opposé à " + M("\\alpha") + "), " + M("\\alpha = " + al + "°") + " et " + M("\\beta = " + be + "°") + ". Calcule " + M("b") + " (côté opposé à " + M("\\beta") + ") au centième.", spec: { kind: "value", value: b, round: 0.01 }, sol: "Théorème du sinus : " + M("b = \\frac{" + a + " \\sin " + be + "°}{\\sin " + al + "°} \\approx " + dec(b.toFixed(2))) };
}
const a = R.int(4, 12), b = R.int(4, 12), g = R.int(35, 120);
const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad(g)));
if (d === 2) return { fig: FIG.anyTriangle(["a = " + a, "b = " + b, "c = ?", "γ = " + g + "°", "C"]), q: "Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("\\gamma = " + g + "°") + ". Calcule " + M("c") + " au centième.", spec: { kind: "value", value: c, round: 0.01 }, sol: "Théorème du cosinus : " + M("c^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cos " + g + "°") + ", " + M("c \\approx " + dec(c.toFixed(2))) };
const A = R.int(4, 9), B = R.int(4, 9), C = R.int(Math.abs(A - B) + 1, A + B - 1);
const gam = deg(Math.acos((A * A + B * B - C * C) / (2 * A * B)));
return { fig: FIG.anyTriangle(["a = " + A, "b = " + B, "c = " + C, "γ = ?", "C"]), q: "Un triangle a pour côtés " + M("a = " + A) + ", " + M("b = " + B) + " et " + M("c = " + C) + ". Calcule l'angle " + M("\\gamma") + " (opposé à " + M("c") + ") en degrés, au centième.", spec: { kind: "value", value: gam, round: 0.01 }, sol: M("\\cos\\gamma = \\frac{" + A * A + " + " + B * B + " - " + C * C + "}{2 \\cdot " + A + " \\cdot " + B + "}") + ", " + M("\\gamma \\approx " + dec(gam.toFixed(2)) + "°") };
},

expo(d) {
if (d === 1) {

const b = R.pick([2, 3, 5]), n = R.int(2, b === 2 ? 6 : 3), f = R.int(0, 3);
if (f === 1) return { guide: [GS(M("\\sqrt{" + b + "}") + " = " + M(b + "^{?}") + " : exposant ?", 0.5, M(b + "^{1/2}") + "."), GS(M(b ** (n - 1)) + " = " + M(b + "^{?}") + " : exposant ?", n - 1, M(b + "^{" + (n - 1) + "}") + "."), GS("Donc x = somme des exposants ?", n - 0.5, M("x = " + frac(2 * n - 1, 2)) + ".")], q: "Résous : " + M(b + "^x = " + (n > 1 ? b ** (n - 1) : "") + "\\sqrt{" + b + "}") + ".", spec: { kind: "value", value: n - 0.5 }, traps: [TRAP(n - 1, "N'oublie pas la racine : " + M("\\sqrt{" + b + "} = " + b + "^{1/2}") + " ajoute " + M("\\frac{1}{2}") + " à l'exposant.")], sol: M("\\sqrt{" + b + "} = " + b + "^{1/2}") + ", donc " + M(b + "^x = " + b + "^{" + (n - 1) + " + 1/2}") + " et " + M("x = " + frac(2 * n - 1, 2)) + "." };
if (f === 2) return { guide: [GS("Le dénominateur " + M(b ** (n - 1) + "\\sqrt{" + b + "}") + " = " + M(b + "^{?}") + " : exposant ?", n - 0.5, M(b + "^{" + frac(2 * n - 1, 2) + "}") + "."), GS("Un inverse change le signe de l'exposant : x = ?", -(n - 0.5), M("x = " + frac(-(2 * n - 1), 2)) + ".")], q: "Résous : " + M(b + "^x = \\frac{1}{" + b ** (n - 1) + "\\sqrt{" + b + "}}") + ".", spec: { kind: "value", value: -(n - 0.5) }, traps: [TRAP(n - 0.5, "Le nombre est une fraction " + M("\\frac{1}{\\ldots}") + " : l'exposant est négatif."), TRAP(-(n - 1), "N'oublie pas la racine : " + M("\\sqrt{" + b + "} = " + b + "^{1/2}") + ".")], sol: M("\\frac{1}{" + b ** (n - 1) + "\\sqrt{" + b + "}} = " + b + "^{-(" + (n - 1) + " + 1/2)}") + ", donc " + M("x = " + frac(-(2 * n - 1), 2)) + "." };
if (f === 3) { const k = 2 * R.int(1, 3) + 1; return { guide: [GS(M(b ** k) + " = " + M(b + "^{?}") + " : exposant ?", k, M(b + "^{" + k + "}") + "."), GS("2x = " + k + " : x = ?", k / 2, M("x = " + frac(k, 2)) + ".")], q: "Résous : " + M(b + "^{2x} = " + b ** k) + ".", spec: { kind: "value", value: k / 2 }, traps: [TRAP(k, "C'est la valeur de " + M("2x") + ". Il reste à diviser par 2."), TRAP(2 * k, "De " + M("2x = " + k) + ", on tire x en divisant par 2, pas en multipliant.")], sol: M(b + "^{2x} = " + b + "^{" + k + "}") + ", donc " + M("2x = " + k) + " et " + M("x = " + frac(k, 2)) + "." }; }
return { guide: [GS(M(b ** n) + " = " + M(b + "^{?}") + " : exposant ?", n, M(b + "^{" + n + "}") + "."), GS("Même base : x = ?", n, M("x = " + n) + ".")], q: "Résous : " + M(b + "^x = " + b ** n) + ".", spec: { kind: "value", value: n }, traps: [TRAP(b ** n / b, "On cherche l'exposant : combien de fois faut-il multiplier " + M(b) + " par lui-même pour obtenir " + M(b ** n) + " ?")], sol: M(b ** n + " = " + b + "^" + n) + ", donc " + M("x = " + n) + "." };
}
if (d === 2) {
const b = R.pick([2, 3]), k = R.nz(-3, 3); let n; do n = R.int(2, b === 2 ? 6 : 5); while (Math.abs(n - k) <= 1);
return { guide: [GS(M(b ** n) + " = " + M(b + "^{?}") + " : exposant ?", n, M(b + "^{" + n + "}") + "."), GS("Donc " + M("x " + (k < 0 ? "- " + -k : "+ " + k) + " = " + n) + " : x = ?", n - k, M("x = " + (n - k)) + ".")], q: "Résous : " + M(b + "^{x " + (k < 0 ? "- " + -k : "+ " + k) + "} = " + b ** n) + ".", spec: { kind: "value", value: n - k }, traps: [TRAP(n + k, "Attention au signe en isolant x : on " + (k < 0 ? "ajoute " + -k : "soustrait " + k) + " des deux côtés."), TRAP(n, "C'est la valeur de l'exposant entier. Il reste à isoler x.")], sol: M("x " + (k < 0 ? "- " + -k : "+ " + k) + " = " + n) + ", donc " + M("x = " + (n - k)) + "." };
}
const C = 1000 * R.int(1, 9), t = R.pick([1, 1.5, 2, 2.5, 3]), n = R.int(3, 12);
const v = C * Math.pow(1 + t / 100, n);
return { guide: [GS("Coefficient multiplicateur par an " + M("1 + " + dec(t) + "\\,\\%") + " = ?", 1 + t / 100, M(dec(1 + t / 100)) + "."), GS("Après " + n + " ans : " + M(C + " \\cdot " + dec(1 + t / 100) + "^{" + n + "}") + " (au centime) ?", v, M(dec(v.toFixed(2))) + " CHF.", 0.01)], q: "Un capital de " + M(C) + " CHF est placé à " + M(dec(t) + "\\,\\%") + " d'intérêt composé par an. Que vaut-il après " + M(n) + " ans (au centime) ?", spec: { kind: "value", value: v, round: 0.01 }, traps: [TRAP(C * (1 + (t * n) / 100), "Ça, ce sont des intérêts simples. Avec des intérêts composés, on multiplie " + n + " fois par " + M(dec(1 + t / 100)) + "."), TRAP(v - C, "C'est l'intérêt gagné. On demande la valeur du capital.")], sol: M(C + " \\cdot " + dec(1 + t / 100) + "^{" + n + "} \\approx " + dec(v.toFixed(2))) + " CHF." };
},

log(d) {
if (d === 1) {
const b = R.pick([2, 3, 10]); let n; do n = R.int(-2, b === 2 ? 6 : 4); while (n === 0 || n === 1);
const x = Math.pow(b, n), xs = n >= 0 ? String(x) : "\\frac{1}{" + b ** -n + "}";
return { guide: [GS(M(b + "^{?} = " + xs) + " : exposant ?", n, M(b + "^{" + n + "} = " + xs) + "."), GS("Donc le logarithme vaut ?", n, M(n) + ".")], q: "Calcule " + M("\\log_{" + b + "} " + xs) + ".", spec: { kind: "value", value: n }, traps: n < 0 ? [TRAP(-n, "Attention au signe : le nombre est plus petit que 1, son logarithme est négatif.")] : [TRAP(x / b, "Le logarithme est un exposant : " + M(b + "^{?} = " + xs) + ".")], sol: M(b + "^{" + n + "} = " + xs) + ", donc " + M("\\log_{" + b + "} " + xs + " = " + n) + "." };
}
if (d === 2) {
const b = R.pick([2, 3, 5]), c = R.pick([7, 10, 15, 20, 50].filter((v) => v !== b));
return { guide: [GS("On prend ln des deux côtés : " + M("x \\cdot \\ln " + b + " = \\ln " + c) + ". " + M("\\ln " + c) + " ≈ ? (au centième)", Math.log(c), M(dec(Math.log(c).toFixed(2))) + ".", 0.01), GS(M("\\ln " + b) + " ≈ ?", Math.log(b), M(dec(Math.log(b).toFixed(2))) + ".", 0.01), GS("x = quotient (au centième) ?", Math.log(c) / Math.log(b), M(dec((Math.log(c) / Math.log(b)).toFixed(2))) + ".", 0.01)], q: "Résous " + M(b + "^x = " + c) + " (valeur exacte avec ln, ou au centième).", spec: { kind: "value", value: Math.log(c) / Math.log(b), round: 0.01, exactOk: true }, traps: [TRAP(c / b, "On ne divise pas " + M(c) + " par " + M(b) + " : on prend le logarithme des deux membres, " + M("x = \\frac{\\ln " + c + "}{\\ln " + b + "}") + "."), TRAP(Math.log(b) / Math.log(c), "Tu as inversé le quotient : " + M("x = \\frac{\\ln " + c + "}{\\ln " + b + "}") + ".")], sol: M("x = \\frac{\\ln " + c + "}{\\ln " + b + "} \\approx " + dec((Math.log(c) / Math.log(b)).toFixed(2))) };
}
const a = R.pick([2, 4, 5, 20, 25]), b2 = 100 / a * R.pick([1, 10]);
return { guide: [GS("Somme de log = log du produit : " + M(a + " \\cdot " + b2) + " = ?", a * b2, M(a * b2) + "."), GS(M("\\log " + a * b2) + " = ? (puissance de 10)", Math.log10(a * b2), M(Math.round(Math.log10(a * b2))) + ".")], q: "Calcule sans calculatrice : " + M("\\log " + a + " + \\log " + b2) + ".", spec: { kind: "value", value: Math.log10(a * b2) }, traps: [TRAP(a * b2, "C'est le produit " + M(a + " \\cdot " + b2) + ". Il reste à prendre son logarithme."), TRAP(Math.log10(a + b2), "Attention : " + M("\\log a + \\log b = \\log(a \\cdot b)") + ", pas " + M("\\log(a + b)") + ".")], sol: M("\\log(" + a + " \\cdot " + b2 + ") = \\log " + a * b2 + " = " + Math.round(Math.log10(a * b2))) + "." };
},

absval(d) {
const a = R.nz(-6, 6), b = R.int(1, 8);
if (d === 1) return { q: "Résous : " + M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| = " + b) + ".", spec: { kind: "set", values: [a - b, a + b] }, sol: M("x " + (a < 0 ? "+ " + -a : "- " + a) + " = " + b) + " ou " + M("= -" + b) + " : " + M("x = " + (a + b)) + " ou " + M("x = " + (a - b)) + "." };
if (d === 2) {
const k = R.pick([2, 3]), c = R.nz(-6, 6);
return { q: "Résous : " + M("|" + k + "x " + (c < 0 ? "- " + -c : "+ " + c) + "| = " + b) + ".", spec: { kind: "set", values: [(b - c) / k, (-b - c) / k] }, sol: M(k + "x " + (c < 0 ? "- " + -c : "+ " + c) + " = \\pm " + b) + " : " + M("x = " + frac(b - c, k)) + " ou " + M("x = " + frac(-b - c, k)) + "." };
}

const absT = (r) => "|x" + (r < 0 ? " + " + -r : " - " + r) + "|", kind3 = R.pick(["iso", "iso", "deux", "imp"]);
if (kind3 === "iso") { const c = b + R.int(1, 6), k = R.pick([1, 2, 3]), r = c - b; if ((r % k) !== 0 && k > 1) return GEN.absval(3);
return { q: "Résous : " + M((k === 1 ? "" : k) + absT(a) + " + " + b + " = " + (k === 1 ? c : k * 0 + c)) + ".", spec: { kind: "set", values: [a - r / k, a + r / k] }, sol: "On isole la valeur absolue : " + M((k === 1 ? "" : k) + absT(a) + " = " + r) + (k === 1 ? "" : ", " + M(absT(a) + " = " + r / k)) + ", donc " + M("x = " + (a + r / k)) + " ou " + M("x = " + (a - r / k)) + "." }; }
if (kind3 === "deux") { let e; do e = R.nz(-6, 6); while (e === a || (a + e) % 2 !== 0);
return { q: "Résous : " + M(absT(a) + " = " + absT(e)) + ".", spec: { kind: "set", values: [(a + e) / 2] }, sol: "Les distances de " + M("x") + " à " + M(a) + " et à " + M(e) + " sont égales : " + M("x") + " est le milieu, " + M("x = \\frac{" + a + " + " + par(e) + "}{2} = " + (a + e) / 2) + ". (Ou : " + M(xm(a) + " = -(" + xm(e) + ")") + ".)" }; }
return { q: "Résous : " + M("|x " + (a < 0 ? "+ " + -a : "- " + a) + "| + " + b + " = " + (b > 1 ? R.int(0, b - 1) : 0)) + ". (S'il n'y a pas de solution, écris « aucune ».)", spec: { kind: "set", values: [] }, sol: "Une valeur absolue est positive ou nulle : " + M("|\\ldots| = " + "\\text{un nombre négatif}") + " est impossible. Aucune solution." };
},

ineq(d) {
const x0 = R.nz(-6, 6);
if (d === 1) {
const a = R.int(2, 6), b = R.nz(-9, 9), op = R.pick([">", "<", ">=", "<="]);
const tx = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" }[op];
return { q: "Résous : " + M(poly([a, b]) + " " + tx + " " + (a * x0 + b)) + ". Réponds par exemple « x > 4 » ou « x <= -3 ».", spec: { kind: "ineq", op, value: x0 }, sol: M(a + "x " + tx + " " + a * x0 + " \\iff x " + tx + " " + x0) };
}
const a = -R.int(2, 6), b = R.nz(-9, 9), op = R.pick([">", "<", ">=", "<="]);
const flip = { ">": "<", "<": ">", ">=": "<=", "<=": ">=" }[op];
const tx = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" };
return { q: "Résous : " + M(poly([a, b]) + " " + tx[op] + " " + (a * x0 + b)) + ". Réponds par exemple « x > 4 » ou « x <= -3 ».", spec: { kind: "ineq", op: flip, value: x0 }, sol: M(a + "x " + tx[op] + " " + a * x0) + " ; on divise par " + M(a) + " (négatif) et on retourne le signe : " + M("x " + tx[flip] + " " + x0) + "." };
},

trigcercle(d) {
if (d === 1) {
const dg = R.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300, 360]);
const g = gcd(dg, 180);
return { q: "Convertis " + M(dg + "°") + " en radians (par exemple « π/4 »).", spec: { kind: "value", value: rad(dg) }, sol: M(dg + "° = " + dg + " \\cdot \\frac{\\pi}{180} = " + (dg / g === 1 ? "" : dg / g) + "\\pi" + (180 / g === 1 ? "" : "/" + 180 / g)) };
}
const angles = [[30, "1/2", "√3/2"], [45, "√2/2", "√2/2"], [60, "√3/2", "1/2"], [120, "√3/2", "-1/2"], [135, "√2/2", "-√2/2"], [150, "1/2", "-√3/2"], [210, "-1/2", "-√3/2"], [225, "-√2/2", "-√2/2"], [240, "-√3/2", "-1/2"], [300, "-√3/2", "1/2"], [315, "-√2/2", "√2/2"], [330, "-1/2", "√3/2"]];
const [dg, sn, cs] = R.pick(angles);
if (d === 2) {
const f = R.pick(["sin", "cos"]);
return { fig: FIG.unitCircle(dg), q: "Donne la valeur exacte de " + M("\\" + f + " " + dg + "°") + " (par exemple « √3/2 »).", spec: { kind: "value", value: f === "sin" ? Math.sin(rad(dg)) : Math.cos(rad(dg)) }, sol: M("\\" + f + " " + dg + "° = " + (f === "sin" ? sn : cs).replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " (lis l'" + (f === "sin" ? "ordonnée" : "abscisse") + " du point)." };
}

const [dg3, sn3, cs3] = R.pick(angles.filter((x) => x[0] > 90));
if (R.rand() < 0.4) { const tn = Math.tan(rad(dg3)); return { q: "Donne la valeur exacte de " + M("\\tan " + dg3 + "°") + ".", spec: { kind: "value", value: tn }, sol: M("\\tan " + dg3 + "° = \\frac{\\sin " + dg3 + "°}{\\cos " + dg3 + "°}") + " = " + "(" + sn3 + ") / (" + cs3 + ") = " + M(Math.abs(Math.abs(tn) - 1) < 1e-9 ? String(Math.round(tn)) : (tn < 0 ? "-" : "") + (Math.abs(tn) > 1 ? "\\sqrt{3}" : "\\frac{\\sqrt{3}}{3}")) + "." }; }
return { fig: FIG.unitCircle(dg3, "?"), q: "Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M(dg3 + "°") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [Math.cos(rad(dg3)), Math.sin(rad(dg3))] }, sol: M("(\\cos " + dg3 + "° ; \\sin " + dg3 + "°)") + " = (" + cs3 + " ; " + sn3 + ")" };
return { fig: FIG.unitCircle(dg, "?"), q: "Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M(dg + "°") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [Math.cos(rad(dg)), Math.sin(rad(dg))] }, sol: M("(\\cos " + dg + "° ; \\sin " + dg + "°)") + " = (" + cs + " ; " + sn + ")" };
},

trigeq(d) {
if (d === 1) {
const [v, a] = R.pick([["1/2", 30], ["√2/2", 45], ["√3/2", 60], ["-1/2", 210], ["-√2/2", 225], ["-√3/2", 240]]);
const sols = a < 180 ? [a, 180 - a] : [a, 540 - a];
return { fig: FIG.unitLine("y", (a < 180 ? 1 : -1) * Math.abs(Math.sin(rad(a))), "y = " + v), q: "Résous " + M("\\sin x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + " (en degrés, sépare par « ; »).", spec: { kind: "set", values: sols }, sol: M("x = " + sols[0] + "°") + " ou " + M("x = " + sols[1] + "°") + " (symétrie par rapport à l'axe vertical)." };
}
if (d === 2) {
const [v, a] = R.pick([["1/2", 60], ["√2/2", 45], ["√3/2", 30], ["-1/2", 120], ["-√2/2", 135], ["-√3/2", 150]]);
return { fig: FIG.unitLine("x", Math.cos(rad(a)), "x = " + v), q: "Résous " + M("\\cos x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + " (en degrés).", spec: { kind: "set", values: [a, 360 - a] }, sol: M("x = " + a + "°") + " ou " + M("x = " + (360 - a) + "°") + " (symétrie par rapport à l'axe horizontal)." };
}
const [v, a] = R.pick([["1", 45], ["√3", 60], ["√3/3", 30], ["-1", 135], ["-√3", 120]]);
return { fig: FIG.unitLine("x", 1, "tan"), q: "Résous " + M("\\tan x = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + ".", spec: { kind: "set", values: [a, a + 180] }, sol: M("x = " + a + "°") + " ou " + M("x = " + (a + 180) + "°") + " (la tangente a une période de 180°)." };
},

stats(d) {
const n = d === 2 ? 2 * R.int(3, 4) : R.int(5, 7);
const xs = Array.from({ length: n }, () => R.int(2, 20));
const sum = xs.reduce((a, b) => a + b, 0), mean = sum / n;
if (d === 1) return { q: "Calcule la moyenne de la série : " + M(xs.join(" ; ")) + (Number.isInteger(mean * 100) ? "." : " (arrondie au centième)."), spec: Number.isInteger(mean * 100) ? { kind: "value", value: mean } : { kind: "value", value: mean, round: 0.01 }, sol: M("\\frac{" + sum + "}{" + n + "} = " + frac(sum, n)) + (Number.isInteger(mean) ? "" : " " + M("\\approx " + dec(mean.toFixed(2)))) };
if (d === 2) {
const so = [...xs].sort((a, b) => a - b), med = (so[n / 2 - 1] + so[n / 2]) / 2;
return { q: "Donne la médiane de la série : " + M(xs.join(" ; ")) + ".", spec: { kind: "value", value: med }, sol: "Série triée : " + M(so.join(" ; ")) + " ; médiane " + M("\\frac{" + so[n / 2 - 1] + " + " + so[n / 2] + "}{2} = " + dec(med)) };
}
const sd = Math.sqrt(xs.reduce((a, x) => a + (x - mean) ** 2, 0) / n);
return { q: "Calcule l'écart-type " + M("\\sigma") + " de la série " + M(xs.join(" ; ")) + ", au centième.", spec: { kind: "value", value: sd, round: 0.01 }, sol: "Moyenne " + M(dec(mean.toFixed(2))) + " ; " + M("\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{" + n + "}} \\approx " + dec(sd.toFixed(2))) };
},
});



const r2 = (v) => Math.round(v * 100) / 100;
const PROB = {
f2() {
const p = R.pick([2, 3]), q = R.pick([0.4, 0.6, 0.8, 1]), c = 5 * p * q, b = 5 * (p - q);
const tm = (p - q) / 2, hm = -5 * (tm - p) * (tm + q);
return { fig: FIG.parabola((t) => (-5 * (t - p) * (t + q)) / 3, [], null, false), q: "Une plongeuse saute d'un plongeoir. Sa hauteur au-dessus de l'eau (en m) après " + M("t") + " secondes est " + M("h(t) = -5t^2 + " + dec(b) + "t + " + dec(c)) + ".",
parts: [{ label: "a) Hauteur du plongeoir (m)", spec: { kind: "value", value: c } }, { label: "b) Instant où elle entre dans l'eau (s)", spec: { kind: "value", value: p } }, { label: "c) Hauteur maximale atteinte (m)", spec: { kind: "value", value: hm, round: 0.01, exactOk: true } }],
hints: ["Associe chaque question à un outil : départ → t = 0 ; entrée dans l'eau → h(t) = 0 ; hauteur max → sommet.", "a) h(0). b) Résous −5t² + " + dec(b) + "t + " + dec(c) + " = 0 et garde la solution positive. c) t = −b / 2a, puis h(t)."],
sol: "a) " + M("h(0) = " + dec(c)) + " m. b) " + M("h(t) = -5(t - " + p + ")(t + " + dec(q) + ") = 0") + " : " + M("t = " + p) + " s. c) " + M("t = " + dec(tm)) + " s, " + M("h = " + dec(r2(hm))) + " m." };
},
factor() {
const L = 20 * R.int(2, 6), k = R.int(5, L / 4 - 1);

const enclos = '<svg class="fig" viewBox="0 0 300 150" role="img" aria-label="enclos le long d\'un mur"><line x1="30" y1="28" x2="270" y2="28" class="f-accent" stroke-width="8" stroke-linecap="round"/><text x="150" y="18" class="f-txt" text-anchor="middle" font-size="13" font-weight="700">mur (pas de clôture)</text>'
+ '<polyline points="60,28 60,118 240,118 240,28" fill="none" class="f-line" stroke-width="2.5" stroke-dasharray="7 5"/><text x="150" y="138" class="f-txt" text-anchor="middle" font-size="13">clôture : ' + L + ' − 2x</text><text x="52" y="78" class="f-txt" text-anchor="end" font-size="13">x</text><text x="248" y="78" class="f-txt" font-size="13">x</text></svg>';
return { fig: enclos, q: "Avec " + M(L) + " m de clôture, on entoure un enclos rectangulaire le long d'un mur (le mur forme un côté). On note " + M("x") + " la largeur (perpendiculaire au mur).",
parts: [{ label: "a) Aire (m²) si x = " + k, spec: { kind: "value", value: k * (L - 2 * k) } }, { label: "b) Largeur x qui donne l'aire maximale (m)", spec: { kind: "value", value: L / 4 } }, { label: "c) Aire maximale (m²)", spec: { kind: "value", value: (L / 4) * (L / 2) } }],
hints: ["Exprime l'aire en fonction de x : la longueur vaut " + L + " − 2x. L'aire maximale est au sommet de la parabole.", "A(x) = x(" + L + " − 2x) = −2x² + " + L + "x ; sommet en x = −b / 2a."],
sol: M("A(x) = x(" + L + " - 2x)") + ". a) " + M(k * (L - 2 * k)) + " m². b) " + M("x = \\frac{" + L + "}{4} = " + L / 4) + " m. c) " + M(L / 4 + " \\cdot " + L / 2 + " = " + (L / 4) * (L / 2)) + " m²." };
},
pct() {
const P = 20 * R.int(3, 25), up = R.pick([10, 20, 25, 30, 50]), dn = R.pick([10, 20, 25, 40]);
const p1 = P * (1 + up / 100), p2 = p1 * (1 - dn / 100), glob = (p2 / P - 1) * 100;
return { q: "Un vélo coûte " + M(P) + " CHF. Son prix augmente de " + M(up + "\\,\\%") + ", puis baisse de " + M(dn + "\\,\\%") + " pendant les soldes.",
parts: [{ label: "a) Prix après la hausse (CHF)", spec: { kind: "value", value: p1 } }, { label: "b) Prix soldé (CHF)", spec: { kind: "value", value: p2 } }, { label: "c) Variation globale en % (négative si baisse)", spec: { kind: "value", value: glob, round: 0.01 } }],
hints: ["Les pourcentages successifs se multiplient : on ne les additionne pas.", "Multiplie par " + dec(1 + up / 100) + " puis par " + dec(1 - dn / 100) + " ; variation globale = (prix final / prix initial − 1) · 100."],
sol: "a) " + M(P + " \\cdot " + dec(1 + up / 100) + " = " + dec(p1)) + ". b) " + M(dec(p1) + " \\cdot " + dec(1 - dn / 100) + " = " + dec(r2(p2))) + ". c) " + M(dec(r2(glob)) + "\\,\\%") + " (et non " + (up - dn) + " %)." };
},
pyth() {
const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]).map((v) => v * R.int(2, 5));
return { fig: GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b, a, false).pt("D", 0, a, false).poly(["A", "B", "C", "D"]).side("A", "B", "?").side("B", "C", a + " m").seg("A", "C", { cls: "f-accent", dash: true }).side("A", "C", c + " m", { inside: true }).svg("terrain rectangulaire"), q: "Un terrain rectangulaire a une diagonale de " + M(c) + " m et un côté de " + M(a) + " m.",
parts: [{ label: "a) Autre côté (m)", spec: { kind: "value", value: b } }, { label: "b) Aire du terrain (m²)", spec: { kind: "value", value: a * b } }, { label: "c) Longueur de clôture pour en faire le tour (m)", spec: { kind: "value", value: 2 * (a + b) } }],
hints: ["La diagonale découpe le rectangle en deux triangles rectangles : Pythagore.", "Autre côté = √(" + c + "² − " + a + "²), puis aire = longueur · largeur et périmètre = 2(longueur + largeur)."],
sol: "a) " + M("\\sqrt{" + c * c + " - " + a * a + "} = " + b) + " m. b) " + M(a * b) + " m². c) " + M(2 * (a + b)) + " m." };
},
vol() {
const r = R.int(2, 6), hh = R.int(5, 15), rho = R.pick([2.7, 7.8, 8.9, 0.9]), mat = { 2.7: "aluminium", 7.8: "acier", 8.9: "cuivre", 0.9: "glace" }[rho];
const V = Math.PI * r * r * hh, m = V * rho;
return { fig: FIG.cylinder("r = " + r, "h = " + hh), q: "Une pièce en " + mat + " (" + M("\\rho = " + dec(rho)) + " g/cm³) est un cylindre de rayon " + M(r) + " cm et de hauteur " + M(hh) + " cm.",
parts: [{ label: "a) Volume (cm³, au centième)", spec: { kind: "value", value: V, round: 0.01, exactOk: true } }, { label: "b) Masse (g, au centième)", spec: { kind: "value", value: m, round: 0.01 } }, { label: "c) Nombre de pièces complètes dans 10 kg", spec: { kind: "value", value: Math.floor(10000 / m) } }],
hints: ["Volume du cylindre, puis masse = masse volumique · volume. Attention : 10 kg = 10'000 g.", "V = π · " + r + "² · " + hh + " ; m = " + dec(rho) + " · V ; pièces = partie entière de 10 000 / m."],
sol: "a) " + M(r * r * hh + "\\pi \\approx " + dec(r2(V))) + " cm³. b) " + M("\\approx " + dec(r2(m))) + " g. c) " + M("10\\,000 : " + dec(r2(m)) + " \\approx " + dec(r2(10000 / m))) + ", donc " + M(Math.floor(10000 / m)) + " pièces." };
},
sys2() {
const pa = R.int(12, 20), pe = R.int(5, 10), na = R.int(2, 5), ne = R.int(2, 5), nb = R.int(1, 4), nf = R.int(3, 7);
if (na * nf === nb * ne) return PROB.sys2();
const ga = R.int(2, 6), ge = R.int(10, 25);
return { q: "Au musée, " + M(na) + " adultes et " + M(ne) + " enfants paient " + M(na * pa + ne * pe) + " CHF ; " + M(nb) + " adultes et " + M(nf) + " enfants paient " + M(nb * pa + nf * pe) + " CHF.",
parts: [{ label: "a) Prix d'un billet adulte (CHF)", spec: { kind: "value", value: pa } }, { label: "b) Prix d'un billet enfant (CHF)", spec: { kind: "value", value: pe } }, { label: "c) Prix pour une classe : " + ga + " adultes et " + ge + " enfants (CHF)", spec: { kind: "value", value: ga * pa + ge * pe } }],
hints: ["Deux inconnues (prix adulte a, prix enfant e), deux informations : un système.", na + "a + " + ne + "e = " + (na * pa + ne * pe) + " et " + nb + "a + " + nf + "e = " + (nb * pa + nf * pe) + " : élimine une inconnue."],
sol: "a) " + M("a = " + pa) + " CHF. b) " + M("e = " + pe) + " CHF. c) " + M(ga + " \\cdot " + pa + " + " + ge + " \\cdot " + pe + " = " + (ga * pa + ge * pe)) + " CHF." };
},
log() {
const C = 1000 * R.int(2, 9), t = R.pick([2, 3, 4, 5]), n0 = R.int(3, 8);
const v = C * Math.pow(1 + t / 100, n0), years = Math.ceil(Math.log(2) / Math.log(1 + t / 100));
return { q: "On place " + M(C / 1000 + "\\text{'}000")  + " CHF à " + M(t + "\\,\\%") + " d'intérêt composé par an.",
parts: [{ label: "a) Capital après " + n0 + " ans (CHF, au centime)", spec: { kind: "value", value: v, round: 0.01 } }, { label: "b) Nombre d'années pour que le capital double (années entières)", spec: { kind: "value", value: years } }],
hints: ["Chaque année, le capital est multiplié par " + dec(1 + t / 100) + ". Doubler : résoudre " + dec(1 + t / 100) + "ⁿ = 2.", "n = ln 2 / ln " + dec(1 + t / 100) + ", puis arrondir à l'année supérieure."],
sol: "a) " + M(C / 1000 + "\\text{'}000 \\cdot " + dec(1 + t / 100) + "^{" + n0 + "} \\approx " + dec(r2(v)).replace(/^(\d+)(\d{3})(?!\d)/, "$1\\text{'}$2")) + " CHF. b) " + M("n = \\frac{\\ln 2}{\\ln " + dec(1 + t / 100) + "} \\approx " + dec(r2(Math.log(2) / Math.log(1 + t / 100)))) + ", donc " + M(years) + " ans." };
},
eq2() {
const x = R.int(3, 12), k = R.int(2, 8);
return { fig: FIG.rectFig(x + k, x, "x + " + k, "x"), q: "Un rectangle a une longueur qui dépasse sa largeur " + M("x") + " de " + M(k) + " cm. Son aire vaut " + M(x * (x + k)) + " cm².",
parts: [{ label: "a) Largeur (cm)", spec: { kind: "value", value: x } }, { label: "b) Longueur (cm)", spec: { kind: "value", value: x + k } }, { label: "c) Périmètre (cm)", spec: { kind: "value", value: 2 * (2 * x + k) } }],
hints: ["Traduis l'aire en équation : x(x + " + k + ") = " + x * (x + k) + ".", "Mets tout d'un côté : x² + " + k + "x − " + x * (x + k) + " = 0, puis factorise et garde la solution positive."],
sol: M("x^2 + " + k + "x - " + x * (x + k) + " = (x - " + x + ")(x + " + (x + k) + ") = 0") + " : a) " + M(x) + " cm, b) " + M(x + k) + " cm, c) " + M(2 * (2 * x + k)) + " cm." };
},
trigo() {
const Lr = R.int(4, 12), a = R.int(4, 15), hgt = Lr * Math.sin(rad(a)), hor = Lr * Math.cos(rad(a));
return { fig: FIG.trigTriangle(["?", "?", Lr + " m"], a + "°"), q: "Une rampe d'accès de " + M(Lr) + " m de long fait un angle de " + M(a + "°") + " avec le sol.",
parts: [{ label: "a) Hauteur atteinte (m, au centième)", spec: { kind: "value", value: hgt, round: 0.01 } }, { label: "b) Distance horizontale (m, au centième)", spec: { kind: "value", value: hor, round: 0.01 } }, { label: "c) Pente en % (au centième)", spec: { kind: "value", value: Math.tan(rad(a)) * 100, round: 0.01 } }],
hints: ["La rampe est l'hypoténuse d'un triangle rectangle : hauteur → sinus, horizontale → cosinus.", "Pente en % = hauteur / horizontale · 100 = tan α · 100."],
sol: "a) " + M(Lr + " \\sin " + a + "° \\approx " + dec(r2(hgt))) + " m. b) " + M(Lr + " \\cos " + a + "° \\approx " + dec(r2(hor))) + " m. c) " + M("\\tan " + a + "° \\cdot 100 \\approx " + dec(r2(Math.tan(rad(a)) * 100)) + "\\,\\%") };
},
stats() {
const notes = Array.from({ length: 4 }, () => R.int(7, 11) / 2), target = R.pick([4.5, 5]);
const s = notes.reduce((a, b) => a + b, 0), need = target * 5 - s;
if (need > 6 || need < 1) return PROB.stats();
return { q: "Tes quatre premières notes sont " + M(notes.map(dec).join(" ; ")) + ". Il reste une épreuve, de même coefficient.",
parts: [{ label: "a) Moyenne actuelle", spec: { kind: "value", value: s / 4 } }, { label: "b) Note à obtenir pour finir avec " + decTxt(target) + " de moyenne", spec: { kind: "value", value: need } }],
hints: ["La moyenne finale = (somme des 5 notes) / 5.", "Il faut une somme de " + decTxt(target) + " · 5 = " + decTxt(target * 5) + " : retire la somme actuelle."],
sol: "a) " + M("\\frac{" + dec(s) + "}{4} = " + dec(s / 4)) + ". b) " + M(dec(target * 5) + " - " + dec(s) + " = " + dec(need)) + "." };
},
vitesse() {
const d = 10 * R.int(6, 18), v1 = R.pick([60, 80, 90, 100, 120]), v2 = R.pick([40, 50, 60, 75].filter((v) => v !== v1));
const t1 = d / v1, t2 = d / v2, vm = (2 * d) / (t1 + t2);
return { q: "Une voiture fait l'aller de " + M(d) + " km à " + M(v1) + " km/h et le retour à " + M(v2) + " km/h.",
parts: [{ label: "a) Durée de l'aller (min)", spec: { kind: "value", value: t1 * 60, round: 0.01 } }, { label: "b) Durée du retour (min)", spec: { kind: "value", value: t2 * 60, round: 0.01 } }, { label: "c) Vitesse moyenne sur l'aller-retour (km/h, au centième)", spec: { kind: "value", value: vm, round: 0.01 } }],
hints: ["La vitesse moyenne n'est pas la moyenne des vitesses : c'est la distance totale divisée par la durée totale.", "t = d / v pour chaque trajet ; v moyenne = " + 2 * d + " km / (durée aller + durée retour)."],
sol: "a) " + M(dec(r2(t1 * 60))) + " min. b) " + M(dec(r2(t2 * 60))) + " min. c) " + M("\\frac{" + 2 * d + "}{" + dec(r2(t1 + t2)) + "} \\approx " + dec(r2(vm))) + " km/h (et non " + dec((v1 + v2) / 2) + ")." };
},
echelle() {
const k = R.pick([20, 25, 50, 100]), lm = R.int(4, 15), am = R.int(6, 40), vm = R.int(2, 9);
return { q: "Une maquette de bâtiment est à l'échelle " + M("1\\,:\\, " + k) + ".",
parts: [{ label: "a) Un mur mesure " + lm + " cm sur la maquette : longueur réelle (m)", spec: { kind: "value", value: (lm * k) / 100 } }, { label: "b) Une pièce mesure " + am + " cm² sur la maquette : aire réelle (m²)", spec: { kind: "value", value: (am * k * k) / 10000 } }, { label: "c) Une cuve de " + vm + " cm³ sur la maquette : volume réel (m³)", spec: { kind: "value", value: (vm * k ** 3) / 1e6 } }],
hints: ["Longueurs × " + decTxt(k) + ", aires × " + decTxt(k) + "², volumes × " + decTxt(k) + "³.", "Puis convertis : 1 m = 100 cm, 1 m² = 10'000 cm², 1 m³ = 1'000'000 cm³."],
sol: "a) " + M(lm * k + " \\text{ cm} = " + dec((lm * k) / 100)) + " m. b) " + M(am + " \\cdot " + k * k + " = " + am * k * k + " \\text{ cm}^2 = " + dec((am * k * k) / 10000)) + " m². c) " + M(vm + " \\cdot " + k ** 3 + " = " + vm * k ** 3 + " \\text{ cm}^3 = " + dec((vm * k ** 3) / 1e6)) + " m³." };
},
};


const PROB_EXTRA = {
eq2disc: [() => {
const k = R.int(2, 9);
return { q: "On considère l'équation " + M("x^2 + m x + " + k * k + " = 0") + ", avec " + M("m > 0") + ".",
parts: [{ label: "a) Valeur de m pour laquelle l'équation a une seule solution", spec: { kind: "value", value: 2 * k } }, { label: "b) Cette solution unique", spec: { kind: "value", value: -k } }, { label: "c) Plus petite valeur entière de m > 0 pour laquelle il y a deux solutions", spec: { kind: "value", value: 2 * k + 1 } }],
hints: ["Une seule solution ⇔ Δ = 0. Deux solutions ⇔ Δ > 0.", "Δ = m² − " + 4 * k * k + " ; Δ = 0 ⇔ m = " + 2 * k + " ; la solution vaut alors −m / 2."],
sol: "a) " + M("m^2 - " + 4 * k * k + " = 0") + ", " + M("m = " + 2 * k) + ". b) " + M("x = -\\frac{m}{2} = " + -k) + ". c) " + M("m^2 > " + 4 * k * k + " \\iff m > " + 2 * k) + ", donc " + M(2 * k + 1) + "." };
}],
inter: [() => {
const a = R.nz(-3, 3), m = 2 * a, k = -a * a;
return { q: "La droite " + M("g(x) = " + m + "x + k") + " et la parabole " + M("f(x) = x^2") + ".",
parts: [{ label: "a) Valeur de k pour que la droite soit tangente à la parabole (un seul point commun)", spec: { kind: "value", value: k } }, { label: "b) Abscisse du point de contact", spec: { kind: "value", value: a } }, { label: "c) Ordonnée du point de contact", spec: { kind: "value", value: a * a } }],
hints: ["Les points communs vérifient x² = " + m + "x + k. Un seul point commun ⇔ cette équation a une seule solution.", "x² − " + m + "x − k = 0 : Δ = " + m * m + " + 4k = 0."],
sol: M("x^2 - " + m + "x - k = 0") + ", " + M("\\Delta = " + m * m + " + 4k = 0") + " : a) " + M("k = " + k) + ". b) " + M("x = " + a) + ". c) " + M("y = " + a * a) + "." };
}],
expo: [() => {
const m0 = 100 * R.pick([2, 4, 8, 16]), T = R.pick([3, 5, 8, 10, 12]), t = R.int(1, 4) * T + R.int(1, T - 1), seuil = m0 / R.pick([10, 20, 50]);
const mt = m0 * Math.pow(0.5, t / T), n = Math.ceil((T * Math.log(m0 / seuil)) / Math.log(2));
return { q: "Une substance radioactive a une demi-vie de " + M(T) + " ans : sa masse est divisée par 2 tous les " + M(T) + " ans. On part de " + M(m0) + " g.",
parts: [{ label: "a) Masse après " + 2 * T + " ans (g)", spec: { kind: "value", value: m0 / 4 } }, { label: "b) Masse après " + t + " ans (g, au centième)", spec: { kind: "value", value: mt, round: 0.01 } }, { label: "c) Après combien d'années entières la masse devient-elle inférieure à " + decTxt(seuil) + " g ?", spec: { kind: "value", value: n } }],
hints: ["\\(m(t) = " + m0 + " · 0{,}5^{t/" + T + "}\\).", "c) Résous \\(" + m0 + " · 0{,}5^{t/" + T + "}\\) < " + decTxt(seuil) + " avec les logarithmes, puis arrondis à l'année supérieure."],
sol: "a) " + M(m0 + " \\cdot 0{,}5^2 = " + m0 / 4) + " g. b) " + M(m0 + " \\cdot 0{,}5^{" + t + "/" + T + "} \\approx " + dec(r2(mt))) + " g. c) " + M("t > " + T + " \\cdot \\frac{\\ln " + dec(m0 / seuil) + "}{\\ln 2} \\approx " + dec(r2((T * Math.log(m0 / seuil)) / Math.log(2)))) + " : " + M(n) + " ans." };
}],
log: [() => {
const n = R.pick([5, 8, 10, 12, 15, 20]), t = (Math.pow(2, 1 / n) - 1) * 100;
return { q: "La population d'une ville double en " + M(n) + " ans, avec un taux de croissance annuel constant.",
parts: [{ label: "a) Taux de croissance annuel (en %, au centième)", spec: { kind: "value", value: t, round: 0.01 } }, { label: "b) Facteur de multiplication en " + 3 * n + " ans", spec: { kind: "value", value: 8 } }],
hints: ["Si le facteur annuel est q, alors qⁿ = 2.", "\\(q = 2^{1/" + n + "}\\) ; taux = (q − 1) · 100. b) " + 3 * n + " ans = 3 doublements."],
sol: "a) " + M("q = 2^{1/" + n + "} \\approx " + dec(Math.pow(2, 1 / n).toFixed(4))) + ", taux " + M("\\approx " + dec(r2(t)) + "\\,\\%") + ". b) " + M("2^3 = 8") + "." };
}],
sinlaw: [() => {
const d = 10 * R.int(5, 20), al = R.int(40, 75), be = R.int(40, 75), ga = 180 - al - be;
const AC = (d * Math.sin(rad(be))) / Math.sin(rad(ga)), h = AC * Math.sin(rad(al));
return { fig: FIG.anyTriangle(["", "", "AB = " + d + " m", "α = " + al + "°, β = " + be + "°", "A"]), q: "Deux géomètres en " + M("A") + " et " + M("B") + ", distants de " + M(d) + " m, visent un arbre " + M("C") + " de l'autre côté d'une rivière : " + M("\\widehat{CAB} = " + al + "°") + " et " + M("\\widehat{CBA} = " + be + "°") + ".",
parts: [{ label: "a) Angle en C (°)", spec: { kind: "value", value: ga } }, { label: "b) Distance AC (m, au centième)", spec: { kind: "value", value: AC, round: 0.01 } }, { label: "c) Largeur de la rivière, distance de C à la droite (AB) (m, au centième)", spec: { kind: "value", value: h, round: 0.01 } }],
hints: ["Somme des angles, puis théorème du sinus (le côté AB est en face de C).", "AC = AB · sin β / sin γ ; la distance à (AB) est AC · sin α."],
sol: "a) " + M(ga + "°") + ". b) " + M("AC = \\frac{" + d + " \\sin " + be + "°}{\\sin " + ga + "°} \\approx " + dec(r2(AC))) + " m. c) " + M("AC \\sin " + al + "° \\approx " + dec(r2(h))) + " m." };
}],
cart: [() => {
const [p, q] = R.pick([[3, 4], [6, 8], [5, 12], [8, 6]]), xa = R.int(-4, 1), ya = R.int(-3, 2);
const B = [xa + p, ya], C = [xa, ya + q];
return { fig: FIG.lineGraph(null, 0, [[xa, ya, "A"], [B[0], B[1], "B"], [C[0], C[1], "C"]], { poly: true, label: "triangle ABC" }), q: "Soit " + M("A(" + xa + " ; " + ya + ")") + ", " + M("B(" + B[0] + " ; " + B[1] + ")") + " et " + M("C(" + C[0] + " ; " + C[1] + ")") + ".",
parts: [{ label: "a) Longueur BC", spec: { kind: "value", value: Math.hypot(p, q) } }, { label: "b) Aire du triangle ABC", spec: { kind: "value", value: (p * q) / 2 } }, { label: "c) Distance de A à la droite (BC), au centième", spec: { kind: "value", value: (p * q) / Math.hypot(p, q), round: 0.01 } }],
hints: ["Le triangle est rectangle en A (un côté horizontal, un côté vertical).", "Aire = AB · AC / 2 = BC · d / 2, d'où la distance d."],
sol: "a) " + M("\\sqrt{" + p * p + " + " + q * q + "} = " + Math.hypot(p, q)) + ". b) " + M("\\frac{" + p + " \\cdot " + q + "}{2} = " + (p * q) / 2) + ". c) " + M("d = \\frac{2 \\cdot " + (p * q) / 2 + "}{" + Math.hypot(p, q) + "} = " + dec(r2((p * q) / Math.hypot(p, q)))) + "." };
}],
trigeq: [() => {
const [v, a] = R.pick([["1/2", 30], ["√2/2", 45], ["√3/2", 60]]);
const sols = [a / 2, (180 - a) / 2, a / 2 + 180, (180 - a) / 2 + 180];
return { fig: FIG.unitLine("y", Math.sin(rad(a)), "y = " + v), q: "On résout " + M("\\sin(2x) = " + v.replace("√", "\\sqrt{").replace(/\{(\d)/, "{$1}")) + " pour " + M("x \\in [0° ; 360°[") + ".",
parts: [{ label: "a) Nombre de solutions", spec: { kind: "value", value: 4 } }, { label: "b) Toutes les solutions (en degrés, séparées par « ; »)", spec: { kind: "set", values: sols } }],
hints: ["Pose u = 2x : u parcourt [0° ; 720°[, donc deux tours de cercle.", "sin u = " + v + " donne u = " + a + "° ou " + (180 - a) + "° (+ 360°), puis x = u / 2."],
sol: M("2x \\in \\{" + a + "° ; " + (180 - a) + "° ; " + (a + 360) + "° ; " + (540 - a) + "°\\}") + ", donc " + M("x \\in \\{" + sols.join("° ; ") + "°\\}") + " : 4 solutions." };
}],
euclide: [() => {
const [p, q] = R.pick([[4, 9], [1, 4], [9, 16], [4, 1], [16, 9], [2, 8]]), c = p + q, h = Math.sqrt(p * q);
return { fig: FIG.trigTriangle(["c = " + c, "", ""], ""), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse (" + M("c = " + c) + ") en deux segments, dont l'un mesure " + M(p) + ".",
parts: [{ label: "a) Hauteur h", spec: { kind: "value", value: h } }, { label: "b) Cathète adjacente au segment de " + p, spec: { kind: "value", value: Math.sqrt(p * c), round: 0.01, exactOk: true } }, { label: "c) Aire du triangle", spec: { kind: "value", value: (c * h) / 2 } }],
hints: ["L'autre segment vaut " + c + " − " + p + " = " + q + ". Hauteur : h² = p · q. Euclide : cathète² = projection · hypoténuse.", "Aire = hypoténuse · hauteur / 2."],
sol: "a) " + M("h = \\sqrt{" + p + " \\cdot " + q + "} = " + dec(h)) + ". b) " + M("\\sqrt{" + p + " \\cdot " + c + "} \\approx " + dec(r2(Math.sqrt(p * c)))) + ". c) " + M("\\frac{" + c + " \\cdot " + dec(h) + "}{2} = " + dec((c * h) / 2)) + "." };
}],
eq3: [() => {
const L = R.pick([12, 18, 24, 30]), V = (x) => x * (L - 2 * x) ** 2, xs = Array.from({ length: L / 2 - 1 }, (_, i) => i + 1), best = xs.reduce((a, b) => (V(b) > V(a) ? b : a));
const x1 = R.int(1, L / 2 - 1);
return { fig: FIG.rectFig(1, 1, L + " cm", L + " cm"), q: "Dans un carton carré de " + M(L) + " cm de côté, on découpe un carré de côté " + M("x") + " cm à chaque coin, puis on plie pour obtenir une boîte sans couvercle.",
parts: [{ label: "a) Volume (cm³) si x = " + x1, spec: { kind: "value", value: V(x1) } }, { label: "b) Valeur entière de x qui donne le plus grand volume", spec: { kind: "value", value: best } }, { label: "c) Ce volume maximal (cm³)", spec: { kind: "value", value: V(best) } }],
hints: ["La base est un carré de côté " + L + " − 2x, la hauteur vaut x.", "V(x) = x(" + L + " − 2x)² ; calcule V pour x = 1, 2, 3… et compare."],
sol: M("V(x) = x(" + L + " - 2x)^2") + ". a) " + M(V(x1)) + " cm³. b) On calcule le volume pour les valeurs entières possibles : " + [1, 2, 3, 4, 5, 6, 7, 8].filter((t) => 2 * t < L).map((t) => M("V(" + t + ") = " + V(t))).join(", ") + " ; le plus grand est pour " + M("x = " + best) + ". c) " + M(V(best)) + " cm³." };
}],
ineq: [() => {
const a = R.int(5, 20), b = R.int(15, 30) / 10, c = a + R.int(15, 40), d = b - R.int(5, 10) / 10, k = (c - a) / (b - d);
return { q: "Forfait A : " + M(a) + " CHF par mois + " + M(dec(b)) + " CHF par Go. Forfait B : " + M(c) + " CHF par mois + " + M(dec(d)) + " CHF par Go. On note " + M("x") + " le nombre de Go consommés.",
parts: [{ label: "a) Pour quels x le forfait B est-il moins cher ? (réponds « x > … »)", spec: { kind: "ineq", op: ">", value: k } }, { label: "b) Coût du forfait A pour 20 Go (CHF)", spec: { kind: "value", value: a + 20 * b } }],
hints: ["Écris le coût de chaque forfait en fonction de x, puis l'inéquation B < A.", c + " + " + dec(d) + "x < " + a + " + " + dec(b) + "x ⇔ " + (c - a) + " < " + dec(r2(b - d)) + "x."],
sol: "a) " + M(c + " + " + dec(d) + "x < " + a + " + " + dec(b) + "x \\iff x > \\frac{" + (c - a) + "}{" + dec(r2(b - d)) + "} \\approx " + dec(r2(k))) + ". b) " + M(dec(a + 20 * b)) + " CHF." };
}],
thales: [() => {
const ad = R.int(3, 8), db = R.int(10, 40), de = R.int(4, 12), bc = (de * (ad + db)) / ad;
return { fig: FIG.thales([[110, 52, ad + " m"], [80, 124, db + " m"], [150, 70, de + " m"]]), q: "Pour mesurer la largeur " + M("BC") + " d'un étang, on plante des piquets : " + M("(DE) \\parallel (BC)") + ", " + M("AD = " + ad) + " m, " + M("DB = " + db) + " m et " + M("DE = " + de) + " m.",
parts: [{ label: "a) Longueur AB (m)", spec: { kind: "value", value: ad + db } }, { label: "b) Largeur BC de l'étang (m, au centième)", spec: { kind: "value", value: bc, round: 0.01 } }],
hints: ["Thalès : le petit triangle ADE et le grand triangle ABC.", "BC / DE = AB / AD."],
sol: "a) " + M(ad + db) + " m. b) " + M("BC = " + de + " \\cdot \\frac{" + (ad + db) + "}{" + ad + "} \\approx " + dec(r2(bc))) + " m." };
}],
};
const probList = (id) => [...(PROB[id] ? [PROB[id]] : []), ...(PROB_EXTRA[id] || [])];
const hasProb = (id) => probList(id).length > 0 || (typeof PROBX !== "undefined" && !!(PROBX[id] && PROBX[id].length));






const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
const xm = (r) => "x" + (r === 0 ? "" : sg(-r));
const xmT = (r) => (r === 0 ? "x" : "(x" + sg(-r) + ")");
const rat = (v) => {
if (Number.isInteger(v)) return String(v);
for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return Math.round(v * d) + "/" + d;
return String(v);
};
const ratT = (v) => {
if (Number.isInteger(v)) return String(v);
for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d);
return dec(v);
};
const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
const padd = (a, b) => { const n = Math.max(a.length, b.length), A = Array(n - a.length).fill(0).concat(a), B = Array(n - b.length).fill(0).concat(b); return A.map((x, i) => x + B[i]); };
const pscale = (a, k) => a.map((x) => x * k);
const peval = (a, x) => a.reduce((s, c) => s * x + c, 0);
const ptrim = (a) => { let i = 0; while (i < a.length - 1 && a[i] === 0) i++; return a.slice(i); };
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const lin = (a, b, v = "x") => poly([a, b], v);
const cx = (c) => (c === 1 ? "" : c === -1 ? "-" : String(c));
const nb = (v) => { const [i, f] = String(+(+v).toFixed(6)).split("."); return (Math.abs(+i) >= 10000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i) + (f ? "{,}" + f : ""); };

function signSet(f, zeros, poles, op) {
const crit = [...new Set(zeros.concat(poles))].sort((a, b) => a - b);
const ok = (v) => (op === "<" ? v < 0 : op === "<=" ? v <= 0 : op === ">" ? v > 0 : v >= 0);
const pts = [-Infinity, ...crit, Infinity];
const pieces = [];
for (let i = 0; i < pts.length - 1; i++) {
const a = pts[i], b = pts[i + 1];
const mid = a === -Infinity ? (b === Infinity ? 0 : b - 1) : b === Infinity ? a + 1 : (a + b) / 2;
if (ok(f(mid))) pieces.push([a, false, b, false]);
}

const incl = (c) => (op === "<=" || op === ">=") && zeros.includes(c) && !poles.includes(c);
for (const c of crit) if (incl(c)) pieces.push([c, true, c, true]);

pieces.sort((p, q) => p[0] - q[0] || (p[2] - q[2]));
const out = [];
for (const p of pieces) {
const last = out[out.length - 1];
if (last && (last[2] > p[0] || (last[2] === p[0] && (last[3] || p[1])))) {
if (p[2] > last[2] || (p[2] === last[2] && p[3])) { last[2] = p[2]; last[3] = p[3]; }
if (p[0] === last[0] && p[1]) last[1] = true;
} else out.push([...p]);
}
return out;
}
const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const solsetSpec = (ivs) => ({ kind: "solset", ivs });


(() => {
const svg = (w, h, body, label) => '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "figure") + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
const t = (x, y, s, cls = "f-txt", anchor = "middle", size = 13) => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '" font-size="' + size + '">' + s + "</text>";
const L = (x1, y1, x2, y2, cls = "f-line", extra = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '" ' + extra + "/>";
const P = (pts, cls = "f-shape") => '<polygon points="' + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" class="' + cls + '"/>';
let uid = 0;

FIG.plot = function (fns, pts = [], o = {}) {
let [x0, x1] = o.xr || [-6, 6], [y0, y1] = o.yr || [-5, 5];

for (const p of pts) { if (!isFinite(p[0]) || !isFinite(p[1])) continue; x0 = Math.min(x0, Math.floor(p[0]) - 1); x1 = Math.max(x1, Math.ceil(p[0]) + 1); y0 = Math.min(y0, Math.floor(p[1]) - 1); y1 = Math.max(y1, Math.ceil(p[1]) + 1); }


for (const x of o.fit || []) for (const F of fns) { const y = F.f(x); if (!isFinite(x) || !isFinite(y)) continue; x0 = Math.min(x0, Math.floor(x) - 1); x1 = Math.max(x1, Math.ceil(x) + 1); y0 = Math.min(y0, Math.floor(y) - 1); y1 = Math.max(y1, Math.ceil(y) + 1); }
const W = 300, H = Math.min(o.maxH || Infinity, Math.max(o.minH || 0, Math.round(W * (y1 - y0) / (x1 - x0) * (o.squash || 1))));
const X = (x) => 10 + ((x - x0) / (x1 - x0)) * (W - 20), Y = (y) => H - 10 - ((y - y0) / (y1 - y0)) * (H - 20);
let g = "";
if (o.grid !== false) for (let x = Math.ceil(x0); x <= x1; x++) g += L(X(x), Y(y0), X(x), Y(y1), "f-grid");
if (o.grid !== false) for (let y = Math.ceil(y0); y <= y1; y++) g += L(X(x0), Y(y), X(x1), Y(y), "f-grid");

(o.polys || []).forEach((Q) => (g += P(Q.map(([x, y]) => [X(x), Y(y)]), "f-fill2")));
g += L(X(x0), Y(0), X(x1), Y(0)) + L(X(0), Y(y0), X(0), Y(y1));
const Xi = (px) => x0 + ((px - 10) / (W - 20)) * (x1 - x0);


const near = (cx, cy, hw = 9) => fns.some((F) => { let prev = null; for (let px = cx - hw; px <= cx + hw; px += 0.5) { const v = F.f(Xi(px)); if (!isFinite(v)) { prev = null; continue; } const d = Y(v) - cy; if (Math.abs(d) < 8 || (prev !== null && prev * d < 0 && Math.abs(prev - d) < 400)) return true; prev = d; } return false; });
const TB = [];
let tk = "";
if (o.numbers) {


for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % (o.step || 1) === 0) {



const hw = 3 + 3 * String(x).length;
const c = [[0, 9], [0, -9]].find(([dx, dy]) => !near(X(x) + dx, Y(0) + dy, hw)) || [0, 9];
tk += t(X(x) + c[0], c[1] > 0 ? Y(0) + 13 : Y(0) - 5, x, "f-txt f-tick", "middle", 10); TB.push([X(x) - hw, (c[1] > 0 ? Y(0) + 13 : Y(0) - 5) - 8, X(x) + hw, (c[1] > 0 ? Y(0) + 13 : Y(0) - 5) + 1]); }
for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % (o.step || 1) === 0) {
const c = [[-10, 0], [10, 0]].find(([dx, dy]) => !near(X(0) + dx, Y(y) + dy)) || [-10, 0];
const dot = pts.some((p) => p[0] === 0 && Math.abs(p[1] - y) < 0.5) ? 4 : 0;
tk += t(c[0] > 0 ? X(0) + 4 + dot : X(0) - 4 - dot, Y(y) + 4 + c[1], y, "f-txt f-tick", c[0] > 0 ? "start" : "end", 10); { const w = 6 * String(y).length, x0 = c[0] > 0 ? X(0) + 4 + dot : X(0) - 4 - dot - w; TB.push([x0, Y(y) - 4, x0 + w, Y(y) + 5]); } }
} else if (o.ticks !== false) {
for (let x = Math.ceil(x0); x <= x1; x++) g += L(X(x), Y(0) - 3, X(x), Y(0) + 3);
for (let y = Math.ceil(y0); y <= y1; y++) g += L(X(0) - 3, Y(y), X(0) + 3, Y(y));
}
const id = "pc" + ++uid;
g += '<clipPath id="' + id + '"><rect x="10" y="10" width="' + (W - 20) + '" height="' + (H - 20) + '"/></clipPath>';
fns.forEach((F, k) => {
let d = "", pen = false;
const a = F.from ?? x0, b = F.to ?? x1, st = (x1 - x0) / 400;
for (let x = a; x <= b + 1e-9; x += st) {
const y = F.f(x);
if (!isFinite(y) || y > y1 + 8 || y < y0 - 8) { pen = false; continue; }
d += (pen ? " L" : " M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); pen = true;
}
g += '<path d="' + d + '" class="' + (F.cls || (k ? "f-line" : "f-accent")) + '" fill="none" stroke-width="2.4" clip-path="url(#' + id + ')"' + (F.dash ? ' stroke-dasharray="5 4"' : "") + "/>";
});

(o.circles || []).forEach(([cx, cy, r, cls]) => (g += '<ellipse cx="' + X(cx).toFixed(1) + '" cy="' + Y(cy).toFixed(1) + '" rx="' + (X(cx + r) - X(cx)).toFixed(1) + '" ry="' + (Y(cy) - Y(cy + r)).toFixed(1) + '" class="' + (cls || "f-blue") + '" fill="none" stroke-width="2.4" clip-path="url(#' + id + ')"/>'));
(o.segs || []).forEach(([xa, ya, xb, yb, cls]) => (g += L(X(xa), Y(ya), X(xb), Y(yb), cls || "f-line", 'stroke-width="2"')));
(o.vlines || []).forEach((x) => (g += L(X(x), Y(y0), X(x), Y(y1), "f-line", 'stroke-dasharray="4 4"')));
(o.hlines || []).forEach((y) => (g += L(X(x0), Y(y), X(x1), Y(y), "f-line", 'stroke-dasharray="4 4"')));
g += tk;
(o.tags || []).forEach(([x, y, s]) => (g += t(X(x), Y(y) + 5, s, "f-txt f-tick", "middle", 14)));



pts.forEach(([x, y, s]) => {
g += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4" class="f-dot"/>';
if (!s) return;
const px = X(x), py = Y(y), cand = [[1, -1], [-1, -1], [1, 1], [-1, 1]].filter(([sx, sy]) => (sx > 0 ? px < W - 24 : px > 24) && (sy < 0 ? py > 18 : py < H - 18) && !(o.numbers && sx < 0 && x >= 0 && px - X(0) < 34) && !(o.numbers && sx > 0 && x < 0 && X(0) - px < 34));


const busy = (cx, cy) => fns.some((F) => { for (let qx = cx - 6; qx <= cx + 6; qx += 0.5) { const xv = Xi(qx); if ((F.from !== undefined && xv < F.from) || (F.to !== undefined && xv > F.to)) continue; const v = F.f(xv); if (isFinite(v) && Math.abs(Y(v) - cy) < 8) return true; } return false; })
|| (o.segs || []).concat((o.polys || []).flatMap((Q) => Q.map((p, i) => [p[0], p[1], Q[(i + 1) % Q.length][0], Q[(i + 1) % Q.length][1]]))).some(([xa, ya, xb, yb]) => { const ax = X(xa), ay = Y(ya), bx = X(xb), by = Y(yb), dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((cx - ax) * dx + (cy - ay) * dy) / l2)); return Math.hypot(ax + u * dx - cx, ay + u * dy - cy) < 9; })
|| (y0 < 0 && y1 > 0 && Math.abs(cy - Y(0)) < 9) || (x0 < 0 && x1 > 0 && Math.abs(cx - X(0)) < 9)
|| TB.some((q) => cx + 5 > q[0] && cx - 5 < q[2] && cy + 6 > q[1] && cy - 6 < q[3])
|| (o.circles || []).some(([ccx, ccy, r]) => { const rx = X(ccx + r) - X(ccx), ry = Y(ccy) - Y(ccy + r), e = Math.hypot((cx - X(ccx)) / rx, (cy - Y(ccy)) / ry); return Math.abs(e - 1) * Math.min(rx, ry) < 10; });
let ok = cand.find(([sx, sy]) => !busy(px + sx * 11, py + sy * 11)), far = 0;
if (!ok) { ok = cand.find(([sx, sy]) => !busy(px + sx * 17, py + sy * 17)); if (ok) far = 6; }

const ax = [[0, -1, px, py - 10, "middle"], [0, 1, px, py + 18, "middle"], [-1, 0, px - 9, py + 4, "end"], [1, 0, px + 9, py + 4, "start"]].find(([sx, sy, tx0, ty0, an]) => ty0 > 12 && ty0 < H - 2 && (an !== "start" || px < W - 24) && (an !== "end" || px > 24) && !busy(px + sx * 12, py + sy * 12));
if (ax && !ok) { g += t(ax[2], ax[3], s, "f-txt", ax[4], 12); return; }
let o2 = ok || cand.find(([sx, sy]) => !near(px + sx * 11, py + sy * 11, 6)) || cand[0] || [px > W - 24 ? -1 : 1, py < 18 ? 1 : -1];



if (!ok && busy(px + o2[0] * 11, py + o2[1] * 11)) {
const gap = (cx, cy) => { let m = 99; const sg = (o.segs || []).concat((o.polys || []).flatMap((Q) => Q.map((p, i) => [p[0], p[1], Q[(i + 1) % Q.length][0], Q[(i + 1) % Q.length][1]])));
for (const [xa, ya, xb, yb] of sg) { const ax0 = X(xa), ay0 = Y(ya), dx = X(xb) - ax0, dy = Y(yb) - ay0, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((cx - ax0) * dx + (cy - ay0) * dy) / l2)); m = Math.min(m, Math.hypot(ax0 + u * dx - cx, ay0 + u * dy - cy)); }
for (const [ccx, ccy, r] of o.circles || []) { const rx = X(ccx + r) - X(ccx), ry = Y(ccy) - Y(ccy + r); m = Math.min(m, Math.abs(Math.hypot((cx - X(ccx)) / rx, (cy - Y(ccy)) / ry) - 1) * Math.min(rx, ry)); }
if (y0 < 0 && y1 > 0) m = Math.min(m, Math.abs(cy - Y(0))); if (x0 < 0 && x1 > 0) m = Math.min(m, Math.abs(cx - X(0)));
if (TB.some((q) => cx + 5 > q[0] && cx - 5 < q[2] && cy + 6 > q[1] && cy - 6 < q[3])) m = 0; return m; };
const all = [[1, -1], [-1, -1], [1, 1], [-1, 1]].filter(([sx, sy]) => (sx > 0 ? px < W - 24 : px > 24) && (sy < 0 ? py > 18 : py < H - 18));
let best = null; for (const [sx, sy] of all) for (const d of [11, 17]) { const v = gap(px + sx * d, py + sy * d); if (!best || v > best[0] + 0.5) best = [v, sx, sy, d]; }
if (best && best[0] > gap(px + o2[0] * 11, py + o2[1] * 11)) { o2 = [best[1], best[2]]; far = best[3] > 11 ? 6 : 0; }
}
g += t(px + o2[0] * (7 + far), o2[1] < 0 ? py - 7 - far : py + 16 + far, s, "f-txt", o2[0] > 0 ? "start" : "end", 12);
});
return svg(W, H, g, o.label || "graphique");
};

FIG.triAngles = function (angles, sides = ["", "", ""], names = ["A", "B", "C"]) {
const A = [30, 150], B = [290, 150], C = [120, 30];
let g = P([A, B, C]);
g += t(A[0] - 10, A[1] + 14, names[0]) + t(B[0] + 10, B[1] + 14, names[1]) + t(C[0], C[1] - 8, names[2]);
if (angles[0]) g += t(A[0] + 38, A[1] - 8, angles[0], "f-accent f-txt", "start");
if (angles[1]) g += t(B[0] - 38, B[1] - 8, angles[1], "f-accent f-txt", "end");
if (angles[2]) g += t(C[0], C[1] + 30, angles[2], "f-accent f-txt");
if (sides[0]) g += t(160, 168, sides[0]);
if (sides[1]) g += t(214, 86, sides[1], "f-txt", "start");
if (sides[2]) g += t(66, 86, sides[2], "f-txt", "end");
return svg(320, 176, g, "triangle");
};

FIG.quadAngles = function (angles) {
const pts = [[40, 150], [270, 160], [250, 40], [90, 30]];
let g = P(pts);
const off = [[30, -10, "start"], [-30, -10, "end"], [-26, 26, "end"], [20, 28, "start"]];
angles.forEach((a, i) => { if (a) g += t(pts[i][0] + off[i][0], pts[i][1] + off[i][1], a, "f-accent f-txt", off[i][2]); });
return svg(310, 180, g, "quadrilatère");
};

FIG.sector = function (lr, deg, lang) {
const cx = 150, cy = 95, r = 75, a = (deg * Math.PI) / 180, ex = cx + r * Math.cos(-a), ey = cy + r * Math.sin(-a);
let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>';
g += '<path d="M' + cx + "," + cy + " L" + (cx + r) + "," + cy + " A" + r + "," + r + " 0 " + (deg > 180 ? 1 : 0) + ",0 " + ex.toFixed(1) + "," + ey.toFixed(1) + ' Z" class="f-fill2"/>';
g += t(cx + r / 2, cy + 16, lr) + (lang ? (deg < 70 ? t((cx + (r + 8) * Math.cos(a / 2)).toFixed(1), (cy - (r + 8) * Math.sin(a / 2) + 4).toFixed(1), lang, "f-accent f-txt", "start", 12) : t(cx + 18, cy - 8, lang, "f-accent f-txt", "start", 12)) : "");
return svg(300, 190, g, "secteur");
};



FIG.sphere = function (lr) {
let g = '<circle cx="140" cy="90" r="70" class="f-shape"/><ellipse cx="140" cy="90" rx="70" ry="18" class="f-line" fill="none" stroke-dasharray="4 4"/>';
g += L(140, 90, 210, 90, "f-accent", 'stroke-width="2"') + '<circle cx="140" cy="90" r="2.5" fill="var(--ink)"/>' + t(216, 95, lr, "f-accent f-txt", "start");
return svg(300, 180, g, "boule");
};




FIG.prism = function (lb, lh, lH, o = {}) {
const N = FIG.num, b0 = N(lb) || o.b || 4, h0 = N(lh) || o.h || 2.6, H0 = N(lH) || 5, right = !!o.right, phi = Math.PI / 6, kz = 0.5;
const cx0 = right ? 0 : 0.3 * b0, ez = [kz * Math.cos(phi), kz * Math.sin(phi)];
let u = Math.min(200 / (b0 + H0 * ez[0]), 130 / (h0 + H0 * ez[1])), forced = false;
const T = [[0, 0], [b0, 0], [cx0, h0]];
const scr = (p, z, ox, oy) => [ox + p[0] * u + z * u * ez[0], oy - p[1] * u - z * u * ez[1]];

let sx = Math.max(1, 30 / (b0 * u)); const sy = Math.max(1, 24 / (h0 * u)), sz = Math.max(1, 26 / (H0 * u * kz));

if (!right && (h0 * sy) / (b0 * sx) > 1.1) sx = (h0 * sy) / (1.1 * b0);
if (Math.max(sx, sy, sz) > 1.45) forced = true;
const b1 = b0 * sx, h1 = h0 * sy, H1 = H0 * sz; T[1][0] = b1; T[2][0] = cx0 * sx; T[2][1] = h1;
u = Math.min(u, 200 / (b1 + H1 * ez[0]), 130 / (h1 + H1 * ez[1]));
const lwh = String(lh || "").length * 7.6, ox = lh ? Math.max(40, 30 + lwh) + (right ? 6 : 0) : 40, oy = 16 + h1 * u + H1 * u * ez[1];
const F = T.map((p) => scr(p, 0, ox, oy)), B = T.map((p) => scr(p, H1, ox, oy));

const vis = [0, 1, 2].map((i) => { const P1 = T[i], Q1 = T[(i + 1) % 3]; return (Q1[1] - P1[1]) * Math.cos(phi) - (Q1[0] - P1[0]) * Math.sin(phi) > 1e-9; });
const D = 'stroke-dasharray="4 4"';
let g = "";
[0, 1, 2].forEach((i) => { if (vis[i]) g += P([F[i], F[(i + 1) % 3], B[(i + 1) % 3], B[i]], "f-shape2"); });
g += P(F, "f-fill2");
[0, 1, 2].forEach((i) => { const j = (i + 1) % 3; g += L(B[i][0].toFixed(1), B[i][1].toFixed(1), B[j][0].toFixed(1), B[j][1].toFixed(1), "f-line", vis[i] ? "" : D); });
[0, 1, 2].forEach((i) => { const vv = vis[i] || vis[(i + 2) % 3]; g += L(F[i][0].toFixed(1), F[i][1].toFixed(1), B[i][0].toFixed(1), B[i][1].toFixed(1), "f-line", vv ? "" : D); });
g += '<polygon points="' + F.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" class="f-line" fill="none"/>';
if (right) g += FIG.rightMark(F[0], F[1], F[2], 10);
else if (lh) { const foot = scr([T[2][0], 0], 0, ox, oy); g += L(F[2][0].toFixed(1), F[2][1].toFixed(1), foot[0].toFixed(1), foot[1].toFixed(1), "f-accent", 'stroke-dasharray="5 4"'); }
g += t(((F[0][0] + F[1][0]) / 2).toFixed(1), (F[0][1] + 18).toFixed(1), lb);
g += right ? t((F[0][0] - 8).toFixed(1), ((F[0][1] + F[2][1]) / 2 + 4).toFixed(1), lh, "f-accent f-txt", "end") : (() => {
const x = F[0][0] - 12, A = 'style="stroke:var(--margin)"';
return L(x.toFixed(1), F[0][1].toFixed(1), x.toFixed(1), F[2][1].toFixed(1), "f-line", A) + L((x - 4).toFixed(1), F[0][1].toFixed(1), (x + 4).toFixed(1), F[0][1].toFixed(1), "f-line", A) + L((x - 4).toFixed(1), F[2][1].toFixed(1), (x + 4).toFixed(1), F[2][1].toFixed(1), "f-line", A) + t((x - 6).toFixed(1), ((F[0][1] + F[2][1]) / 2 + 5).toFixed(1), lh, "f-accent f-txt", "end"); })();
g += t(((F[1][0] + B[1][0]) / 2 + 8).toFixed(1), ((F[1][1] + B[1][1]) / 2 + 14).toFixed(1), lH, "f-txt", "start");
if (forced) g += t(316, (oy + 26).toFixed(0), "(pas à l'échelle)", "f-txt", "end", 10);
return svg(320, Math.round(oy + 32), g, right ? "prisme droit à base triangle rectangle" : "prisme");
};

FIG.regPoly = function (n, lab, interior) {
const cx = 150, cy = 90, r = 72, pts = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), cy + r * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);


if (interior) {
const v = pts[1], u = pts[0], w = pts[2], a0 = Math.atan2(u[1] - v[1], u[0] - v[0]); let da = Math.atan2(w[1] - v[1], w[0] - v[0]) - a0;
while (da > Math.PI) da -= 2 * Math.PI; while (da <= -Math.PI) da += 2 * Math.PI;
const ar = 18, arc = Array.from({ length: 13 }, (_, k) => [v[0] + ar * Math.cos(a0 + (da * k) / 12), v[1] + ar * Math.sin(a0 + (da * k) / 12)]), am = a0 + da / 2;
let g = P(pts) + '<polyline points="' + arc.map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ") + '" fill="none" class="f-accent" stroke-width="2.5"/>';
g += t(v[0] + 36 * Math.cos(am), v[1] + 36 * Math.sin(am) + 5, lab || "?", "f-accent f-txt", "middle", 13);
return svg(300, 180, g, "polygone régulier, angle intérieur marqué");
}
let g = P(pts) + L(cx, cy, pts[0][0], pts[0][1], "f-line", 'stroke-dasharray="4 4"') + L(cx, cy, pts[1][0], pts[1][1], "f-line", 'stroke-dasharray="4 4"');

const ar = 20, a0 = -Math.PI / 2, a1 = (2 * Math.PI) / n - Math.PI / 2, am = (a0 + a1) / 2;
g += '<path d="M' + (cx + ar * Math.cos(a0)).toFixed(1) + "," + (cy + ar * Math.sin(a0)).toFixed(1) + " A" + ar + "," + ar + " 0 0 1 " + (cx + ar * Math.cos(a1)).toFixed(1) + "," + (cy + ar * Math.sin(a1)).toFixed(1) + '" fill="none" class="f-accent" stroke-width="2.5"/>';
const lt = lab;
g += '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + (lt ? t(cx + 40 * Math.cos(am), cy + 40 * Math.sin(am) + 5, lt, "f-accent f-txt", "middle", 13) : "");
return svg(300, 180, g, "polygone régulier");
};



FIG.simTri = function (small, big) {
const N = FIG.num, sv = small.map(N);
let ang = sv.every((v) => v) ? FIG.solveTri([sv[1], sv[2], sv[0]], [null, null, null]) : null;
if (!ang) ang = [Math.atan2(70, 30) * 180 / Math.PI, Math.atan2(70, 60) * 180 / Math.PI];
let k = 2; for (let i = 0; i < 3; i++) if (sv[i] && N(big[i])) { k = N(big[i]) / sv[i]; break; }
k = Math.max(1.2, Math.min(3, k));
const a = FIG.triPts(ang[0], ang[1], 0, 0, 1, 1e6), lo = Math.min(a[0][0], a[2][0]), wd = Math.max(a[1][0], a[2][0]) - lo, ht = a[0][1] - a[2][1];
const u = Math.min(250 / (wd * (1 + k)), 125 / (k * ht)), place = (ox, kk) => a.map((p) => [ox + (p[0] - lo) * u * kk, 150 - (a[0][1] - p[1]) * u * kk]);
const A1 = place(20, 1), A2 = place(20 + wd * u + 34, k);
let g = P(A1) + P(A2);
const lab = (T, ls) => { const G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3]; return FIG.sideLab(T[0], T[1], G, ls[0], "f-txt", 13) + FIG.sideLab(T[1], T[2], G, ls[1], "f-txt", 13) + FIG.sideLab(T[0], T[2], G, ls[2], "f-txt", 13); };
return svg(320, 176, g + lab(A1, small) + lab(A2, big), "triangles semblables");
};

FIG.urn = function (counts) {

const COL = { rouge: "#e03b3b", bleue: "#2f6fe0", verte: "#2fa35a", jaune: "#f2c230", noire: "#2b2b2b", blanche: "#ffffff", orange: "#f08a24", violette: "#8a4fd0" };
const fill = (nm) => COL[nm.replace(/s$/, "")] || "#999999", names = Object.keys(counts);
const ball = (x, y, r, nm) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill(nm) + '" stroke="#1d2b4f" stroke-width="1"/>';
let g = '<path d="M60,40 L60,150 Q60,170 80,170 L220,170 Q240,170 240,150 L240,40" class="f-line" fill="none" stroke-width="2"/>', k = 0;
names.forEach((nm) => { for (let i = 0; i < counts[nm]; i++, k++) g += ball(80 + (k % 8) * 20, 155 - Math.floor(k / 8) * 20, 8, nm); });
g += names.map((nm, ci) => ball(262, 60 + ci * 22, 6, nm) + t(272, 64 + ci * 22, nm, "f-txt", "start", 11)).join("");
return svg(320, 180, g, "urne");
};

FIG.triLines = function (kind, labs = {}) {

const aA = labs.A ? /^\s*(\d+(?:[.,]\d+)?)\s*°/.exec(labs.A) : null, al = aA ? +aA[1].replace(",", ".") : null;
const [A, B, C] = al && al > 5 && al < 170 ? FIG.triPts(al, (180 - al) * 0.4, 30, 30, 260, 120) : [[30, 150], [290, 150], [120, 30]], Mb = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], Ma = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], Mc = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
let g = P([A, B, C]) + t(A[0] - 10, A[1] + 14, "A") + t(B[0] + 10, B[1] + 14, "B") + t(C[0], C[1] - 8, "C");
if (kind === "medianes") {
g += L(A[0], A[1], Ma[0], Ma[1], "f-line", 'stroke-dasharray="4 4"') + L(B[0], B[1], Mb[0], Mb[1], "f-line", 'stroke-dasharray="4 4"') + L(C[0], C[1], Mc[0], Mc[1], "f-line", 'stroke-dasharray="4 4"');
const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
g += '<circle cx="' + G[0] + '" cy="' + G[1] + '" r="4" class="f-dot"/>' + t(G[0] + 8, G[1] - 6, "G", "f-txt", "start") + t(Mc[0], Mc[1] + 16, "M");
if (labs.m) g += t((C[0] + Mc[0]) / 2 - 8, (C[1] + Mc[1]) / 2, labs.m, "f-accent f-txt", "end", 12);
} else {
const a = Math.hypot(B[0] - A[0], B[1] - A[1]), b = Math.hypot(C[0] - A[0], C[1] - A[1]), c = Math.hypot(B[0] - C[0], B[1] - C[1]);
const I = [(c * A[0] + b * B[0] + a * C[0]) / (a + b + c), (c * A[1] + b * B[1] + a * C[1]) / (a + b + c)];
g += L(B[0], B[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"') + L(C[0], C[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"') + L(A[0], A[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"');
g += '<circle cx="' + I[0] + '" cy="' + I[1] + '" r="4" class="f-dot"/>' + t(I[0], I[1] + 18, "I");
if (labs.A) { const r = al ? (al * Math.PI) / 720 : 0.1; g += (al ? FIG.arcMark(A, B, C, 20) : "") + (al > 60 ? t((A[0] - 8).toFixed(1), (A[1] - 12).toFixed(1), labs.A, "f-accent f-txt", "end") : t((A[0] + 44 * Math.cos(r)).toFixed(1), (A[1] - 44 * Math.sin(r) + 4).toFixed(1), labs.A, "f-accent f-txt", "start")); }
}
return svg(320, 176, g, "droites remarquables");
};
})();


Object.assign(GEN, {

decim(d) {
if (d === 1) {
const n0 = R.int(1000, 99999); if (n0 % 10 === 0 || n0 % 100 < 10) return GEN.decim(1);
const v = n0 / 1000, k = R.pick([1, 2]), r = Math.round(v * 10 ** k) / 10 ** k;
return { q: "Arrondis " + M(dec(v)) + " au " + (k === 1 ? "dixième" : "centième") + ".", spec: { kind: "value", value: r }, sol: "On regarde le chiffre suivant : " + M(dec(v) + " \\approx " + dec(r)) + "." };
}
if (d === 2) {
const a = R.int(11, 99) / 10, b = R.int(11, 49) / 10, op = R.pick(["\\cdot", ":"]);
if (op === ":") { const q = R.int(11, 99) / 10; return { q: "Calcule sans calculatrice : " + M(dec(q * b) + " : " + dec(b)) + ".", spec: { kind: "value", value: q }, sol: M(dec(q * b) + " : " + dec(b) + " = " + dec(q)) + " (on peut multiplier les deux nombres par 10)." }; }
return { q: "Calcule sans calculatrice : " + M(dec(a) + " \\cdot " + dec(b)) + ".", spec: { kind: "value", value: +(a * b).toFixed(4) }, sol: M(Math.round(a * 10) + " \\cdot " + Math.round(b * 10) + " = " + Math.round(a * 10) * Math.round(b * 10)) + ", puis 2 chiffres après la virgule : " + M(dec(+(a * b).toFixed(4))) + "." };
}
const n1 = R.int(2, 5), p1 = R.int(115, 395) / 100, n2 = R.int(2, 4), p2 = R.int(45, 180) / 100, tot = +(n1 * p1 + n2 * p2).toFixed(2), billet = tot < 20 ? 20 : 50;
return { q: "Tu achètes " + M(n1) + " cahiers à " + M(dec(p1)) + " CHF et " + M(n2) + " stylos à " + M(dec(p2)) + " CHF. Tu paies avec un billet de " + M(billet) + " CHF. Combien te rend-on (en CHF) ?", spec: { kind: "value", value: +(billet - tot).toFixed(2) }, sol: M(n1 + " \\cdot " + dec(p1) + " + " + n2 + " \\cdot " + dec(p2) + " = " + dec(tot)) + " ; " + M(billet + " - " + dec(tot) + " = " + dec(+(billet - tot).toFixed(2))) + " CHF." };
},

unites(d) {
if (d === 1) {
const c = R.pick([["km", "m", 1000], ["m", "cm", 100], ["kg", "g", 1000], ["m", "mm", 1000], ["t", "kg", 1000], ["cm", "mm", 10]]), v = R.int(12, 950) / 100, rev = R.rand() < 0.5;
if (rev) return { q: "Convertis " + M(dec(v * c[2]) + "\\ \\text{" + c[1] + "}") + " en " + c[0] + ".", spec: { kind: "value", value: v }, sol: M(dec(v * c[2]) + " : " + c[2] + " = " + dec(v)) + " " + c[0] + "." };
return { q: "Convertis " + M(dec(v) + "\\ \\text{" + c[0] + "}") + " en " + c[1] + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: M("1\\ \\text{" + c[0] + "} = " + c[2] + "\\ \\text{" + c[1] + "}") + " : " + M(dec(v) + " \\cdot " + c[2] + " = " + nb(v * c[2])) + "." };
}
if (d === 2) {
const c = R.pick([["m^2", "cm^2", 10000], ["dm^2", "cm^2", 100], ["km^2", "m^2", 1000000], ["ha", "m^2", 10000], ["m^2", "dm^2", 100]]), v = R.int(2, 95) / 10;
return { q: "Convertis " + M(dec(v) + "\\ \\text{" + c[0].replace("^2", "") + "}" + (c[0].includes("^2") ? "^2" : "")) + " en " + M("\\text{" + c[1].replace("^2", "") + "}^2") + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: M("1\\ \\text{" + c[0].replace("^2", "") + "}" + (c[0].includes("^2") ? "^2" : "") + " = " + nb(c[2]) + "\\ \\text{" + c[1].replace("^2", "") + "}^2") + " : " + M(dec(v) + " \\cdot " + nb(c[2]) + " = " + nb(v * c[2])) + "." };
}
const c = R.pick([["m^3", "L", 1000], ["dm^3", "mL", 1000], ["cm^3", "L", 0.001], ["L", "cm^3", 1000], ["hL", "L", 100], ["m^3", "dm^3", 1000]]), v = c[2] < 1 ? 50 * R.int(3, 60) : R.int(2, 95) / 10;
const U = (u) => (u.includes("^3") ? "\\text{" + u.replace("^3", "") + "}^3" : "\\text{" + u + "}");
return { q: "Convertis " + M(dec(v) + "\\ " + U(c[0])) + " en " + M(U(c[1])) + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: "Rappel : " + M("1\\ \\text{dm}^3 = 1\\ \\text{L}") + ". " + M(nb(v) + "\\ " + U(c[0]) + " = " + nb(v * c[2]) + "\\ " + U(c[1])) + "." };
},

angtri(d) {
if (d === 1) {
const a = R.int(25, 80), b = R.int(25, 150 - a);
return { fig: FIG.triAngles([a + "°", b + "°", "?"]), q: "Dans un triangle, deux angles mesurent " + M(a + "°") + " et " + M(b + "°") + ". Que mesure le troisième (en degrés) ?", spec: { kind: "value", value: 180 - a - b }, sol: "La somme des angles d'un triangle vaut " + M("180°") + " : " + M("180 - " + a + " - " + b + " = " + (180 - a - b)) + "°." };
}
if (d === 2) {
const s = 2 * R.int(10, 70), base = (180 - s) / 2;
if (R.rand() < 0.5) return { fig: FIG.triAngles(["?", "?", s + "°"]), q: "Un triangle " + M("ABC") + " est isocèle en " + M("C") + " et " + M("\\widehat{C} = " + s + "°") + ". Que mesure " + M("\\widehat{A}") + " (en degrés) ?", spec: { kind: "value", value: base }, sol: "Les deux angles à la base sont égaux : " + M("\\frac{180 - " + s + "}{2} = " + base) + "°." };
return { fig: FIG.triAngles([base + "°", "", "?"]), q: "Un triangle " + M("ABC") + " est isocèle en " + M("C") + " et " + M("\\widehat{A} = " + base + "°") + ". Que mesure l'angle au sommet " + M("\\widehat{C}") + " (en degrés) ?", spec: { kind: "value", value: s }, sol: M("\\widehat{B} = \\widehat{A} = " + base + "°") + " ; " + M("\\widehat{C} = 180 - 2 \\cdot " + base + " = " + s) + "°." };
}
const a = R.int(60, 120), b = R.int(50, 120), c = R.int(50, 120), x = 360 - a - b - c;
if (x < 30 || x > 170) return GEN.angtri(3);
return { fig: FIG.quadAngles([a + "°", b + "°", c + "°", "?"]), q: "Un quadrilatère a trois angles de " + M(a + "°") + ", " + M(b + "°") + " et " + M(c + "°") + ". Que mesure le quatrième (en degrés) ?", spec: { kind: "value", value: x }, sol: "Un quadrilatère se découpe en deux triangles : somme " + M("360°") + ". " + M("360 - " + a + " - " + b + " - " + c + " = " + x) + "°." };
},

arith(d) {
const g = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
let p, q; do { p = R.int(2, 9); q = R.int(2, 9); } while (p === q || gcd(p, q) !== 1);
if (d === 1) return { q: "Détermine le PGDC de " + M(g * p) + " et " + M(g * q) + ".", spec: { kind: "value", value: g }, traps: [TRAP(g * p * q, "Ça, c'est le PPMC (le plus petit multiple commun). Le PGDC est le plus grand nombre qui divise les deux."), TRAP(g * p * g * q, "C'est le produit des deux nombres. Le PGDC est un diviseur commun : il est plus petit que chacun d'eux.")], sol: M(g * p + " = " + g + " \\cdot " + p) + " et " + M(g * q + " = " + g + " \\cdot " + q) + " : PGDC " + M("= " + g) + ".", guide: pgdcGuide(g * p, g * q, g) };
if (d === 2) return { q: "Détermine le PPMC de " + M(g * p) + " et " + M(g * q) + ".", spec: { kind: "value", value: g * p * q }, traps: [TRAP(g, "Ça, c'est le PGDC (le plus grand diviseur commun). Le PPMC est le plus petit multiple commun : il est plus grand que les deux nombres."), TRAP(g * p * g * q, "Le produit est bien un multiple commun, mais pas le plus petit : divise-le par le PGDC.")], sol: "PPMC " + M("= \\frac{" + g * p + " \\cdot " + g * q + "}{\\text{PGDC}} = \\frac{" + g * p * g * q + "}{" + g + "} = " + g * p * q) + ".",
guide: [GS("D'abord le PGDC de " + M(g * p) + " et " + M(g * q) + " : ?", g, M(g * p + " = " + g + " \\cdot " + p) + ", " + M(g * q + " = " + g + " \\cdot " + q) + " : PGDC " + M("= " + g) + "."), GS("Le produit des deux nombres : " + M(g * p + " \\cdot " + g * q) + " = ?", g * p * g * q, M(g * p + " \\cdot " + g * q + " = " + g * p * g * q) + "."), GS("PPMC = produit ÷ PGDC. Combien ?", g * p * q, M(g * p * g * q + " : " + g + " = " + g * p * q) + ".")] };
if (R.rand() < 0.5) {
const a = R.pick([6, 8, 9, 10, 12, 15]), b = R.pick([4, 6, 10, 14, 16, 20]); if (a === b) return GEN.arith(3);
const l = (a * b) / gcd(a, b);
return { q: "Deux bus partent ensemble de la gare à 8 h. L'un repart toutes les " + M(a) + " minutes, l'autre toutes les " + M(b) + " minutes. Dans combien de minutes repartiront-ils de nouveau ensemble ?", spec: { kind: "value", value: l }, traps: [TRAP(a * b, "Le produit " + M(a + " \\cdot " + b) + " est un moment où ils repartent ensemble, mais pas le premier : cherche le PPMC."), ...(gcd(a, b) > 1 ? [TRAP(gcd(a, b), "C'est le PGDC. On cherche un nombre de minutes multiple des deux durées : le PPMC.")] : [])], sol: "C'est le PPMC de " + M(a) + " et " + M(b) + " : " + M(l) + " minutes.",
guide: [GS("Ils repartent ensemble après un nombre de minutes multiple de " + M(a) + " et de " + M(b) + " : le plus petit, c'est le PPMC. D'abord le PGDC de " + M(a) + " et " + M(b) + " : ?", gcd(a, b), "PGDC " + M("= " + gcd(a, b)) + "."), GS("PPMC " + M("= \\frac{" + a + " \\cdot " + b + "}{" + gcd(a, b) + "}") + " = ?", l, M("\\frac{" + a * b + "}{" + gcd(a, b) + "} = " + l) + " minutes.")] };
}
return { fig: FIG.tiles(g * p, g * q, g * p + " cm", g * q + " cm"), q: "On veut paver un rectangle de " + M(g * p) + " cm sur " + M(g * q) + " cm avec des carrés tous identiques, les plus grands possible. Quel est le côté d'un carré (en cm) ?", spec: { kind: "value", value: g }, traps: [TRAP(g * p * q, "C'est le PPMC. Le côté du carré doit diviser les deux longueurs : c'est le PGDC.")], sol: "Le côté divise les deux longueurs et doit être le plus grand : PGDC " + M("= " + g) + " cm.", guide: pgdcGuide(g * p, g * q, g) };
},

diagr(d) {
if (d === 1) {
const n = R.pick([4, 5, 6]), xs = Array.from({ length: n }, () => R.int(2, 20)), sum = xs.reduce((a, b) => a + b, 0);
if ((sum * 2) % n) return GEN.diagr(1);
return { guide: [GS("Somme des valeurs ?", sum, M(xs.join(" + ") + " = " + sum) + "."), GS("Moyenne = somme ÷ nombre de valeurs (" + n + ") ?", sum / n, M(sum + " : " + n + " = " + dec(sum / n)) + ".")], q: "Calcule la moyenne de la série : " + M(xs.join(" ; ")) + ".", spec: { kind: "value", value: sum / n },
traps: [TRAP(sum, "C'est la somme des valeurs. Pour la moyenne, divise-la par le nombre de valeurs (" + n + ")."), TRAP(((s) => n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2)([...xs].sort((x, y) => x - y)), "Ça, c'est la médiane (la valeur du milieu). La moyenne, c'est la somme des valeurs divisée par leur nombre.")], sol: M("\\frac{" + xs.join(" + ") + "}{" + n + "} = \\frac{" + sum + "}{" + n + "} = " + dec(sum / n)) + "." };
}
if (d === 2) {
const tot = R.pick([20, 25, 40, 50, 80]), k = R.pick([2, 3, 4, 5, 6, 8, 10]), part = Math.round((tot * k) / 20);
const ang = (part / tot) * 360;
if (!Number.isInteger(ang)) return GEN.diagr(2);
return { guide: [GS("Quelle fraction de la classe vient à vélo ? " + M(part + " : " + tot) + " = ?", part / tot, M("\\frac{" + part + "}{" + tot + "} = " + dec(part / tot)) + "."), GS("Angle = fraction · 360° ?", ang, M(dec(part / tot) + " \\cdot 360° = " + ang + "°") + ".")], q: (tot > 28 ? "Sur " + M(tot) + " élèves interrogés, " : "Dans une classe de " + M(tot) + " élèves, ") + M(part) + " viennent à vélo. Dans un diagramme circulaire, quel angle (en degrés) a le secteur « vélo » ?", spec: { kind: "value", value: ang }, traps: [TRAP((part / tot) * 100, "C'est le pourcentage. Le disque entier fait 360°, pas 100 : multiplie la fraction par 360°.")], sol: M("\\frac{" + part + "}{" + tot + "} \\cdot 360° = " + ang + "°") + "." };
}
const notes = [4, 4.5, 5, 5.5, 6], eff = notes.map(() => R.int(1, 6));
const n = eff.reduce((a, b) => a + b, 0); if (n < 8) return GEN.diagr(3);
const s = notes.reduce((a, v, i) => a + v * eff[i], 0), m = Math.round((Math.round(2 * s) * 50) / n) / 100;
return { guide: [GS("Nombre d'élèves ?", n, M(eff.join(" + ") + " = " + n) + "."), GS("Somme pondérée (chaque note · son effectif) ?", s, M(notes.map((v, i) => dec(v) + " \\cdot " + eff[i]).join(" + ") + " = " + dec(s)) + "."), GS("Moyenne au centième ?", m, M(dec(s) + " : " + n + " \\approx " + dec(m.toFixed(2))) + ".", 0.01)], q: "Notes d'un test : " + notes.map((v, i) => M(dec(v)) + " (" + eff[i] + " élève" + (eff[i] > 1 ? "s" : "") + ")").join(", ") + ". Calcule la moyenne de la classe, au centième.", spec: { kind: "value", value: m, round: 0.01 }, traps: [TRAP(5, "Tu as fait la moyenne des 5 notes sans tenir compte du nombre d'élèves : chaque note compte autant de fois que son effectif."), TRAP(s / 5, "Tu as divisé par 5 (le nombre de notes différentes). Il faut diviser par le nombre d'élèves : " + n + ".")], sol: "Somme pondérée " + M(dec(s)) + " pour " + M(n) + " élèves : " + M(dec(s) + " : " + n + " \\approx " + dec(m.toFixed(2))) + "." };
},

aires(d) {
if (d === 1) {
const b = R.int(3, 15), h = 2 * R.int(2, 8);
if (R.rand() < 0.5) return { fig: FIG.triangleFig(b + " cm", h + " cm"), q: "Calcule l'aire d'un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: (b * h) / 2 }, sol: M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm²." };
const L = R.int(4, 15), l = R.int(2, 9);
return { fig: FIG.rectFig(L, l, L + " cm", l + " cm"), q: "Calcule le périmètre d'un rectangle de " + M(L) + " cm sur " + M(l) + " cm (en cm).", spec: { kind: "value", value: 2 * (L + l) }, sol: M("2 \\cdot (" + L + " + " + l + ") = " + 2 * (L + l)) + " cm." };
}
if (d === 2) {
const B = R.int(6, 14), b = R.int(2, B - 2), h = 2 * R.int(2, 6);
if (R.rand() < 0.5) return { fig: FIG.trapezoid(B + " cm", b + " cm", h + " cm"), q: "Calcule l'aire d'un trapèze de bases " + M(B) + " cm et " + M(b) + " cm, de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: ((B + b) * h) / 2 }, sol: M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + ((B + b) * h) / 2) + " cm²." };
const d1 = 2 * R.int(2, 8), d2 = R.int(3, 12);
return { q: "Calcule l'aire d'un losange dont les diagonales mesurent " + M(d1) + " cm et " + M(d2) + " cm (en cm²).", spec: { kind: "value", value: (d1 * d2) / 2 }, sol: "Le losange se découpe en 4 triangles rectangles : " + M("\\frac{" + d1 + " \\cdot " + d2 + "}{2} = " + (d1 * d2) / 2) + " cm²." };
}
const A = 2 * R.int(6, 40), b = R.pick([4, 6, 8, 10, 12]);
if (R.rand() < 0.5) return { fig: FIG.triangleFig(b + " cm", "h = ?"), q: "Un triangle a une aire de " + M(A) + " cm² et une base de " + M(b) + " cm. Calcule la hauteur correspondante (en cm).", spec: { kind: "value", value: (2 * A) / b }, sol: M("h = \\frac{2A}{b} = \\frac{" + 2 * A + "}{" + b + "} = " + ratT((2 * A) / b)) + " cm." };
const L = R.int(6, 14), l = R.int(4, 9), c = R.int(2, Math.min(l, 5) - 1 || 2);
if (c >= l || c >= L) return GEN.aires(3);
return { fig: FIG.rectFig(L, l, L + " cm", l + " cm"), q: "Dans un rectangle de " + M(L) + " cm sur " + M(l) + " cm, on découpe un carré de côté " + M(c) + " cm dans un coin. Quelle est l'aire de la figure restante (en cm²) ?", spec: { kind: "value", value: L * l - c * c }, sol: M(L + " \\cdot " + l + " - " + c + "^2 = " + (L * l - c * c)) + " cm²." };
},

vitesse(d) {
if (d === 1) {
const v = 10 * R.int(3, 12), t = R.int(2, 5);
return { q: "Une voiture parcourt " + M(v * t) + " km en " + M(t) + " h. Quelle est sa vitesse moyenne (en km/h) ?", spec: { kind: "value", value: v }, sol: M("v = \\frac{" + v * t + "}{" + t + "} = " + v) + " km/h." };
}
if (d === 2) {
const v = R.pick([48, 72, 80, 90, 120]), mins = R.pick([15, 20, 30, 40, 45]), dist = (v * mins) / 60;
return { q: "À " + M(v) + " km/h, combien de minutes faut-il pour parcourir " + M(dec(dist)) + " km ?", spec: { kind: "value", value: mins }, sol: M("t = \\frac{" + dec(dist) + "}{" + v + "}\\ \\text{h} = " + mins) + " min." };
}
const [v1, v2, dd] = R.pick([[40, 60, 120], [60, 120, 120], [30, 60, 60], [60, 90, 180], [40, 120, 120], [60, 40, 240], [90, 60, 180]]);
const tt = dd / v1 + dd / v2, vm = (2 * dd) / tt;
return { q: "Une voiture fait un aller de " + M(dd) + " km à " + M(v1) + " km/h et le retour à " + M(v2) + " km/h. Quelle est sa vitesse moyenne sur l'ensemble du trajet (en km/h) ?", spec: { kind: "value", value: vm }, sol: "Durée totale " + M(dec(dd / v1) + " + " + dec(dd / v2) + " = " + dec(tt)) + " h pour " + M(2 * dd) + " km : " + M("v = \\frac{" + 2 * dd + "}{" + dec(tt) + "} = " + ratT(vm)) + " km/h (et non la moyenne des deux vitesses)." };
},


disque(d) {
const r = R.int(2, 12);
if (d === 1) return { fig: FIG.disk("r = " + r + " cm"), guide: [GS("Diamètre " + M("d = 2r") + " (en cm) ?", 2 * r, M("d = 2 \\cdot " + r + " = " + 2 * r) + " cm."), GS("Périmètre " + M("P = \\pi d") + " (au centième) ?", 2 * Math.PI * r, M("P = " + 2 * r + "\\pi \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm.", 0.01)], q: "Calcule le périmètre d'un cercle de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: 2 * Math.PI * r, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * r * r, "Ça, c'est l'aire " + M("\\pi r^2") + ". Le périmètre vaut " + M("2\\pi r") + "."), TRAP(Math.PI * r, "Le périmètre vaut " + M("2\\pi r") + " (ou " + M("\\pi \\cdot d") + ") : n'oublie pas le facteur 2.")], sol: M("P = 2\\pi r = " + 2 * r + "\\pi \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm." };
if (d === 2) {
if (R.rand() < 0.5) return { fig: FIG.disk("r = " + r + " cm"), guide: [GS(M("r^2") + " = ?", r * r, M(r + "^2 = " + r * r) + "."), GS("Aire " + M("A = \\pi r^2") + " (au centième) ?", Math.PI * r * r, M("A = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01)], q: "Calcule l'aire d'un disque de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, traps: [TRAP(2 * Math.PI * r, "Ça, c'est le périmètre " + M("2\\pi r") + ". L'aire vaut " + M("\\pi r^2") + "."), TRAP(Math.PI * 4 * r * r, "Tu as mis le diamètre au carré : l'aire vaut " + M("\\pi r^2") + ", avec le rayon.")], sol: M("A = \\pi r^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
const D = 2 * r; return { fig: FIG.disk("d = " + D + " cm"), guide: [GS("Rayon (la moitié du diamètre, en cm) ?", r, M("r = " + D + " : 2 = " + r) + " cm."), GS(M("r^2") + " = ?", r * r, M(r + "^2 = " + r * r) + "."), GS("Aire " + M("A = \\pi r^2") + " (au centième) ?", Math.PI * r * r, M("A = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01)], q: "Un disque a un diamètre de " + M(D) + " cm. Calcule son aire (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * D * D, "Tu as pris le diamètre comme rayon. Le rayon est la moitié : " + M("r = " + D + " : 2 = " + r) + " cm."), TRAP(Math.PI * D, "Ça, c'est le périmètre " + M("\\pi \\cdot d") + ". L'aire vaut " + M("\\pi r^2") + ".")], sol: "Rayon " + M(r) + " cm ; " + M("A = \\pi \\cdot " + r + "^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
}
const a = R.pick([30, 45, 60, 72, 90, 120, 135, 150, 240]);
if (R.rand() < 0.5) return { fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Aire du disque entier (au centième) ?", Math.PI * r * r, M("\\pi \\cdot " + r + "^2 \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01), GS("Le secteur est quelle fraction du disque ? " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M("\\frac{" + a + "}{360} = " + ratT(a / 360)) + "."), GS("Aire du secteur (au centième) ?", (Math.PI * r * r * a) / 360, M(ratT((r * r * a) / 360) + "\\pi \\approx " + dec(((Math.PI * r * r * a) / 360).toFixed(2))) + " cm².", 0.01)], q: "Calcule l'aire d'un secteur circulaire de rayon " + M(r) + " cm et d'angle " + M(a + "°") + " (au centième, en cm²).", spec: { kind: "value", value: (Math.PI * r * r * a) / 360, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * r * r, "C'est l'aire du disque entier. Le secteur n'en est qu'une part : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TRAP((2 * Math.PI * r * a) / 360, "Ça, c'est la longueur de l'arc (avec " + M("2\\pi r") + "). Pour l'aire, on part de " + M("\\pi r^2") + ".")], sol: M("A = \\pi r^2 \\cdot \\frac{" + a + "}{360} = " + ratT((r * r * a) / 360) + "\\pi \\approx " + dec(((Math.PI * r * r * a) / 360).toFixed(2))) + " cm²." };
return { fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Périmètre du cercle entier (au centième) ?", 2 * Math.PI * r, M("2\\pi \\cdot " + r + " \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm.", 0.01), GS("L'arc est quelle fraction du cercle ? " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M("\\frac{" + a + "}{360} = " + ratT(a / 360)) + "."), GS("Longueur de l'arc (au centième) ?", (2 * Math.PI * r * a) / 360, M(ratT((2 * r * a) / 360) + "\\pi \\approx " + dec(((2 * Math.PI * r * a) / 360).toFixed(2))) + " cm.", 0.01)], q: "Calcule la longueur de l'arc d'un secteur de rayon " + M(r) + " cm et d'angle " + M(a + "°") + " (au centième, en cm).", spec: { kind: "value", value: (2 * Math.PI * r * a) / 360, round: 0.01, exactOk: true }, traps: [TRAP(2 * Math.PI * r, "C'est le périmètre du cercle entier. L'arc n'en est qu'une part : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TRAP((Math.PI * r * r * a) / 360, "Ça, c'est l'aire du secteur (avec " + M("\\pi r^2") + "). Pour l'arc, on part du périmètre " + M("2\\pi r") + ".")], sol: M("\\ell = 2\\pi r \\cdot \\frac{" + a + "}{360} = " + ratT((2 * r * a) / 360) + "\\pi \\approx " + dec(((2 * Math.PI * r * a) / 360).toFixed(2))) + " cm." };
},

vol(d) {
if (d === 1) {
const a = R.int(2, 12), b = R.int(2, 9), c = R.int(2, 9);
if (R.rand() < 0.3) return { fig: FIG.cube(a + " cm"), q: "Calcule le volume d'un cube d'arête " + M(a) + " cm (en cm³).", spec: { kind: "value", value: a ** 3 }, sol: M("V = " + a + "^3 = " + a ** 3) + " cm³." };
return { fig: FIG.box(a + " cm", b + " cm", c + " cm"), q: "Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", spec: { kind: "value", value: a * b * c }, sol: M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³." };
}
if (d === 2) {
const b = 2 * R.int(2, 7), h = R.int(3, 9), H = R.int(4, 15);
return { fig: FIG.prism(b + " cm", h + " cm", H + " cm"), q: "Un prisme droit a pour base un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm. Sa hauteur (longueur du prisme) est " + M(H) + " cm. Calcule son volume (en cm³).", spec: { kind: "value", value: (b * h * H) / 2 }, sol: "Aire de la base " + M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm² ; " + M("V = " + (b * h) / 2 + " \\cdot " + H + " = " + (b * h * H) / 2) + " cm³." };
}
const r = R.int(2, 9), h = R.int(3, 20);
if (R.rand() < 0.5) return { fig: FIG.cylinder("r = " + r, "h = " + h), q: "Calcule le volume d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r * h, round: 0.01, exactOk: true }, sol: M("V = \\pi r^2 h = " + r * r * h + "\\pi \\approx " + dec((Math.PI * r * r * h).toFixed(2))) + " cm³." };
const L = R.int(2, 9);
return { fig: FIG.cylinder("r = " + r + " cm", "h = ?"), q: "Un cylindre de rayon " + M(r) + " cm contient " + M(dec(L)) + " L. Quelle est sa hauteur, en cm, au dixième ?", spec: { kind: "value", value: (L * 1000) / (Math.PI * r * r), round: 0.1 }, sol: M(dec(L) + "\\ \\text{L} = " + L * 1000 + "\\ \\text{cm}^3") + " ; " + M("h = \\frac{" + L * 1000 + "}{\\pi \\cdot " + r * r + "} \\approx " + dec(((L * 1000) / (Math.PI * r * r)).toFixed(1))) + " cm." };
},

polyreg(d) {
const n = R.pick([5, 6, 8, 9, 10, 12]);
if (d === 1) return { fig: FIG.regPoly(n, "?"), guide: [GS("Les " + n + " angles au centre font le tour complet : combien de degrés en tout ?", 360, "360°."), GS("Un angle au centre : " + M("360 : " + n) + " = ?", 360 / n, M(dec(360 / n) + "°") + ".")], q: "Quelle est la mesure de l'angle au centre d'un polygone régulier à " + M(n) + " côtés (en degrés) ?", spec: { kind: "value", value: 360 / n }, traps: [TRAP(((n - 2) * 180) / n, "Ça, c'est l'angle intérieur (entre deux côtés). L'angle au centre a son sommet au centre : " + M("360° : " + n) + "."), TRAP(180 / n, "Les " + n + " angles au centre font un tour complet : 360°, pas 180°.")], sol: M("\\frac{360°}{" + n + "} = " + dec(360 / n) + "°") + "." };
if (d === 2) return { fig: FIG.regPoly(n, "?", true), guide: [GS("Somme des angles intérieurs " + M("(n - 2) \\cdot 180°") + " = ?", (n - 2) * 180, M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + "."), GS("Un angle : " + M((n - 2) * 180 + " : " + n) + " = ?", ((n - 2) * 180) / n, M(dec(((n - 2) * 180) / n) + "°") + ".")], q: "Quelle est la mesure d'un angle intérieur d'un polygone régulier à " + M(n) + " côtés (l'angle entre deux côtés voisins, marqué sur la figure), en degrés ?", spec: { kind: "value", value: ((n - 2) * 180) / n }, sol: "Somme des angles : " + M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + " ; un angle : " + M(dec(((n - 2) * 180) / n) + "°") + ".",

traps: [TRAP(360 / n, "C'est l'angle au centre (ou l'angle extérieur) : 360° ÷ " + n + ". L'angle intérieur vaut 180° − " + dec(360 / n) + "°."), TRAP((n - 2) * 180, "C'est la somme de tous les angles ; divise-la par " + n + ".")] };
const m = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), a = ((m - 2) * 180) / m;
return { guide: [GS("Angle au centre = 180° − angle intérieur = ?", 180 - a, M("180° - " + dec(a) + "° = " + dec(180 - a) + "°") + "."), GS("Nombre de côtés = " + M("360 : " + dec(180 - a)) + " = ?", m, M(m) + ".")], q: "Un angle intérieur d'un polygone régulier mesure " + M(dec(a) + "°") + ". Combien le polygone a-t-il de côtés ?", spec: { kind: "value", value: m }, traps: [TRAP(+(180 - a).toFixed(6), "Ça, c'est l'angle au centre (ou extérieur). Le nombre de côtés vaut 360° divisé par cet angle."), TRAP(+(360 / a).toFixed(6), "Tu as divisé 360° par l'angle intérieur. Il faut diviser par l'angle au centre : 180° − " + dec(a) + "°.")], sol: "L'angle au centre vaut " + M("180° - " + dec(a) + "° = " + dec(180 - a) + "°") + " ; " + M("n = \\frac{360}{" + dec(180 - a) + "} = " + m) + "." };
},


volcone(d) {
if (d === 1) {
const c = R.int(2, 9), h = 3 * R.int(1, 5);
return { fig: FIG.pyramid(c + " cm", "h = " + h), q: "Calcule le volume d'une pyramide à base carrée de côté " + M(c) + " cm et de hauteur " + M(h) + " cm (en cm³).", spec: { kind: "value", value: (c * c * h) / 3 }, sol: M("V = \\frac{1}{3} \\cdot " + c + "^2 \\cdot " + h + " = " + (c * c * h) / 3) + " cm³." };
}
if (d === 2) {
const r = R.int(1, 8), h = 3 * R.int(1, 5);
if (R.rand() < 0.5) return { fig: FIG.cone("r = " + r, "h = " + h), q: "Calcule le volume d'un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01, exactOk: true }, sol: M("V = \\frac{1}{3}\\pi r^2 h = " + (r * r * h) / 3 + "\\pi \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
return { fig: FIG.sphere("r = " + r), q: "Calcule le volume d'une boule de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: (4 / 3) * Math.PI * r ** 3, round: 0.01, exactOk: true }, sol: M("V = \\frac{4}{3}\\pi r^3 = " + ratT((4 * r ** 3) / 3) + "\\pi \\approx " + dec(((4 / 3) * Math.PI * r ** 3).toFixed(2))) + " cm³." };
}
if (R.rand() < 0.5) {
const r = R.int(3, 9), g = r + R.int(2, 6), h = Math.sqrt(g * g - r * r);
return { fig: FIG.cone("r = " + r, "g = " + g), q: "Un cône a un rayon de " + M(r) + " cm et une génératrice de " + M(g) + " cm. Calcule son volume, au centième (en cm³).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01 }, sol: "Hauteur par Pythagore : " + M("h = \\sqrt{" + g + "^2 - " + r + "^2} = \\sqrt{" + (g * g - r * r) + "}") + " ; " + M("V = \\frac{1}{3}\\pi \\cdot " + r * r + " \\cdot h \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
}
const r = R.int(2, 6), h = R.int(4, 12), hc = 3 * R.int(1, 3);
const v = Math.PI * r * r * h + (Math.PI * r * r * hc) / 3;
return { fig: FIG.cylinder("r = " + r, "h = " + h), q: "Une fusée est formée d'un cylindre (rayon " + M(r) + " cm, hauteur " + M(h) + " cm) surmonté d'un cône de même rayon et de hauteur " + M(hc) + " cm. Calcule son volume total, au centième (en cm³).", spec: { kind: "value", value: v, round: 0.01, exactOk: true }, sol: M(r * r * h + "\\pi + " + (r * r * hc) / 3 + "\\pi = " + (r * r * h + (r * r * hc) / 3) + "\\pi \\approx " + dec(v.toFixed(2))) + " cm³." };
},

gquot(d) {
if (d === 1) {
if (R.rand() < 0.5) { const v = 18 * R.int(1, 7); return { q: "Convertis " + M(v) + " km/h en m/s.", spec: { kind: "value", value: v / 3.6 }, sol: M("1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}") + " : " + M(v + " : 3{,}6 = " + dec(v / 3.6)) + " m/s." }; }
const v = 5 * R.int(1, 8); return { q: "Convertis " + M(v) + " m/s en km/h.", spec: { kind: "value", value: v * 3.6 }, sol: M(v + " \\cdot 3{,}6 = " + dec(v * 3.6)) + " km/h." };
}
if (d === 2) {
const m = R.pick([[2.7, "d'aluminium", "de l'aluminium"], [7.9, "de fer", "du fer"], [11.3, "de plomb", "du plomb"], [0.9, "de glace", "de la glace"], [19.3, "d'or", "de l'or"]]), V = R.int(5, 80);
if (R.rand() < 0.5) return { fig: FIG.box("", "", ""), q: "Un bloc " + m[1] + " a un volume de " + M(V) + " cm³ et une masse de " + M(dec(+(m[0] * V).toFixed(2))) + " g. Calcule sa masse volumique (en g/cm³).", spec: { kind: "value", value: m[0] }, sol: M("\\rho = \\frac{m}{V} = \\frac{" + dec(+(m[0] * V).toFixed(2)) + "}{" + V + "} = " + dec(m[0])) + " g/cm³." };
return { fig: FIG.box("", "", ""), q: "La masse volumique " + m[2] + " est " + M(dec(m[0])) + " g/cm³. Quelle est la masse d'un bloc de " + M(V) + " cm³ (en g) ?", spec: { kind: "value", value: +(m[0] * V).toFixed(4) }, sol: M("m = \\rho \\cdot V = " + dec(m[0]) + " \\cdot " + V + " = " + dec(+(m[0] * V).toFixed(4))) + " g." };
}
const q = R.pick([5, 8, 10, 12, 15, 20, 25]), V = R.int(2, 9) * 60;
return { q: "Un robinet a un débit de " + M(q) + " L/min. Combien de minutes faut-il pour remplir une cuve de " + M(dec(V / 1000)) + " m³ ?", spec: { kind: "value", value: V / q }, sol: M(dec(V / 1000) + "\\ \\text{m}^3 = " + V + "\\ \\text{L}") + " ; " + M("t = \\frac{" + V + "}{" + q + "} = " + dec(V / q)) + " min." };
},

formule(d) {
const F = d === 1
? R.pick([
{ f: "v = \\frac{d}{t}", ask: "d", ans: "v*t", sol: "On multiplie par " + M("t") + " : " + M("d = v \\cdot t") },
{ f: "P = 4c", ask: "c", ans: "P/4", sol: M("c = \\frac{P}{4}") },
{ f: "U = R \\cdot I", ask: "I", ans: "U/R", sol: M("I = \\frac{U}{R}") },
{ f: "y = 3x + b", ask: "b", ans: "y - 3x", sol: M("b = y - 3x") },
{ f: "F = m \\cdot a", ask: "a", ans: "F/m", sol: "On divise par " + M("m") + " : " + M("a = \\frac{F}{m}") },
{ f: "p = \\frac{F}{S}", ask: "F", ans: "p*S", sol: "On multiplie par " + M("S") + " : " + M("F = p \\cdot S") },
{ f: "E = m \\cdot g \\cdot h", ask: "h", ans: "E/(m*g)", sol: "On divise par " + M("m \\cdot g") + " : " + M("h = \\frac{E}{m g}") },
{ f: "P = a + b + c", ask: "c", ans: "P - a - b", sol: M("c = P - a - b") },
])
: d === 2
? R.pick([
{ f: "A = \\frac{b \\cdot h}{2}", ask: "h", ans: "2A/b", sol: "On multiplie par 2 puis on divise par " + M("b") + " : " + M("h = \\frac{2A}{b}") },
{ f: "P = 2(x + y)", ask: "y", ans: "P/2 - x", sol: M("\\frac{P}{2} = x + y") + " donc " + M("y = \\frac{P}{2} - x") },
{ f: "v = \\frac{d}{t}", ask: "t", ans: "d/v", sol: M("t = \\frac{d}{v}") },
{ f: "y = mx + h", ask: "m", ans: "(y - h)/x", sol: M("mx = y - h") + " donc " + M("m = \\frac{y - h}{x}") },
{ f: "C = 2\\pi r", ask: "r", ans: "C/(2*pi)", sol: "On divise par " + M("2\\pi") + " : " + M("r = \\frac{C}{2\\pi}") },
{ f: "M = \\frac{a + b}{2}", ask: "b", ans: "2M - a", sol: M("2M = a + b") + " donc " + M("b = 2M - a") },
{ f: "y = \\frac{k}{x}", ask: "x", ans: "k/y", sol: M("xy = k") + " donc " + M("x = \\frac{k}{y}") },
{ f: "V = a \\cdot b \\cdot c", ask: "c", ans: "V/(a*b)", sol: M("c = \\frac{V}{a b}") },
])
: R.pick([
{ f: "V = \\frac{1}{3}\\pi r^2 h", ask: "h", ans: "3V/(pi*r^2)", sol: M("h = \\frac{3V}{\\pi r^2}") },
{ f: "A = \\pi r^2", ask: "r", ans: "sqrt(A/pi)", sol: M("r^2 = \\frac{A}{\\pi}") + " donc " + M("r = \\sqrt{\\frac{A}{\\pi}}") + " (un rayon est positif)" },
{ f: "A = \\frac{(c + b) \\cdot h}{2}", ask: "b", ans: "2A/h - c", sol: M("c + b = \\frac{2A}{h}") + " donc " + M("b = \\frac{2A}{h} - c") },
{ f: "c^2 = a^2 + b^2", ask: "a", ans: "sqrt(c^2 - b^2)", sol: M("a = \\sqrt{c^2 - b^2}") + " (une longueur est positive)" },
{ f: "E = \\frac{1}{2} m v^2", ask: "v", ans: "sqrt(2E/m)", sol: M("v^2 = \\frac{2E}{m}") + " donc " + M("v = \\sqrt{\\frac{2E}{m}}") + " (une vitesse est positive)" },
{ f: "V = \\pi r^2 h", ask: "r", ans: "sqrt(V/(pi*h))", sol: M("r^2 = \\frac{V}{\\pi h}") + " donc " + M("r = \\sqrt{\\frac{V}{\\pi h}}") },
{ f: "A = \\frac{d \\cdot D}{2}", ask: "D", ans: "2A/d", sol: M("D = \\frac{2A}{d}") },
]);
return { q: "Dans la formule " + M(F.f) + ", exprime " + M(F.ask) + " en fonction des autres lettres. (Écris par exemple « " + F.ask + " = … » ou seulement l'expression ; pour π, utilise la touche π, pour une racine la touche √.)", spec: { kind: "expr", expr: F.ans, pos: true }, canon: F.ans, sol: F.sol + "." };
},

simil(d) {
const k = R.pick([1.5, 2, 2.5, 3, 4]);
if (d === 1) {
const a = R.int(2, 8), b = R.int(3, 9), c = R.int(3, 9);
return { fig: FIG.simTri([a, b, c].map((v) => v + ""), [dec(a * k), "?", ""]), q: "Deux triangles sont semblables. Les côtés du petit mesurent " + M(a) + ", " + M(b) + " et " + M(c) + " cm. Le côté du grand qui correspond à " + M(a) + " cm mesure " + M(dec(a * k)) + " cm. Combien mesure le côté du grand qui correspond à " + M(b) + " cm ?", spec: { kind: "value", value: b * k }, sol: "Rapport " + M("k = \\frac{" + dec(a * k) + "}{" + a + "} = " + dec(k)) + " ; " + M(b + " \\cdot " + dec(k) + " = " + dec(b * k)) + " cm." };
}
if (d === 2) {
const A = R.int(3, 20);
return { q: "On agrandit une figure de rapport " + M(dec(k)) + ". Son aire était de " + M(A) + " cm². Quelle est la nouvelle aire (en cm²) ?", spec: { kind: "value", value: A * k * k }, sol: "Les aires sont multipliées par " + M("k^2 = " + dec(k * k)) + " : " + M(dec(A * k * k)) + " cm²." };
}
const kk = R.pick([2, 3, 4, 5]), A1 = R.int(2, 12);
if (R.rand() < 0.5) return { q: "Deux figures semblables ont pour aires " + M(A1) + " cm² et " + M(A1 * kk * kk) + " cm². Le périmètre de la petite vaut " + M(A1 + 7) + " cm. Quel est le périmètre de la grande (en cm) ?", spec: { kind: "value", value: (A1 + 7) * kk }, sol: M("k^2 = \\frac{" + A1 * kk * kk + "}{" + A1 + "} = " + kk * kk) + " donc " + M("k = " + kk)+ " ; les longueurs sont multipliées par " + M(kk) + " : " + M((A1 + 7) * kk) + " cm." };
return { fig: FIG.box("", "", ""), q: "Une maquette est à l'échelle " + M("1\\,:\\, " + kk * 10) + ". Le volume de la maquette est de " + M(A1) + " cm³. Quel est le volume réel, en litres ?", spec: { kind: "value", value: (A1 * (kk * 10) ** 3) / 1000 }, sol: "Les volumes sont multipliés par " + M("k^3 = " + (kk * 10) ** 3) + " : " + M(A1 * (kk * 10) ** 3 + "\\ \\text{cm}^3 = " + dec((A1 * (kk * 10) ** 3) / 1000) + "\\ \\text{L}") + "." };
},

proba(d) {
if (d === 1) {
const c = { rouges: R.int(2, 6), bleues: R.int(2, 6), vertes: R.int(1, 4) }, n = c.rouges + c.bleues + c.vertes, col = R.pick(["rouges", "bleues", "vertes"]);
return { q: "Une urne contient " + M(c.rouges) + " boules rouges, " + M(c.bleues) + " bleues et " + M(c.vertes) + " vertes. On tire une boule au hasard. Quelle est la probabilité qu'elle soit " + col.slice(0, -1) + " ? (fraction acceptée)", spec: { kind: "value", value: c[col] / n }, sol: "Cas favorables sur cas possibles : " + M("\\frac{" + c[col] + "}{" + n + "}" + (gcd(c[col], n) > 1 ? " = " + frac(c[col], n) : "")) + "." };
}
if (d === 2) {
const s = R.int(3, 11), cnt = 6 - Math.abs(7 - s);
return { q: "On lance deux dés équilibrés et on additionne les points. Quelle est la probabilité d'obtenir " + M(s) + " ? (fraction acceptée)", spec: { kind: "value", value: cnt / 36 }, sol: "Tableau 6 × 6 : " + M(cnt) + " cases donnent " + M(s) + " sur 36, soit " + M(frac(cnt, 36)) + "." };
}
const r = R.int(3, 6), b = R.int(2, 5), n = r + b;
return { q: "Une urne contient " + M(r) + " boules rouges et " + M(b) + " bleues. On tire deux boules sans remise. Quelle est la probabilité d'obtenir deux boules de la même couleur ? (fraction acceptée)", spec: { kind: "value", value: (r * (r - 1) + b * (b - 1)) / (n * (n - 1)) }, sol: "Arbre : " + M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} + \\frac{" + b + "}{" + n + "} \\cdot \\frac{" + (b - 1) + "}{" + (n - 1) + "} = " + frac(r * (r - 1) + b * (b - 1), n * (n - 1))) + "." };
},

probeq(d) {
if (d === 1) {
const n = R.int(5, 40), s = 3 * n + 3;
return { q: "La somme de trois nombres entiers consécutifs vaut " + M(s) + ". Quel est le plus petit ?", spec: { kind: "value", value: n }, sol: M("n + (n + 1) + (n + 2) = " + s + " \\iff 3n + 3 = " + s + " \\iff n = " + n) + "." };
}
if (d === 2) {
if (R.rand() < 0.5) {
const k = 3 * R.int(4, 40), n = (5 * k) / 3;
return { q: "Une personne possède une somme en pièces de 2 francs. Elle l'échange contre des pièces de 5 francs et a alors " + M(k) + " pièces de moins. Quelle somme possède-t-elle (en francs) ?", spec: { kind: "value", value: 2 * n }, sol: M("n") + " pièces de 2 : " + M("2n = 5(n - " + k + ") \\iff 3n = " + 5 * k + " \\iff n = " + n) + " ; somme " + M(2 * n) + " francs." };
}
const a = R.int(8, 16), age = R.int(30, 45), y = R.int(3, 12);
const e = age + y - 2 * y; if (e <= 0 || (age + y) % 2) return GEN.probeq(2);
const enf = (age + y) / 2 - y; if (enf < 1 || enf >= age) return GEN.probeq(2);
return { q: "Un parent a " + M(age) + " ans et son enfant " + M("x") + " ans. Dans " + M(y) + " ans, le parent aura le double de l'âge de l'enfant. Quel âge a l'enfant aujourd'hui ?", spec: { kind: "value", value: enf }, sol: M(age + " + " + y + " = 2(x + " + y + ") \\iff x = " + enf) + "." };
}

const t3 = R.int(0, 2);
if (t3 === 0) { const n = R.int(12, 40), x = R.int(3, n - 3), A = R.pick([12, 15, 18, 20, 24]), E = R.pick([5, 6, 8, 9, 10]), T = A * x + E * (n - x);
return { q: "Un groupe de " + M(n) + " personnes visite un musée. Le billet adulte coûte " + M(A) + " CHF, le billet enfant " + M(E) + " CHF. Le groupe paie " + M(nb(T)) + " CHF en tout. Combien y a-t-il d'adultes ?", spec: { kind: "value", value: x },
sol: M("x") + " adultes et " + M(n + " - x") + " enfants : " + M(A + "x + " + E + "(" + n + " - x) = " + T + " \\iff " + (A - E) + "x = " + (T - E * n) + " \\iff x = " + x) + "." }; }
if (t3 === 1) { const v1 = R.pick([60, 70, 80, 90, 100]), v2 = R.pick([40, 50, 60, 80]), t = R.pick([1.5, 2, 2.5, 3]), D = (v1 + v2) * t;
return { q: "Deux trains partent en même temps de deux villes distantes de " + M(D) + " km et roulent l'un vers l'autre, à " + M(v1) + " km/h et " + M(v2) + " km/h. Au bout de combien d'heures se croisent-ils ?", spec: { kind: "value", value: t },
sol: "En " + M("t") + " heures, ils parcourent ensemble " + M("(" + v1 + " + " + v2 + ")t") + " km : " + M((v1 + v2) + "t = " + D + " \\iff t = " + dec(t)) + " h." }; }
const l = R.int(3, 20), k = R.int(2, 9), P = 2 * (2 * l + k);
return { fig: FIG.rectFig(l + k, l, "?", "?"), q: "Un rectangle a un périmètre de " + M(P) + " cm. Sa longueur dépasse sa largeur de " + M(k) + " cm. Quelle est sa largeur (en cm) ?", spec: { kind: "value", value: l },
sol: "Largeur " + M("x") + ", longueur " + M("x + " + k) + " : " + M("2(x + x + " + k + ") = " + P + " \\iff 4x + " + 2 * k + " = " + P + " \\iff x = " + l) + " cm." };
},


polyop(d) {
let cs, q, sol;
if (d === 1) {
const a = R.nz(-4, 4), b = R.nz(-7, 7), c = R.nz(-4, 4), e = R.nz(-7, 7);
cs = pmul([a, b], [c, e]);
q = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
sol = "Double distributivité : " + M(poly(cs));
} else if (d === 2) {
const a = R.int(2, 5), b = R.nz(-6, 6), c = R.int(1, 4), e = R.int(1, 7);
cs = padd(pmul([a, b], [a, b]), pscale(pmul([c, e], [c, -e]), -1));
q = "(" + lin(a, b) + ")^2 - (" + lin(c, e) + ")(" + lin(c, -e) + ")";
sol = M("(" + lin(a, b) + ")^2 = " + poly(pmul([a, b], [a, b]))) + " et " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ") = " + poly(pmul([c, e], [c, -e]))) + " ; on soustrait : " + M(poly(cs));
} else {
const a = R.pick([1, 2]), b = R.nz(-3, 3), p = R.nz(-4, 4), r = R.nz(-5, 5), s = R.nz(-5, 5);
cs = padd(pmul(pmul([a, b], [a, b]), [a, b]), pscale(pmul([1, p], [1, 0, r]), -1));
q = "(" + lin(a, b) + ")^3 - (" + lin(1, p) + ")(" + poly([1, 0, r]) + ")";
sol = M("(" + lin(a, b) + ")^3 = " + poly(pmul(pmul([a, b], [a, b]), [a, b]))) + " ; " + M("(" + lin(1, p) + ")(" + poly([1, 0, r]) + ") = " + poly(pmul([1, p], [1, 0, r]))) + " ; différence : " + M(poly(ptrim(cs)));
void s;
}
cs = ptrim(cs);
return { q: "Développe et réduis : " + M(q) + ".", spec: { kind: "expr", expr: poly(cs), form: "expanded" }, canon: poly(cs), sol: sol + "." };
},

factor2(d) {
let ex, fac, sol;
if (d === 1) {
if (R.rand() < 0.5) { const a = R.int(2, 6), k = R.int(1, 9); ex = poly([a, 0, -a * k * k]); fac = a + "(x - " + k + ")(x + " + k + ")"; sol = "Mise en évidence de " + M(a) + ", puis " + M("x^2 - " + k * k) + " (différence de carrés)"; }
else { const a = R.int(2, 6), m = R.nz(-9, 9); ex = poly([a, a * m, 0]); fac = a + "x(" + lin(1, m) + ")"; sol = "Mise en évidence de " + M(a + "x"); }
} else if (d === 2) {
const p = R.nz(-7, 7), q = R.nz(-7, 7), a = R.pick([1, 1, 2, 3]);
if (p === q || p === -q) return GEN.factor2(2);
ex = poly(pscale(pmul([1, -p], [1, -q]), a));
fac = (a > 1 ? a : "") + "(" + xm(p) + ")(" + xm(q) + ")";
sol = (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q);
} else {
if (R.rand() < 0.5) {
const p = R.nz(-5, 5), q = R.int(1, 5);
if (Math.abs(p) === q) return GEN.factor2(3);
ex = poly([1, p, -q * q, -p * q * q]);
fac = "(" + lin(1, p) + ")(x - " + q + ")(x + " + q + ")";
sol = "Groupements : " + M("x^2(" + lin(1, p) + ") - " + q * q + "(" + lin(1, p) + ") = (" + lin(1, p) + ")(x^2 - " + q * q + ")") + ", puis différence de carrés";
} else {
let a, b, c, e; do { a = R.int(2, 4); b = R.nz(-5, 5); c = R.int(1, 3); e = R.nz(-5, 5); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(e)) !== 1 || a * e === b * c);
ex = poly(pmul([a, b], [c, e]));
fac = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
sol = "Trinôme : discriminant (ou méthode « produit-somme »), racines " + M(ratT(-b / a)) + " et " + M(ratT(-e / c));
}
}
return { q: "Factorise au maximum dans " + M("\\mathbb{R}") + " : " + M(ex) + ".", spec: { kind: "expr", expr: fac, form: "product" }, canon: fac, sol: sol + " : " + M(fac.replace(/\*/g, "")) + "." };
},

sys2(d) {

const steps = (a, b, r1, c, e, r2, X, Y) => {
const k = a * e - b * c, rhs = r1 * e - r2 * b;
return "On multiplie la 1re équation par " + M(par(e)) + " et la 2e par " + M(par(b)) + ", puis on soustrait pour éliminer " + M("y") + " : " +
M(k + "x = " + rhs) + ", donc " + M("x = " + ratT(X)) + ". On remplace dans la 1re : " + M((b === 1 ? "" : b === -1 ? "-" : b) + "y = " + r1 + " - " + par(a) + " \\cdot " + par(+X.toFixed(6)) + " = " + (r1 - a * X)) + ", donc " + M("y = " + ratT(Y)) + ". Solution : " + M("(" + ratT(X) + " ; " + ratT(Y) + ")") + ".";
};
const x = R.nz(-6, 8), y = R.nz(-6, 8);
const term = (c, v) => (c === 1 ? v : c === -1 ? "-" + v : c + v);
const row = (a, b, r) => term(a, "x") + (b < 0 ? " - " + term(-b, "y") : " + " + term(b, "y")) + " = " + r;
if (d === 1) {
let a, b, c, e; do { a = R.nz(-4, 4); b = R.nz(-4, 4); c = R.nz(-4, 4); e = R.nz(-4, 4); } while (a * e - b * c === 0 || (Math.abs(a) !== 1 && Math.abs(b) !== 1 && Math.abs(c) !== 1 && Math.abs(e) !== 1));
return { q: "Résous le système " + M("\\begin{cases} " + row(a, b, a * x + b * y) + " \\\\ " + row(c, e, c * x + e * y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: steps(a, b, a * x + b * y, c, e, c * x + e * y, x, y) };
}
if (d === 2) {
let a, b, c, e; do { a = R.nz(-7, 7); b = R.nz(-7, 7); c = R.nz(-7, 7); e = R.nz(-7, 7); } while (a * e - b * c === 0 || Math.abs(a) < 2 || Math.abs(b) < 2 || Math.abs(c) < 2 || Math.abs(e) < 2);
const X = R.nz(-5, 5) / 2, Y = R.nz(-6, 6);
const r1 = a * X + b * Y, r2 = c * X + e * Y;
if (!Number.isInteger(r1) || !Number.isInteger(r2)) return GEN.sys2(2);
return { q: "Résous le système " + M("\\begin{cases} " + row(a, b, r1) + " \\\\ " + row(c, e, r2) + " \\end{cases}") + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [X, Y] }, sol: steps(a, b, r1, c, e, r2, X, Y) };
}
const n1 = R.int(4, 9), n2 = n1 + R.int(3, 8), a = R.int(3, 9), b = 5 * R.int(2, 8);
return { q: "Un cinéma propose un abonnement annuel fixe plus un prix réduit par film. Un client qui a vu " + M(n1) + " films a payé " + M(a * n1 + b) + " CHF ; un autre qui en a vu " + M(n2) + " a payé " + M(a * n2 + b) + " CHF. Donne le prix d'un film puis celui de l'abonnement : « prix ; abonnement ».", spec: { kind: "pair", values: [a, b] }, sol: M("\\begin{cases} " + n1 + "a + b = " + (a * n1 + b) + " \\\\ " + n2 + "a + b = " + (a * n2 + b) + " \\end{cases}") + " : soustraction, " + M((n2 - n1) + "a = " + a * (n2 - n1)) + ", donc " + M("a = " + a) + " CHF et " + M("b = " + b) + " CHF." };
},

sys3(d) {
const x = R.nz(-4, 5), y = R.nz(-4, 5), z = R.nz(-4, 5);
const T = (c, v, first) => (c === 0 ? "" : (first ? (c < 0 ? "-" : "") : c < 0 ? " - " : " + ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + v);
const row = (c) => { const s = T(c[0], "x", true) + T(c[1], "y", c[0] === 0) + T(c[2], "z", c[0] === 0 && c[1] === 0); return s + " = " + (c[0] * x + c[1] * y + c[2] * z); };
const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
let m;
if (d === 1) m = [[1, 1, 1], [0, 1, R.nz(-3, 3)], [0, 0, R.nz(-3, 3)]];
else if (d === 2) { do m = [[1, R.int(-2, 2), R.int(-2, 2)], [R.int(-2, 3), R.nz(-2, 3), R.int(-2, 2)], [R.int(-2, 3), R.int(-2, 2), R.nz(-3, 3)]]; while (det(m) === 0); }
else { do m = [0, 1, 2].map(() => [R.nz(-4, 4), R.nz(-4, 4), R.nz(-4, 4)]); while (det(m) === 0 || m.some((r) => r.every((v) => Math.abs(v) === 1))); }

const gauss = (m, rhs, sol, names = ["x", "y", "z"]) => {
const [A, B, C] = m.map((r, i) => r.concat([rhs[i]]));
const lin2 = (r) => T(r[1], names[1], true) + T(r[2], names[2], r[1] === 0) + " = " + r[3];
const comb = (r, p, f) => r.map((v, k) => p * v - f * A[k]);
const B2 = comb(B, A[0], B[0]), C2 = comb(C, A[0], C[0]);
const sB = B[0] === 0 ? "" : "L2 ← " + (A[0] === 1 ? "" : A[0]) + "L2 " + (B[0] < 0 ? "+ " + (B[0] === -1 ? "" : -B[0]) : "- " + (B[0] === 1 ? "" : B[0])) + "L1", sC = C[0] === 0 ? "" : "L3 ← " + (A[0] === 1 ? "" : A[0]) + "L3 " + (C[0] < 0 ? "+ " + (C[0] === -1 ? "" : -C[0]) : "- " + (C[0] === 1 ? "" : C[0])) + "L1";
let t = "On élimine " + M(names[0]) + (sB || sC ? " (" + [sB, sC].filter(Boolean).join(", ") + ")" : "") + " : " + M("\\begin{cases} " + lin2(B2) + " \\\\ " + lin2(C2) + " \\end{cases}") + ". ";
const C3 = B2[1] === 0 ? C2 : C2[1] === 0 ? C2 : C2.map((v, k) => B2[1] * v - C2[1] * B2[k]);
const zRow = B2[1] === 0 ? B2 : C3;
t += "On élimine " + M(names[1]) + " : " + M((zRow[2] === 1 ? "" : zRow[2] === -1 ? "-" : zRow[2]) + names[2] + " = " + zRow[3]) + ", donc " + M(names[2] + " = " + sol[2]) + ". ";
return t + "On remonte : " + M(names[1] + " = " + sol[1]) + ", puis " + M(names[0] + " = " + sol[0]) + ". Solution : " + M("(" + sol.join(" ; ") + ")") + ".";
};
if (d === 3 && R.rand() < 0.5) {
const a = R.int(15, 20), e = R.int(8, 12), s = R.int(10, 14) , na = R.int(1, 4), ne = R.int(1, 4), ns = R.int(1, 4);
const t1 = 2 * a + 3 * e + s, t2 = a + 2 * e + 2 * s, t3 = na * a + ne * e + ns * s;
const mm = [[2, 3, 1], [1, 2, 2], [na, ne, ns]]; if (det(mm) === 0) return GEN.sys3(3);
return { q: "Au cinéma : 2 adultes, 3 enfants et 1 senior paient " + M(t1) + " CHF ; 1 adulte, 2 enfants et 2 seniors paient " + M(t2) + " CHF ; " + na + " adulte" + (na > 1 ? "s" : "") + ", " + ne + " enfant" + (ne > 1 ? "s" : "") + " et " + ns + " senior" + (ns > 1 ? "s" : "") + " paient " + M(t3) + " CHF. Prix adulte, enfant, senior : « a ; e ; s ».", spec: { kind: "pair", values: [a, e, s] }, sol: "Système " + M("\\begin{cases} 2a + 3e + s = " + t1 + " \\\\ a + 2e + 2s = " + t2 + " \\\\ " + (na === 1 ? "" : na) + "a + " + (ne === 1 ? "" : ne) + "e + " + (ns === 1 ? "" : ns) + "s = " + t3 + " \\end{cases}") + ". " + gauss(mm, [t1, t2, t3], [a, e, s], ["a", "e", "s"]) + " (en CHF)" };
}
return { q: "Résous le système " + M("\\begin{cases} " + m.map(row).join(" \\\\ ") + " \\end{cases}") + ". Réponds « x ; y ; z ».", spec: { kind: "pair", values: [x, y, z] }, sol: d === 1 ? "Le système est triangulaire : la 3e équation donne " + M("z = " + z) + ", la 2e " + M("y = " + y) + ", la 1re " + M("x = " + x) + "." : gauss(m, m.map((r) => r[0] * x + r[1] * y + r[2] * z), [x, y, z]) };
},

domaine(d) {
const r = R.nz(-7, 7);
if (d === 1) {
if (R.rand() < 0.5) return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{" + R.nz(-9, 9) + "}{" + xm(r) + "}") + ". (Écris par exemple « R \\ {2} » ou « x ≠ 2 ».)", spec: solsetSpec([[-Infinity, false, r, false], [r, false, Infinity, false]]), sol: "On ne divise pas par 0 : " + M("x \\ne " + r) + ", donc " + M("D = \\mathbb{R} \\setminus \\{" + r + "\\}") + "." };
return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + xm(r) + "}") + ". (Écris par exemple « x >= 2 ».)", spec: solsetSpec([[r, true, Infinity, false]]), sol: "Sous une racine, il faut " + M(xm(r) + " \\ge 0") + " : " + M("D = [" + r + " \\, ; +\\infty[") + "." };
}
if (d === 2) {
if (R.rand() < 0.5) { const k = R.int(1, 7); return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{x}{x^2 - " + k * k + "}") + ".", spec: solsetSpec([[-Infinity, false, -k, false], [-k, false, k, false], [k, false, Infinity, false]]), sol: M("x^2 - " + k * k + " = 0 \\iff x = \\pm " + k) + " : " + M("D = \\mathbb{R} \\setminus \\{-" + k + " ; " + k + "\\}") + "." }; }
const a = -R.int(2, 5), b = R.int(1, 12), z = -b / a;
return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + lin(a, b) + "}") + ".", spec: solsetSpec([[-Infinity, false, z, true]]), sol: M(lin(a, b) + " \\ge 0 \\iff x \\le " + ratT(z)) + " (on divise par " + M(a) + " : on retourne le signe) : " + M("D = ]-\\infty \\, ; " + ratT(z) + "]") + "." };
}
if (R.rand() < 0.5) {
const s = r + R.int(1, 6);
return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{\\sqrt{" + xm(r) + "}}{" + xm(s) + "}") + ".", spec: solsetSpec([[r, true, s, false], [s, false, Infinity, false]]), sol: "Il faut " + M("x \\ge " + r) + " et " + M("x \\ne " + s) + " : " + M("D = [" + r + " ; " + s + "[ \\cup ]" + s + " ; +\\infty[") + "." };
}
const p = R.nz(-6, 4), q = p + R.int(1, 6);
return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + poly([1, -(p + q), p * q]) + "}") + ".", spec: solsetSpec([[-Infinity, false, p, true], [q, true, Infinity, false]]), sol: M(poly([1, -(p + q), p * q]) + " = (" + xm(p) + ")(" + xm(q) + ")") + " est positif à l'extérieur des racines : " + M("D = ]-\\infty ; " + p + "] \\cup [" + q + " ; +\\infty[") + "." };
},

f2(d) {
if (d === 1) {
const p = R.nz(-6, 6), q = R.nz(-6, 6), a0 = R.pick([1, 1, -1, 2, -2, 3, 0.5, -0.5]);
return { q: "Détermine les zéros de " + M("f(x) = " + poly([a0, -a0 * (p + q), a0 * p * q])) + ".", spec: { kind: "set", values: [...new Set([p, q])] }, sol: "Produit-somme ou discriminant : " + M("f(x) = " + (a0 === 1 ? "" : a0 === -1 ? "-" : ratT(a0)) + "(" + xm(p) + ")(" + xm(q) + ")") + ", zéros " + M(p) + " et " + M(q) + "." };
}
if (d === 2) {
const h = R.nz(-4, 4), k = R.int(-6, 6), a = R.pick([1, -1, 2, -2, 3, 0.5, -0.5, 1.5]);
return { q: "Détermine le sommet de la parabole " + M("f(x) = " + poly([a, -2 * a * h, a * h * h + k])) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [h, k] }, sol: M("x_S = -\\frac{b}{2a} = " + h) + " ; " + M("y_S = f(" + h + ") = " + k) + "." };
}
const a = R.pick([-2, 2, 3, -3, 0.5, -0.5, 1.5, -1]), b = R.nz(-7, 7), c = R.int(-5, 5);
const xs = -b / (2 * a), ys = a * xs * xs + b * xs + c;
return { q: "Détermine le sommet de " + M("f(x) = " + poly([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [xs, ys] }, sol: M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + ratT(xs)) + " ; " + M("y_S = f(x_S) = " + ratT(ys)) + "." };
},

f2expr(d) {
if (d === 1) {
let p, q, a; do { p = R.nz(-4, 3); q = R.nz(-3, 4); a = R.pick([-1, 2, -2, 0.5, -0.5, 1]); } while (p === q || Math.abs(a * p * q) > 5);
const f = (x) => a * (x - p) * (x - q), c = a * p * q;
const ex = rat(a) + "*(x" + sg(-p) + ")*(x" + sg(-q) + ")";
return { fig: FIG.plot([{ f }], [[p, 0, ""], [q, 0, ""], [0, c, ""]], { numbers: true, yr: [-6, 6] }), q: "La parabole coupe l'axe des " + M("x") + " en " + M(p) + " et " + M(q) + ", et l'axe des " + M("y") + " en " + M(ratT(c)) + ". Donne l'expression de " + M("f(x)") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M("f(0) = " + cx(p * q) + "a = " + ratT(c)) + " donc " + M("a = " + ratT(a)) + "." };
}
if (d === 2) {
const h = R.nz(-3, 3), k = R.int(-4, 4), a = R.pick([1, -1, 2, -2, 0.5, -0.5]), x1 = h + R.pick([-2, -1, 1, 2]), y1 = a * (x1 - h) ** 2 + k;
const ex = rat(a) + "*(x" + sg(-h) + ")^2" + sg(k);
return { fig: FIG.plot([{ f: (x) => a * (x - h) ** 2 + k }], [[h, k, "S"], [x1, y1, "P"]], { numbers: true, yr: [-6, 6] }), q: "Une parabole a pour sommet " + M("S(" + h + " ; " + k + ")") + " et passe par " + M("P(" + x1 + " ; " + ratT(y1) + ")") + ". Donne l'expression de " + M("f(x)") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: M("f(x) = a(" + xm(h) + ")^2 " + (k < 0 ? "- " + -k : "+ " + k)) + " ; avec " + M("P") + " : " + M("a = " + ratT(a)) + "." };
}
const a = R.nz(-2, 2), b = R.int(-4, 4), c = R.int(-4, 4), xs = [-1, 1, 2], ys = xs.map((x) => a * x * x + b * x + c);
const ex = poly([a, b, c]);
return { fig: FIG.plot([{ f: (x) => a * x * x + b * x + c }], xs.map((x, i) => [x, ys[i], ""]), { numbers: true, yr: [-8, 8], squash: 0.75 }), q: "Une parabole passe par " + xs.map((x, i) => M("(" + x + " ; " + ys[i] + ")")).join(", ") + ". Donne l'expression " + M("f(x) = ax^2 + bx + c") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: "Système en " + M("a, b, c") + " : " + M("a - b + c = " + ys[0]) + ", " + M("a + b + c = " + ys[1]) + ", " + M("4a + 2b + c = " + ys[2]) + " ; " + M("f(x) = " + ex) + "." };
},

racinv(d) {
if (d === 1) {
const a = R.sign() * R.int(2, 12), y = R.pick([2, 3, 4, 6, -2, -3, 5]);
if (R.rand() < 0.5) { const x = R.nz(-6, 6); return { q: "Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Calcule " + M("f(" + x + ")") + " (fraction acceptée).", spec: { kind: "value", value: a / x }, sol: M("\\frac{" + a + "}{" + x + "} = " + ratT(a / x)) + "." }; }
return { q: "Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Détermine la préimage de " + M(y) + ".", spec: { kind: "value", value: a / y }, sol: M("\\frac{" + a + "}{x} = " + y + " \\iff x = \\frac{" + a + "}{" + y + "} = " + ratT(a / y)) + "." };
}
if (d === 2) {
const t = R.int(2, 5), c = t * t - t;
return { q: "Résous " + M("\\sqrt{x} = x - " + c) + ". (Attention aux solutions parasites.)", spec: { kind: "set", values: [t * t] }, sol: "On élève au carré : " + M("x = (x - " + c + ")^2") + ", d'où " + M(t * t) + " et " + M((1 - t) ** 2) + ". Vérification : seule " + M("x = " + t * t) + " convient (" + M("\\sqrt{" + (1 - t) ** 2 + "} \\ne " + ((1 - t) ** 2 - c)) + ")." };
}
let p, q; do { p = R.nz(-5, 5); q = R.nz(-5, 5); } while (p === q || p + q === 0);
const k = p * q, m = -(p + q);
return { q: "Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + lin(1, m)) + " se coupent-ils ?", spec: { kind: "set", values: [p, q] }, sol: M("\\frac{" + -k + "}{x} = " + lin(1, m) + " \\iff " + poly([1, m, k]) + " = 0") + " ; " + M("x = " + p) + " ou " + M("x = " + q) + "." };
},

ineq2(d) {
const op = R.pick(["<", "<=", ">", ">="]);
if (d === 1) {
const p = R.nz(-6, 4), q = p + R.int(1, 7), f = (x) => (x - p) * (x - q);
return { q: "Résous " + M("(" + xm(p) + ")(" + xm(q) + ") " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: "La parabole est tournée vers le haut, de zéros " + M(p) + " et " + M(q) + " : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
}
if (d === 2) {
if (R.rand() < 0.25) { const b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / 4) + 1, 9), f = (x) => x * x + b * x + c, ivs = signSet(f, [], [], op); return { q: "Résous " + M(poly([1, b, c]) + " " + OPT[op] + " 0") + ". (Réponds « R » ou « aucune » si besoin.)", spec: solsetSpec(ivs), sol: M("\\Delta = " + (b * b - 4 * c) + " < 0") + " : le trinôme est toujours positif, " + M("S = " + (ivs.length ? "\\mathbb{R}" : "\\varnothing")) + "." }; }
const p = R.nz(-6, 4), q = p + R.int(1, 7), a = R.pick([1, -1, 2, -1]), f = (x) => a * (x - p) * (x - q);
return { q: "Résous " + M(poly([a, -a * (p + q), a * p * q]) + " " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: "Zéros " + M(p) + " et " + M(q) + ". Comme " + M("a = " + a) + (a > 0 ? " > 0" : " < 0") + ", le trinôme est " + (a > 0 ? "positif" : "négatif") + " à l'extérieur des zéros et " + (a > 0 ? "négatif" : "positif") + " entre eux. On cherche où il est " + (op[0] === ">" ? "positif" : "négatif") + (op.length > 1 ? " ou nul" : "") + " : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
}

const p = R.nz(-4, 2), q = p + R.pick([1.5, 2.5, 3, 3.5, 4.5, 5]), a = R.pick([-2, 2, -1, 1]), m = R.nz(-3, 3), k = R.int(-4, 4);
const D = pmul([1, -p], [1, -q]).map((v) => v * a);
if (D.some((v) => !Number.isInteger(v))) return GEN.ineq2(3);
const fc = padd(D, [m, k]), f = (x) => a * (x - p) * (x - q);
return { q: "Soit " + M("f(x) = " + poly(fc)) + " et " + M("g(x) = " + lin(m, k)) + ". Résous " + M("f(x) " + OPT[op] + " g(x)") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: M("f(x) - g(x) = " + poly(D)) + ", de zéros " + M(ratT(p)) + " et " + M(ratT(q)) + " ; tableau des signes : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
},

euclide(d) {
if (d === 1) {
const p = R.int(1, 9), q = R.int(1, 9); if (!Number.isInteger(Math.sqrt(p * q))) return GEN.euclide(1);
return { fig: GF.altitude(p, q, { lp: p + " cm", lq: q + " cm", lh: "h = ?" }), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en segments de " + M(p) + " cm et " + M(q) + " cm. Calcule la hauteur (en cm).", spec: { kind: "value", value: Math.sqrt(p * q) }, sol: "Théorème de la hauteur : " + M("h^2 = p \\cdot q = " + p * q) + ", " + M("h = " + Math.sqrt(p * q)) + " cm." };
}
if (d === 2) {
const c = R.int(5, 16), p = R.int(1, c - 1), a = Math.sqrt(p * c);
return { fig: GF.altitude(p, c - p, { lp: p + " cm", lq: "", lh: "", lc: "c = " + c + " cm", la: "a = ?" }), q: "Un triangle est rectangle en " + M("C") + ", d'hypoténuse " + M("c = " + c) + " cm. La projection de la cathète " + M("a") + " sur l'hypoténuse mesure " + M(p) + " cm. Calcule " + M("a") + " (exacte ou au centième).", spec: { kind: "value", value: a, round: 0.01, exactOk: true }, sol: "Théorème d'Euclide : " + M("a^2 = p \\cdot c = " + p * c) + ", " + M("a = \\sqrt{" + p * c + "} \\approx " + dec(a.toFixed(2))) + " cm." };
}
const tr = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = R.pick([1, 1, 2, 3]), [a, b, c] = tr.map((v) => v * k), h = (a * b) / c;
return { fig: GF.altitude((a * a) / c, (b * b) / c, { lp: "", lq: "", lh: "h = ?", la: a + " cm", lb: b + " cm" }), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Calcule la hauteur relative à l'hypoténuse (en cm, valeur exacte ou au centième).", spec: { kind: "value", value: h, round: 0.01, exactOk: true }, sol: "Hypoténuse " + M(c) + " cm ; aire : " + M("\\frac{" + a + " \\cdot " + b + "}{2} = \\frac{" + c + " \\cdot h}{2}") + " donc " + M("h = " + ratT(h)) + " cm." };
},

droitesrem(d) {
if (d === 1) {
const m = 3 * R.int(2, 10);
return { fig: FIG.triLines("medianes", { m: m + " cm" }), q: "Dans le triangle " + M("ABC") + ", la médiane " + M("[CM]") + " mesure " + M(m) + " cm. " + M("G") + " est le centre de gravité. Calcule " + M("CG") + " (en cm).", spec: { kind: "value", value: (2 * m) / 3 }, sol: "Le centre de gravité est aux " + M("\\frac{2}{3}") + " de chaque médiane depuis le sommet : " + M("CG = \\frac{2}{3} \\cdot " + m + " = " + (2 * m) / 3) + " cm." };
}
if (d === 2) {
const A = 2 * R.int(15, 50);
return { fig: FIG.triLines("bissectrices", { A: A + "°" }), q: "Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + ". " + M("I") + " est le point d'intersection des bissectrices. Que mesure " + M("\\widehat{BIC}") + " (en degrés) ?", spec: { kind: "value", value: 90 + A / 2 }, sol: M("\\widehat{B} + \\widehat{C} = " + (180 - A) + "°") + ", donc " + M("\\widehat{IBC} + \\widehat{ICB} = " + (180 - A) / 2 + "°") + " et " + M("\\widehat{BIC} = 180 - " + (180 - A) / 2 + " = " + (90 + A / 2) + "°") + "." };
}
const tr = R.pick([[6, 8], [5, 12], [9, 12], [8, 15], [3, 4]]), k = R.int(1, 2), [a, b] = tr.map((v) => v * k), c = Math.hypot(a, b);
return { fig: FIG.rightTriangle([a + " cm", b + " cm", ""]), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", spec: { kind: "value", value: c / 2 }, sol: "Le centre du cercle circonscrit (intersection des médiatrices) est le milieu de l'hypoténuse (cercle de Thalès) : " + M("r = \\frac{" + c + "}{2} = " + dec(c / 2)) + " cm." };
},


polydiv(d) {
if (d === 1) {
const cs = [R.nz(-3, 3), R.int(-5, 5), R.int(-5, 5), R.int(-9, 9)], a = R.nz(-3, 3);
const hr = [cs[0]]; for (let i = 1; i < cs.length; i++) hr.push(hr[i - 1] * a + cs[i]);
return { guide: [GS("Horner avec " + M(a) + " : on abaisse " + M(cs[0]) + ", on multiplie par " + M(a) + " et on ajoute " + M(cs[1]) + ". Résultat ?", hr[1], M(hr[1]) + "."), GS("Colonne suivante (· " + par(a) + " + " + par(cs[2]) + ") ?", hr[2], M(hr[2]) + "."), GS("Dernière colonne : le reste ?", hr[3], "Reste " + M(hr[3]) + " = " + M("P(" + a + ")") + ".")], q: "Quel est le reste de la division de " + M("P(x) = " + poly(cs)) + " par " + M(xm(a)) + " ?", spec: { kind: "value", value: peval(cs, a) }, traps: [TRAP(peval(cs, -a), "Attention au signe : on divise par " + M(xm(a)) + ", on calcule donc " + M("P(" + a + ")") + ", pas " + M("P(" + -a + ")") + ".")], sol: "Théorème du reste : " + M("P(" + a + ") = " + peval(cs, a)) + "." };
}
if (d === 2) {
const qc = [R.nz(-3, 3), R.int(-5, 5), R.int(-6, 6)], a = R.nz(-4, 4), P = pmul(qc, [1, -a]);
return { guide: [GS("Horner avec " + M(a) + " : premier coefficient du quotient (on abaisse) ?", qc[0], M(qc[0]) + "."), GS("Deuxième coefficient (· " + par(a) + " + " + par(P[1]) + ") ?", qc[1], M(qc[1]) + "."), GS("Troisième coefficient ?", qc[2], M(qc[2]) + " (puis le reste vaut 0)."), { ask: "Quotient " + M("Q(x)") + " ?", spec: { kind: "expr", expr: poly(qc), form: "expanded" }, sol: M("Q(x) = " + poly(qc)) + "." }], q:  "Le polynôme " + M("P(x) = " + poly(P)) + " est divisible par " + M(xm(a)) + ". Donne le quotient " + M("Q(x)") + ".", spec: { kind: "expr", expr: poly(qc), form: "expanded" }, canon: poly(qc), sol: (() => { const r = [P[0]]; for (let i = 1; i < P.length; i++) r.push(r[i - 1] * a + P[i]);
return "Schéma de Horner avec " + M(a) + " : coefficients de " + M("P") + " : " + M(P.join(" \\;|\\; ")) + ". On abaisse " + M(P[0]) + ", puis à chaque colonne on multiplie par " + M(a) + " et on ajoute : " + M(r.join(" \\;|\\; ")) + ". Le dernier nombre est le reste (" + M(r[r.length - 1]) + "), les autres sont les coefficients du quotient : " + M("Q(x) = " + poly(qc)) + "."; })() };
}
const a = R.nz(-3, 3), b = R.int(-4, 4), c = R.int(-9, 9);

const k = -(a ** 3 + b * a * a + c) / a;
if (!Number.isInteger(k)) return GEN.polydiv(3);
return { guide: [GS("Il faut " + M("P(" + a + ") = 0") + ". Sans le terme en k : " + M(par(a) + "^3" + (b ? sg(b) + " \\cdot " + par(a) + "^2" : "") + sg(c)) + " = ?", a ** 3 + b * a * a + c, M(a ** 3 + b * a * a + c) + "."), GS("Alors " + M((a ** 3 + b * a * a + c) + " + " + par(a) + "k = 0") + " : k = ?", k, M("k = " + k) + ".")], q: "Détermine " + M("k") + " pour que " + M("P(x) = x^3" + (b ? " " + sg(b).trim().replace(/ 1$/, " ") + "x^2" : "") + " + kx" + sg(c)) + " soit divisible par " + M(xm(a)) + ".", spec: { kind: "value", value: k }, traps: [TRAP(-((-a) ** 3 + b * a * a + c) / -a, "Attention au signe : divisible par " + M(xm(a)) + " veut dire " + M("P(" + a + ") = 0") + "."), TRAP(-k, "Attention au signe en isolant " + M("k") + ".")], sol: "Il faut " + M("P(" + a + ") = 0") + " : " + M(a ** 3 + b * a * a + c + " + " + par(a) + "k = 0 \\iff k = " + k) + "." };
},

polyfact(d) {
if (d === 1) {
const r = [R.nz(-4, 4), R.nz(-4, 4), R.nz(-5, 5)]; if (new Set(r).size < 3) return GEN.polyfact(1);
const P = pmul(pmul([1, -r[0]], [1, -r[1]]), [1, -r[2]]);
return { guide: [GS("Après la division par " + M(xm(r[0])) + " (Horner), il reste " + M("x^2 + px + q") + ". p = ?", -(r[1] + r[2]), M(-(r[1] + r[2])) + "."), GS("q = ?", r[1] * r[2], M(r[1] * r[2]) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: r }, sol: M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." }], q: "Sachant que " + M(r[0]) + " est racine de :<br>" + M("P(x) = " + poly(P)) + "<br>résous " + M("P(x) = 0") + ".", spec: { kind: "set", values: r }, traps: [{ s: [r[1], r[2]], m: "N'oublie pas la racine donnée, " + M(r[0]) + " : elle est aussi solution." }], sol: "Division par " + M(xm(r[0])) + " (Horner), puis le trinôme restant : " + M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." };
}
if (d === 2) {
const r = [R.nz(-3, 3), R.nz(-4, 4), R.nz(-5, 5)], a = R.pick([1, 2, -1]); if (new Set(r).size < 3) return GEN.polyfact(2);
const P = pscale(pmul(pmul([1, -r[0]], [1, -r[1]]), [1, -r[2]]), a);
return { guide: [GS("Essaie les diviseurs du terme constant. Avec " + M("x = " + r[0]) + ", combien vaut " + M("P(" + r[0] + ")") + " ?", 0, "0 : " + M(r[0]) + " est racine."), GS("Après Horner par " + M(xm(r[0])) + ", le trinôme a deux racines. Leur produit ?", r[1] * r[2], M(r[1] * r[2]) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: r }, sol: M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." }], q: "Résous " + M(poly(P) + " = 0") + ". Cherche d'abord une racine évidente.", spec: { kind: "set", values: r }, traps: [{ s: [r[1], r[2]], m: "N'oublie pas la racine évidente trouvée au départ : elle est aussi solution." }], sol: "Racine évidente : " + M("x = " + r[0]) + " (diviseur du terme constant, " + M("P(" + r[0] + ") = 0") + "). Horner par " + M(xm(r[0])) + ", puis le trinôme restant : " + M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." };
}
if (R.rand() < 0.5) {
const a = R.int(1, 3), b = R.int(a + 1, 5);
return { guide: [GS("On pose " + M("t = x^2") + ". Plus petite solution en t ?", a * a, M("t = " + a * a) + "."), GS("Plus grande solution en t ?", b * b, M("t = " + b * b) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: [a, -a, b, -b] }, sol: M("x = \\pm " + a) + " ou " + M("\\pm " + b) + "." }], q: "Résous " + M("x^4 - " + (a * a + b * b) + "x^2 + " + a * a * b * b + " = 0") + ".", spec: { kind: "set", values: [a, -a, b, -b] }, traps: [{ s: [a * a, b * b], m: "Ce sont les valeurs de " + M("t = x^2") + ". Il reste à revenir à x : " + M("x = \\pm\\sqrt{t}") + "." }, { s: [a, b], m: "N'oublie pas les solutions négatives : " + M("x^2 = " + a * a) + " donne " + M("x = \\pm " + a) + "." }], sol: "On pose " + M("t = x^2") + " : " + M("t^2 - " + (a * a + b * b) + "t + " + a * a * b * b + " = 0") + ", " + M("t = " + a * a) + " ou " + M(b * b) + " ; " + M("x = \\pm " + a) + " ou " + M("\\pm " + b) + "." };
}
const r1 = R.nz(-3, 3), r2 = R.nz(-3, 3), num = R.pick([1, -1, 3, -3]), den = 2;
if (r1 === r2) return GEN.polyfact(3);
const P = pmul(pmul([1, -r1], [1, -r2]), [den, -num]);
return { guide: [GS("Racines entières : la plus petite ?", Math.min(r1, r2), M(Math.min(r1, r2)) + "."), GS("L'autre racine entière ?", Math.max(r1, r2), M(Math.max(r1, r2)) + "."), GS("Le facteur restant " + M("2x" + sg(-num) + " = 0") + " : x = ?", num / den, M("x = " + ratT(num / den)) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: [r1, r2, num / den] }, sol: M("S = \\{" + [r1, r2, num / den].sort((u, v) => u - v).map(ratT).join(" ; ") + "\\}") + "." }], q: "Résous " + M(poly(P) + " = 0") + ".", spec: { kind: "set", values: [r1, r2, num / den] }, traps: [{ s: [r1, r2, num], m: "Le facteur " + M("2x" + sg(-num) + " = 0") + " donne " + M("x = " + ratT(num / den)) + " : n'oublie pas de diviser par 2." }, { s: [r1, r2], m: "Il manque la solution du facteur " + M("2x" + sg(-num)) + "." }], sol: "Racines entières " + M(r1) + " et " + M(r2) + " (Horner), puis " + M("2x" + sg(-num) + " = 0") + " : " + M("x = " + ratT(num / den)) + "." };
},

fracrat(d) {
if (d === 1) {
const a = R.nz(-7, 7), k = R.nz(-6, 6);
if (a === k) return GEN.fracrat(1);
return { q: "Simplifie " + M("\\frac{" + poly(pmul([1, -a], [1, -k])) + "}{" + xm(a) + "}") + " (pour " + M("x \\ne " + a) + ").", spec: { kind: "expr", expr: xm(k), form: "nodiv" }, canon: xm(k), sol: M(poly(pmul([1, -a], [1, -k])) + " = (" + xm(a) + ")(" + xm(k) + ")") + " : il reste " + M(xm(k)) + "." };
}
if (d === 2) {
const a = R.int(1, 6), u = R.nz(-4, 4), v = R.nz(-4, 4);

if (u + v === 0 && u - v === 0) return GEN.fracrat(2);
const ex = "(" + ((u + v) ? (u + v) + "x" : "") + sg(a * (u - v)) + ")/(x^2 - " + a * a + ")";
return { q: "Écris comme une seule fraction : " + M("\\frac{" + u + "}{x - " + a + "} " + (v < 0 ? "-" : "+") + " \\frac{" + Math.abs(v) + "}{x + " + a + "}") + ".", spec: { kind: "expr", expr: ex, form: "onefrac" }, canon: ex.replace("(+", "(").replace("( - ", "(-"), sol: "Dénominateur commun " + M("(x - " + a + ")(x + " + a + ") = x^2 - " + a * a) + " : " + M("\\frac{" + lin(u + v, a * (u - v)) + "}{x^2 - " + a * a + "}") + "." };
}
const p = R.nz(-5, 5), q = R.nz(-5, 5), r = R.nz(-5, 5);
if (new Set([p, q, r]).size < 3) return GEN.fracrat(3);
const ex = "(" + xm(q) + ")/(" + xm(r) + ")";
return { q: "Simplifie " + M("\\frac{" + poly(pmul([1, -p], [1, -q])) + "}{" + poly(pmul([1, -p], [1, -r])) + "}") + ".", spec: { kind: "expr", expr: ex, form: "onefrac", maxNodes: 9 }, canon: ex, sol: "On factorise : " + M("\\frac{(" + xm(p) + ")(" + xm(q) + ")}{(" + xm(p) + ")(" + xm(r) + ")} = \\frac{" + xm(q) + "}{" + xm(r) + "}") + " (pour " + M("x \\ne " + p) + " et " + M("x \\ne " + r) + ")." };
},

eqrat(d) {
if (d === 1) {
const r = R.nz(-6, 6), b = R.nz(-5, 5), x = R.nz(-6, 6); if (x === r) return GEN.eqrat(1);
const a = b * (x - r);
return { guide: [GS("Valeur interdite (le dénominateur s'annule) ?", r, M("x \\ne " + r) + "."), GS("On multiplie par " + M(xm(r)) + " : " + M(a + " = " + b + "(" + xm(r) + ")") + ". Combien vaut " + M(xm(r)) + " ?", x - r, M(a + " : " + par(b) + " = " + (x - r)) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }], q: "Résous " + M("\\frac{" + a + "}{" + xm(r) + "} = " + b) + ".", spec: { kind: "set", values: [x] }, traps: [{ s: [r], m: "C'est la valeur interdite : elle annule le dénominateur." }, { s: [a / b - r], m: "Attention au signe en isolant " + M("x") + " : " + M("x - a = c") + " donne " + M("x = c + a") + "." }], sol: "Domaine " + M("x \\ne " + r) + " ; " + M(a + " = " + b + "(" + xm(r) + ")") + " donc " + M("x = " + x) + "." };
}
if (d === 2) {
const p = R.nz(-5, 5), q = R.nz(-5, 5), A = R.nz(-5, 5), B = R.nz(-5, 5);
if (p === q || A === B) return GEN.eqrat(2);
const x = (A * q - B * p) / (A - B), bad = x === p || x === q;
return { guide: [GS("Valeurs interdites : la plus petite ?", Math.min(p, q), M(Math.min(p, q)) + " et " + M(Math.max(p, q)) + "."), GS("Produit en croix " + M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + " : x = ?", x, M("x = " + ratT(x)) + (bad ? " : valeur interdite !" : ".")), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: bad ? [] : [x] }, sol: bad ? "Aucune solution." : M("S = \\{" + ratT(x) + "\\}") + "." }], q: "Résous " + M("\\frac{" + A + "}{" + xm(p) + "} = \\frac{" + B + "}{" + xm(q) + "}") + ". (Réponds « aucune » s'il n'y a pas de solution.)", spec: { kind: "set", values: bad ? [] : [x] }, traps: bad ? [{ s: [x], m: "Cette valeur annule un dénominateur : elle est interdite. Il n'y a donc aucune solution." }] : [{ none: true, m: "Il y a bien une solution : la valeur trouvée par le produit en croix n'annule aucun dénominateur." }, ...(A !== -B ? [{ s: [(A * p - B * q) / (A - B)], m: "Produit en croix : chaque numérateur multiplie le dénominateur de l'autre fraction, " + M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + "." }] : [])], sol: "Produit en croix : " + M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + " donne " + M("x = " + ratT(x)) + (bad ? ", valeur interdite : aucune solution." : ", admissible.") };
}

let p, q, r1, r2, a, c;
do { p = R.nz(-4, 4); q = R.nz(-4, 4); r1 = R.rand() < 0.4 ? p : R.nz(-5, 5); r2 = R.nz(-5, 5); a = q - (r1 + r2); c = -a * p - r1 * r2; } while (p === q || r1 === r2 || a === 0 || r2 === p || r2 === q);
const sols = [r1, r2].filter((v) => v !== p && v !== q);
return { guide: [GS("On multiplie par " + M("(" + xm(p) + ")(" + xm(q) + ")") + " : " + M(poly([1, a - q, -a * p - c]) + " = 0") + ". Plus petite racine ?", Math.min(r1, r2), M(Math.min(r1, r2)) + "."), GS("Plus grande racine ?", Math.max(r1, r2), M(Math.max(r1, r2)) + "."), GS("Interdites : " + M(p) + " et " + M(q) + ". Combien de racines restent des solutions ?", sols.length, sols.length + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: sols }, sol: M("S = \\{" + sols.join(" ; ") + "\\}") + "." }], q: "Résous " + M("\\frac{x}{" + xm(p) + "} " + (a < 0 ? "-" : "+") + " \\frac{" + Math.abs(a) + "}{" + xm(q) + "} = \\frac{" + c + "}{(" + xm(p) + ")(" + xm(q) + ")}") + ".", spec: { kind: "set", values: sols }, traps: [...(sols.length < 2 ? [{ s: [r1, r2], m: "Une des racines annule un dénominateur : elle est interdite." }] : []), { s: [p, q], m: "Ce sont les valeurs interdites : elles ne peuvent pas être solutions." }], sol: "Domaine " + M("\\mathbb{R} \\setminus \\{" + Math.min(p, q) + " ; " + Math.max(p, q) + "\\}") + ". On multiplie par le dénominateur commun : " + M(poly([1, a - q, -a * p - c]) + " = 0") + ", racines " + M(r1) + " et " + M(r2) + (r1 === p ? " ; " + M(r1) + " est interdite" : "") + " : " + M("S = \\{" + sols.join(" ; ") + "\\}") + "." };
},

ineq(d) {
const op = R.pick(["<", "<=", ">", ">="]);
if (d === 1) {
const x0 = R.nz(-6, 6), a = R.nz(-6, 6), b = R.nz(-9, 9);
if (Math.abs(a) === 1) return GEN.ineq(1);
const f = (x) => a * (x - x0);
return { q: "Résous : " + M(lin(a, b) + " " + OPT[op] + " " + (a * x0 + b)) + ".", spec: solsetSpec(signSet(f, [x0], [], op)), sol: M(a + "x " + OPT[op] + " " + a * x0) + (a < 0 ? " ; on divise par " + M(a) + " (négatif) : on retourne le signe" : "") + " ; " + M("S = " + SolSet.show(signSet(f, [x0], [], op))) + "." };
}
if (d === 2) {
const p = R.nz(-6, 5), q = R.nz(-6, 6); if (p === q) return GEN.ineq(2);
const f = (x) => (x - p) / (x - q);
return { q: "Résous " + M("\\frac{" + xm(p) + "}{" + xm(q) + "} " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p], [q], op)), sol: "Tableau des signes (zéro " + M(p) + ", valeur interdite " + M(q) + ") : " + M("S = " + SolSet.show(signSet(f, [p], [q], op))) + "." };
}
let p, q, r, s; do { p = R.nz(-5, 5); q = R.nz(-5, 5); r = R.nz(-6, 6); s = R.nz(-6, 6); } while (new Set([p, q, r, s]).size < 4);
const f = (x) => ((x - p) * (q - x)) / ((x - r) * (x - s));
const den = poly(pmul([1, -r], [1, -s]));
return { q: "Résous " + M("\\frac{(" + xm(p) + ")(" + q + " - x)}{" + den + "} " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [r, s], op)), sol: "Dénominateur " + M("(" + xm(r) + ")(" + xm(s) + ")") + " ; tableau des signes avec " + M(p) + ", " + M(q) + " (zéros) et " + M(r) + ", " + M(s) + " (interdites) : " + M("S = " + SolSet.show(signSet(f, [p, q], [r, s], op))) + "." };
},

homog(d) {
let a, b, c, e; do { a = R.nz(-5, 5); b = R.int(-8, 8); c = R.nz(-3, 3); e = R.int(-8, 8); } while (a * e - b * c === 0 || Math.abs(a) === Math.abs(c) || e === 0);
const f = (x) => (a * x + b) / (c * x + e), txt = "f(x) = \\frac{" + lin(a, b) + "}{" + lin(c, e) + "}";
if (d === 1) return { guide: [GS("Le dénominateur " + M(lin(c, e)) + " s'annule pour x = ?", -e / c, M("x = " + ratT(-e / c)) + " (le numérateur ne s'y annule pas).")], q: "Soit " + M(txt) + ". Quelle est l'équation de l'asymptote verticale ? Donne la valeur de " + M("x") + ".", spec: { kind: "value", value: -e / c }, traps: [TRAP(e / c, "Attention au signe : on cherche où le dénominateur s'annule, " + M(lin(c, e) + " = 0") + "."), ...(b ? [TRAP(-b / a, "C'est le zéro du numérateur (là où f s'annule). L'asymptote verticale annule le dénominateur.")] : [])], sol: "Le dénominateur s'annule en " + M("x = " + ratT(-e / c)) + " (et pas le numérateur) : asymptote " + M("x = " + ratT(-e / c)) + "." };
if (d === 2) return { guide: [GS("Pour x très grand, " + M("f(x) \\approx \\frac{" + cx(a) + "x}{" + cx(c) + "x}") + " : rapport des coefficients de x ?", a / c, M("y = " + ratT(a / c)) + ".")], q: "Soit " + M(txt) + ". Quelle est l'équation de l'asymptote horizontale ? Donne la valeur de " + M("y") + ".", spec: { kind: "value", value: a / c }, traps: [...(e && b ? [TRAP(b / e, "C'est le rapport des termes constants. Pour x grand, on garde les termes en x.")] : []), TRAP(-e / c, "C'est l'asymptote verticale (le dénominateur s'annule). L'horizontale est le rapport des coefficients de x.")], sol: "Quand " + M("x") + " devient grand, " + M("f(x) \\approx \\frac{" + cx(a) + "x}{" + cx(c) + "x}") + " : asymptote " + M("y = " + ratT(a / c)) + "." };
const inv = "(" + lin(-e, b) + ")/(" + lin(c, -a) + ")";
return { guide: [GS("On isole x : " + M("x(" + lin(c, -a, "y") + ") = " + lin(-e, b, "y")) + ". Coefficient de y au numérateur ?", -e, M(-e) + "."), GS("Coefficient de y au dénominateur ?", c, M(c) + "."), { ask: "Réciproque " + M("f^{-1}(x)") + " (on échange les lettres) ?", spec: { kind: "expr", expr: inv }, sol: M("f^{-1}(x) = \\frac{" + lin(-e, b) + "}{" + lin(c, -a) + "}") + "." }], q: "Soit " + M(txt) + ". Détermine la réciproque " + M("f^{-1}(x)") + ".", spec: { kind: "expr", expr: inv }, canon: inv, sol: "On pose " + M("y = \\frac{" + lin(a, b) + "}{" + lin(c, e) + "}") + " et on isole " + M("x") + " : " + M("y(" + lin(c, e) + ") = " + lin(a, b)) + ", " + M((c === 1 ? "" : c === -1 ? "-" : c) + "xy" + sg(e) + "y = " + lin(a, b)) + ", donc " + M("x(" + lin(c, -a, "y") + ") = " + lin(-e, b, "y")) + " et " + M("x = \\frac{" + lin(-e, b, "y") + "}{" + lin(c, -a, "y") + "}") + ". On échange les lettres : " + M("f^{-1}(x) = \\frac{" + lin(-e, b) + "}{" + lin(c, -a) + "}") + "." };
},

trigfn(d) {
const A = R.pick([1, 2, 3, 4, 0.5]), k = R.pick([1, 2, 3, 4]), m = R.int(-2, 2), fn = R.pick(["sin", "cos"]);
const txt = "f(x) = " + (A === 1 ? "" : dec(A)) + "\\" + fn + "(" + (k === 1 ? "" : k) + "x)" + (m ? sg(m) : "");
if (d === 1) return { q: "Quelle est l'amplitude de " + M(txt) + " ?", spec: { kind: "value", value: A }, sol: "L'amplitude est le coefficient devant " + M("\\" + fn) + " : " + M(dec(A)) + "." };
if (d === 2) return { q: "Quelle est la période de " + M(txt) + " ? (avec π)", spec: { kind: "value", value: (2 * Math.PI) / k }, sol: M("T = \\frac{2\\pi}{k}" + " = " + ["", "2\\pi", "\\pi", "\\frac{2\\pi}{3}", "\\frac{\\pi}{2}"][k]) + " (ici " + M("k = " + k) + ")." };
return { q: "En quel plus petit " + M("x \\ge 0") + " la fonction " + M(txt) + " atteint-elle sa valeur maximale, et quelle est cette valeur ? Réponds « x ; max » (avec π).", spec: { kind: "pair", values: [fn === "cos" ? 0 : Math.PI / (2 * k), A + m] }, sol: "Le maximum vaut " + M(dec(A) + (m ? sg(m) : "") + " = " + dec(A + m)) + " ; il est atteint quand " + M("\\" + fn + "(" + (k === 1 ? "" : k) + "x) = 1") + ", soit " + M("x = " + (fn === "cos" ? "0" : "\\frac{\\pi}{" + 2 * k + "}")) + "." };
},

droites(d) {
const m = R.nz(-3, 3), h = R.nz(-5, 5);
if (d === 1) {
const x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3);
return { fig: FIG.plot([], [[x1, m * x1 + h, "A"], [x2, m * x2 + h, "B"]], { numbers: true, yr: [-8, 8], squash: 0.7 }), q: "Donne l'équation de la droite passant par " + M("A(" + x1 + " ; " + (m * x1 + h) + ")") + " et " + M("B(" + x2 + " ; " + (m * x2 + h) + ")") + ". Écris « y = … ».", spec: { kind: "expr", expr: lin(m, h) }, canon: lin(m, h), sol: "Pente " + M("m = \\frac{" + (m * x2 + h) + " - " + par(m * x1 + h) + "}{" + x2 + " - " + par(x1) + "} = " + m) + " ; ordonnée à l'origine " + M(h) + " : " + M("y = " + lin(m, h)) + "." };
}
if (d === 2) {
const x0 = R.nz(-4, 4), y0 = R.int(-5, 5), perp = R.rand() < 0.6, mm = perp ? -1 / m : m, hh = y0 - mm * x0;
const ex = rat(mm) + "*x" + (hh < 0 ? " - " + rat(-hh) : " + " + rat(hh));
return { q: "Donne l'équation de la droite " + (perp ? "perpendiculaire" : "parallèle") + " à " + M("y = " + lin(m, h)) + " passant par " + M("P(" + x0 + " ; " + y0 + ")") + ". Écris « y = … ».", spec: { kind: "expr", expr: ex }, canon: ex, sol: (perp ? "Pentes perpendiculaires : " + M("m \\cdot m' = -1") + " donc " + M("m' = " + ratT(mm)) : "Même pente " + M(m)) + " ; avec " + M("P") + " : " + M("h = " + ratT(hh)) + "." };
}
let a, b, c, e; do { a = R.nz(-4, 4); b = R.nz(-4, 4); c = R.nz(-4, 4); e = R.nz(-4, 4); } while (a * e - b * c === 0);
const x = R.nz(-5, 5), y = R.nz(-5, 5);
const T = (u, v, w) => (u === 1 ? "" : u === -1 ? "-" : u) + "x " + (v < 0 ? "- " + (v === -1 ? "" : -v) : "+ " + (v === 1 ? "" : v)) + "y = " + w;
return { q: "Donne le point d'intersection des droites " + M(T(a, b, a * x + b * y)) + " et " + M(T(c, e, c * x + e * y)) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "On résout le système : " + M("I(" + x + " ; " + y + ")") + "." };
},

cercle(d) {
const a = R.int(-5, 5), b = R.int(-5, 5), r = R.int(d === 2 ? 2 : 1, 7);
const sq = (v, n) => (v === 0 ? n + "^2" : "(" + n + sg(-v) + ")^2");
if (d === 1) return { guide: [GS("Forme " + M("(x - a)^2 + (y - b)^2 = r^2") + " : a = ? (attention au signe)", a, M("a = " + a) + "."), GS("b = ?", b, M("b = " + b) + "."), GS("r = la racine de " + r * r + " ?", r, M("r = " + r) + "."), { ask: "Réponds « a ; b ; r ».", spec: { kind: "pair", values: [a, b, r] }, sol: M("C(" + a + " ; " + b + ")") + ", " + M("r = " + r) + "." }], q: "Le cercle " + M(sq(a, "x") + " + " + sq(b, "y") + " = " + r * r) + " a pour centre " + M("C(a ; b)") + " et pour rayon " + M("r") + ". Réponds « a ; b ; r ».", spec: { kind: "pair", values: [a, b, r] }, sol: "Forme " + M("(x - a)^2 + (y - b)^2 = r^2") + " : " + M("C(" + a + " ; " + b + ")") + ", " + M("r = " + r) + "." };
if (d === 2) {
const D = -2 * a, E = -2 * b, F = a * a + b * b - r * r;
const T = "x^2 + y^2" + (D ? sg(D) + "x" : "") + (E ? sg(E) + "y" : "") + (F ? sg(F) : "") + " = 0";
return { guide: [GS("Compléter le carré en x : " + M("x^2" + (D ? sg(D) + "x" : "")) + " = " + M(sq(a, "x")) + " − ? (le nombre à retrancher)", a * a, M(a * a) + "."), GS("En y : nombre à retrancher ?", b * b, M(b * b) + "."), GS(M(sq(a, "x") + " + " + sq(b, "y")) + " = ? (r²)", r * r, M(a * a + " + " + b * b + sg(-F) + " = " + r * r) + "."), GS("Rayon ?", r, M("r = " + r) + ".")], q: "Détermine le rayon du cercle " + M(T) + ".", spec: { kind: "value", value: r }, traps: [TRAP(r * r, "C'est " + M("r^2") + ". Prends la racine."), ...(F ? [TRAP(Math.sqrt(Math.abs(F)), "On ne lit pas " + M("r^2") + " dans le terme constant : complète d'abord les carrés.")] : [])], sol: "On complète les carrés : " + M(sq(a, "x") + " + " + sq(b, "y") + " = " + r * r) + ", donc " + M("r = " + r) + "." };
}
const pts = [[3, 4], [4, 3], [5, 0], [0, 5], [-3, 4], [-4, 3], [-5, 0], [0, -5], [3, -4], [4, -3], [-3, -4], [-4, -3]];
let P, Q; do { P = R.pick(pts); Q = R.pick(pts); } while (P[0] === Q[0]);
const A = Q[1] - P[1], B = -(Q[0] - P[0]), C = A * P[0] + B * P[1], g = gcd(gcd(Math.abs(A), Math.abs(B)), Math.abs(C)) || 1;
const a2 = A / g, b2 = B / g, c2 = C / g;
return { guide: [GS("Vérifie un point du cercle sur la droite : la plus petite abscisse ?", Math.min(P[0], Q[0]), "Point " + M("(" + (P[0] < Q[0] ? P : Q).join(" ; ") + ")") + " : il est sur le cercle (" + M("x^2 + y^2 = 25") + ") et sur la droite."), GS("L'autre abscisse ?", Math.max(P[0], Q[0]), "Point " + M("(" + (P[0] < Q[0] ? Q : P).join(" ; ") + ")") + "."), { ask: "Les deux abscisses ? (sépare par « ; »)", spec: { kind: "set", values: [P[0], Q[0]] }, sol: M("x = " + P[0]) + " ou " + M("x = " + Q[0]) + "." }], q: "Détermine les abscisses des points d'intersection du cercle " + M("x^2 + y^2 = 25") + " et de la droite " + M((a2 === 1 ? "" : a2 === -1 ? "-" : a2) + "x " + (b2 < 0 ? "- " + (b2 === -1 ? "" : -b2) : "+ " + (b2 === 1 ? "" : b2)) + "y = " + c2) + ".", spec: { kind: "set", values: [P[0], Q[0]] }, traps: [P[1], Q[1]].sort().join() === [P[0], Q[0]].sort().join() ? [] : [{ s: [P[1], Q[1]], m: "Ce sont les ordonnées des points. On demande les abscisses." }], sol: "On isole une inconnue dans l'équation de la droite et on substitue : équation du 2e degré, " + M("x = " + P[0]) + " ou " + M("x = " + Q[0]) + " (points " + M("(" + P.join(" ; ") + ")") + " et " + M("(" + Q.join(" ; ") + ")") + ")." };
},
});


const HINTS_EXTRA = {
decim: "Aligne les virgules ; pour arrondir, regarde le chiffre juste après celui que tu gardes.",
unites: "Longueurs : ×10 par rang ; aires : ×100 ; volumes : ×1000. Et 1 dm³ = 1 L.",
angtri: "Somme des angles : 180° dans un triangle, 360° dans un quadrilatère.",
arith: "Décompose en produit de facteurs premiers. PGDC : facteurs communs ; PPMC : tous les facteurs, au plus grand exposant.",
diagr: "Moyenne = somme des valeurs (chacune comptée autant de fois que son effectif) divisée par l'effectif total.",
disque: "Périmètre : 2πr. Aire : πr². Pour un secteur, multiplie par angle/360.",
vol: "Prisme et cylindre : aire de la base × hauteur.",
polyreg: "Angle au centre : 360°/n. Angle intérieur : 180° − angle au centre.",
volcone: "Pyramide et cône : un tiers de l'aire de la base × hauteur. Boule : 4/3 · πr³.",
gquot: "Écris la formule (v = d/t, ρ = m/V, débit = V/t) et vérifie les unités avant de calculer.",
formule: "Fais comme pour une équation : la lettre cherchée est l'inconnue, les autres sont des nombres.",
simil: "Rapport k pour les longueurs, k² pour les aires, k³ pour les volumes.",
proba: "Probabilité = cas favorables / cas possibles. Sans remise, le total diminue au deuxième tirage.",
probeq: "Choisis l'inconnue, traduis l'énoncé en équation, résous, puis vérifie dans l'énoncé.",
polyop: "Développe chaque produit séparément, attention au signe − devant une parenthèse, puis réduis.",
factor2: "D'abord la mise en évidence, puis une identité remarquable ou le trinôme, jusqu'à ne plus pouvoir.",
sys3: "Élimine la même inconnue dans deux paires d'équations : il reste un système 2 × 2.",
domaine: "Deux interdits : diviser par 0 et prendre la racine d'un nombre négatif.",
f2expr: "Zéros connus : f(x) = a(x − x₁)(x − x₂). Sommet connu : f(x) = a(x − h)² + k. Un point de plus donne a.",
racinv: "Élève au carré (ou multiplie par x), résous, puis vérifie chaque solution dans l'équation de départ.",
ineq2: "Ramène tout d'un côté, cherche les zéros, puis le signe : celui de a à l'extérieur des racines.",
droitesrem: "Médianes → centre de gravité (aux 2/3). Bissectrices → centre du cercle inscrit. Médiatrices → cercle circonscrit.",
polydiv: "Le reste de la division de P(x) par (x − a) vaut P(a). Horner donne le quotient.",
polyfact: "Cherche une racine parmi les diviseurs du terme constant, divise, puis recommence.",
fracrat: "Factorise numérateur et dénominateur avant de simplifier ; pour additionner, dénominateur commun.",
eqrat: "Note d'abord les valeurs interdites, multiplie par le dénominateur commun, puis écarte les solutions interdites.",
ineq: "Tableau des signes : une ligne par facteur. Les zéros du dénominateur sont toujours exclus.",
homog: "Asymptote verticale : le dénominateur s'annule. Horizontale : rapport des coefficients de x.",
trigfn: "f(x) = A·sin(kx) + m : amplitude |A|, période 2π/k, valeurs entre m − |A| et m + |A|.",
droites: "Pente m = Δy/Δx. Parallèles : même pente. Perpendiculaires : m · m' = −1.",
cercle: "(x − a)² + (y − b)² = r² : centre (a ; b), rayon r. Sinon, complète les carrés.",
};


const LESSONS_EXTRA = {
decim: ["Les nombres décimaux", "Chaque chiffre a un rang : dixièmes, centièmes, millièmes.", "Pour arrondir, on regarde le chiffre suivant : de 0 à 4 on garde, de 5 à 9 on augmente de 1. Pour multiplier, on calcule sans virgule puis on replace autant de décimales qu'au total.", ["\\(3{,}476 \\approx 3{,}48\\) au centième", "\\(2{,}3 \\cdot 1{,}4 = 3{,}22\\) (\\(23 \\cdot 14 = 322\\), deux décimales)"], "\\(0{,}5 \\cdot 0{,}5 = 0{,}25\\) : multiplier par un nombre plus petit que 1 diminue."],
unites: ["Les unités de mesure", "Changer d'unité, c'est multiplier ou diviser par une puissance de 10.", "Longueurs : ×10 par rang. Aires : ×100 par rang. Volumes : ×1000 par rang. Capacités : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\).", ["\\(2{,}5\\ \\text{km} = 2500\\ \\text{m}\\)", "\\(3\\ \\text{m}^2 = 30\\,000\\ \\text{cm}^2\\)", "\\(1{,}2\\ \\text{m}^3 = 1200\\ \\text{L}\\)"], "\\(1\\ \\text{m}^2\\) ne vaut pas \\(100\\ \\text{cm}^2\\) mais \\(10\\,000\\ \\text{cm}^2\\)."],
angtri: ["Angles des figures", "Dans une figure, les angles ne sont pas libres.", "Triangle : somme \\(180°\\). Quadrilatère : somme \\(360°\\). Triangle isocèle : deux angles à la base égaux.", ["Angles \\(50°\\) et \\(60°\\) : le troisième vaut \\(70°\\)", "Isocèle, sommet \\(40°\\) : bases \\(\\frac{180 - 40}{2} = 70°\\)"], "Dans un triangle isocèle, repère d'abord le sommet principal."],
arith: ["Diviseurs, PGDC, PPMC", "Tout entier se décompose en produit de facteurs premiers.", "PGDC : produit des facteurs communs. PPMC : produit de tous les facteurs, au plus grand exposant. \\(\\text{PGDC} \\cdot \\text{PPMC} = a \\cdot b\\).", ["\\(24 = 2^3 \\cdot 3\\), \\(36 = 2^2 \\cdot 3^2\\) : PGDC \\(= 12\\), PPMC \\(= 72\\)"], "« Se retrouver en même temps » → PPMC ; « partager en parts égales » → PGDC."],
diagr: ["Diagrammes et moyennes", "Un diagramme résume des données.", "Moyenne : somme des valeurs divisée par l'effectif. Diagramme circulaire : angle \\(= \\frac{\\text{effectif}}{\\text{total}} \\cdot 360°\\).", ["Notes 4, 5, 6 : moyenne \\(\\frac{15}{3} = 5\\)", "6 élèves sur 24 : secteur de \\(90°\\)"], "Dans une moyenne pondérée, chaque valeur compte autant de fois que son effectif."],
disque: ["Cercle et disque", "\\(\\pi \\approx 3{,}14\\) relie le rayon au périmètre et à l'aire.", "Périmètre : \\(2\\pi r\\). Aire : \\(\\pi r^2\\). Arc ou secteur d'angle \\(\\alpha\\) : multiplier par \\(\\frac{\\alpha}{360}\\).", ["\\(r = 3\\) : \\(P = 6\\pi\\), \\(A = 9\\pi\\)", "Secteur de \\(90°\\), \\(r = 4\\) : \\(A = 4\\pi\\)"], "Si on donne le diamètre, divise par 2 avant d'utiliser \\(r\\)."],
vol: ["Volumes : pavé, prisme, cylindre", "Ces solides ont deux bases identiques.", "\\(V = \\text{aire de la base} \\cdot \\text{hauteur}\\). Pavé : \\(a \\cdot b \\cdot c\\). Cylindre : \\(\\pi r^2 h\\).", ["Pavé \\(2 \\times 3 \\times 4\\) : \\(24\\ \\text{cm}^3\\)", "Cylindre \\(r = 2\\), \\(h = 5\\) : \\(20\\pi\\ \\text{cm}^3\\)"], "La hauteur du prisme est la distance entre les deux bases, pas la hauteur du triangle de base."],
polyreg: ["Polygones réguliers", "Tous les côtés et tous les angles sont égaux.", "Angle au centre : \\(\\frac{360°}{n}\\). Angle intérieur : \\(180° - \\frac{360°}{n}\\).", ["Hexagone : centre \\(60°\\), intérieur \\(120°\\)", "Octogone : centre \\(45°\\), intérieur \\(135°\\)"], "La somme des angles intérieurs vaut \\((n - 2) \\cdot 180°\\)."],
volcone: ["Volumes : pyramide, cône, boule", "Un solide « pointu » occupe le tiers du solide droit de même base.", "Pyramide, cône : \\(V = \\frac{1}{3} A_{\\text{base}} \\cdot h\\). Boule : \\(V = \\frac{4}{3}\\pi r^3\\).", ["Cône \\(r = 3\\), \\(h = 4\\) : \\(12\\pi\\)", "Boule \\(r = 3\\) : \\(36\\pi\\)"], "La hauteur du cône n'est pas la génératrice : utilise Pythagore si on donne la génératrice."],
gquot: ["Grandeurs quotients", "Une vitesse, une masse volumique, un débit sont des quotients.", "\\(v = \\frac{d}{t}\\), \\(\\rho = \\frac{m}{V}\\), débit \\(= \\frac{V}{t}\\). Pour passer de km/h à m/s, on divise par \\(3{,}6\\).", ["\\(72\\ \\text{km/h} = 20\\ \\text{m/s}\\)", "\\(m = \\rho \\cdot V = 2{,}7 \\cdot 10 = 27\\ \\text{g}\\)"], "Convertis d'abord dans des unités cohérentes (L et min, cm³ et g…)."],
formule: ["Transformer une formule", "Isoler une lettre, c'est résoudre une équation dont elle est l'inconnue.", "On fait la même opération des deux côtés, en défaisant ce qui entoure la lettre cherchée, de l'extérieur vers l'intérieur.", ["\\(v = \\frac{d}{t} \\Rightarrow d = v \\cdot t\\)", "\\(A = \\frac{b \\cdot h}{2} \\Rightarrow h = \\frac{2A}{b}\\)"], "\\(P = 2(x + y)\\) : divise par 2 avant de soustraire."],
simil: ["Agrandir, réduire", "Deux figures semblables ont la même forme.", "Si les longueurs sont multipliées par \\(k\\), les aires le sont par \\(k^2\\) et les volumes par \\(k^3\\).", ["\\(k = 3\\) : aire \\(\\times 9\\), volume \\(\\times 27\\)"], "Doubler les longueurs ne double pas l'aire : elle est multipliée par 4."],
proba: ["Probabilités", "Une probabilité est un nombre entre 0 et 1.", "Si toutes les issues ont la même chance : \\(P = \\frac{\\text{cas favorables}}{\\text{cas possibles}}\\). Tirages successifs : on multiplie le long des branches de l'arbre.", ["Dé : \\(P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}\\)", "Deux dés, somme 7 : \\(\\frac{6}{36} = \\frac{1}{6}\\)"], "Sans remise, il reste une boule de moins au deuxième tirage."],
probeq: ["Mettre en équation", "L'algèbre traduit un énoncé.", "1. Choisir l'inconnue. 2. Écrire l'équation. 3. Résoudre. 4. Vérifier et répondre par une phrase.", ["Trois entiers consécutifs de somme 48 : \\(3n + 3 = 48\\), \\(n = 15\\)"], "Une solution de l'équation peut ne pas convenir à l'énoncé (âge négatif, nombre non entier)."],
polyop: ["Développer et réduire", "On transforme un produit en somme.", "Chaque terme de la première parenthèse multiplie chaque terme de la seconde. Identités : \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\), \\((a + b)(a - b) = a^2 - b^2\\), \\((a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3\\).", ["\\((2x - 1)^2 - (x + 3)(x - 3) = 3x^2 - 4x + 10\\)"], "Un signe \\(-\\) devant une parenthèse change tous les signes à l'intérieur."],
factor2: ["Factoriser au maximum", "On transforme une somme en produit.", "Dans l'ordre : mise en évidence, identités remarquables, trinôme (somme et produit), groupements.", ["\\(3x^2 - 12 = 3(x - 2)(x + 2)\\)", "\\(x^3 + 2x^2 - 9x - 18 = (x + 2)(x - 3)(x + 3)\\)"], "Vérifie que chaque facteur ne peut plus être factorisé."],
sys3: ["Systèmes à trois inconnues", "Trois équations pour trois inconnues.", "Méthode de Gauss : on élimine \\(x\\) dans deux équations, puis \\(y\\) : le système devient triangulaire et on remonte.", ["\\(z = 2\\), puis \\(y + z = 5 \\Rightarrow y = 3\\), puis \\(x + y + z = 6 \\Rightarrow x = 1\\)"], "Vérifie le triplet dans les trois équations."],
domaine: ["Domaine de définition", "L'ensemble des \\(x\\) pour lesquels \\(f(x)\\) existe.", "Dénominateur \\(\\ne 0\\) ; expression sous une racine carrée \\(\\ge 0\\).", ["\\(\\frac{1}{x - 2}\\) : \\(D = \\mathbb{R} \\setminus \\{2\\}\\)", "\\(\\sqrt{x - 2}\\) : \\(D = [2 ; +\\infty[\\)"], "\\(\\frac{\\sqrt{x - 1}}{x - 3}\\) : les deux conditions à la fois."],
f2expr: ["Retrouver l'expression d'une parabole", "Trois informations déterminent une parabole.", "Zéros \\(x_1, x_2\\) : \\(f(x) = a(x - x_1)(x - x_2)\\). Sommet \\((h ; k)\\) : \\(f(x) = a(x - h)^2 + k\\). Un point supplémentaire donne \\(a\\).", ["Zéros \\(-1\\) et \\(3\\), \\(f(0) = -6\\) : \\(a = 2\\)"], "N'oublie pas \\(a\\) : connaître les zéros ne suffit pas."],
racinv: ["Racine carrée et inverse", "Deux fonctions de référence.", "\\(\\sqrt{x}\\) est définie pour \\(x \\ge 0\\) ; \\(\\frac{1}{x}\\) pour \\(x \\ne 0\\). Pour une intersection avec une droite, on obtient une équation du 2e degré.", ["\\(\\sqrt{x} = x - 2 \\Rightarrow x = (x - 2)^2\\) : \\(x = 4\\) (et \\(x = 1\\), à rejeter)"], "Élever au carré peut créer des solutions parasites : vérifie toujours."],
ineq2: ["Inéquations du 2e degré", "On cherche où une parabole est au-dessus ou au-dessous de l'axe.", "Ramener à \\(ax^2 + bx + c \\lessgtr 0\\), chercher les zéros : le trinôme a le signe de \\(a\\) à l'extérieur des racines.", ["\\((x - 1)(x - 4) \\le 0\\) : \\(S = [1 ; 4]\\)", "\\(x^2 - 5x + 4 > 0\\) : \\(S = ]-\\infty ; 1[ \\cup ]4 ; +\\infty[\\)"], "Sans zéro (\\(\\Delta < 0\\)), le signe est constant : \\(S = \\mathbb{R}\\) ou \\(\\varnothing\\)."],
droitesrem: ["Droites remarquables", "Quatre familles de droites dans un triangle.", "Médianes → centre de gravité \\(G\\) (aux \\(\\frac{2}{3}\\) depuis le sommet). Médiatrices → centre du cercle circonscrit. Bissectrices → centre du cercle inscrit. Hauteurs → orthocentre.", ["Médiane de 9 cm : \\(CG = 6\\) cm", "Triangle rectangle : cercle circonscrit centré au milieu de l'hypoténuse"], "Médiane (vers le milieu) et médiatrice (perpendiculaire au milieu) ne sont pas la même droite."],
polydiv: ["Division de polynômes", "Comme pour les entiers : \\(P = Q \\cdot D + R\\).", "Le reste de la division de \\(P(x)\\) par \\((x - a)\\) vaut \\(P(a)\\). Si \\(P(a) = 0\\), \\(P\\) est divisible par \\((x - a)\\). Le schéma de Horner donne le quotient.", ["\\(P(x) = x^2 - 3x + 5\\), par \\((x - 2)\\) : reste \\(P(2) = 3\\)"], "Diviser par \\((x + 1)\\), c'est calculer \\(P(-1)\\)."],
polyfact: ["Racine évidente", "Une racine entière divise le terme constant.", "Tester \\(\\pm 1, \\pm 2, \\dots\\) parmi les diviseurs du terme constant, diviser par \\((x - a)\\), recommencer avec le quotient.", ["\\(x^3 - 7x + 6\\) : \\(P(1) = 0\\), puis \\(x^2 + x - 6 = (x - 2)(x + 3)\\)"], "Équation bicarrée : pose \\(t = x^2\\)."],
fracrat: ["Fractions rationnelles", "Des fractions dont les termes sont des polynômes.", "Simplifier : factoriser puis supprimer les facteurs communs. Additionner : dénominateur commun.", ["\\(\\frac{x^2 - 9}{x + 3} = x - 3\\)", "\\(\\frac{1}{x - 2} + \\frac{1}{x + 2} = \\frac{2x}{x^2 - 4}\\)"], "On simplifie des facteurs, jamais des termes : \\(\\frac{x + 3}{x} \\ne 3\\)."],
eqrat: ["Équations rationnelles", "L'inconnue est au dénominateur.", "1. Valeurs interdites. 2. Multiplier par le dénominateur commun. 3. Résoudre. 4. Écarter les solutions interdites.", ["\\(\\frac{6}{x - 1} = 2 \\Rightarrow x = 4\\)"], "Une solution égale à une valeur interdite doit être rejetée."],
ineq: ["Inéquations du 1er degré", "Comme une équation, avec un sens à respecter.", "On isole \\(x\\). En multipliant ou en divisant par un nombre négatif, on retourne le sens de l'inégalité.", ["\\(3x - 4 \\le 11 \\iff x \\le 5\\)", "\\(-2x > 6 \\iff x < -3\\)"], "Diviser par un nombre négatif retourne le sens de l'inégalité."],
homog: ["Fonctions homographiques", "\\(f(x) = \\frac{ax + b}{cx + d}\\) : son graphe est une hyperbole.", "Asymptote verticale : \\(x = -\\frac{d}{c}\\). Asymptote horizontale : \\(y = \\frac{a}{c}\\). Zéro : \\(x = -\\frac{b}{a}\\).", ["\\(f(x) = \\frac{2x + 1}{x - 3}\\) : AV \\(x = 3\\), AH \\(y = 2\\)"], "La réciproque d'une fonction homographique est encore homographique."],
trigfn: ["Fonctions trigonométriques", "\\(f(x) = A \\sin(kx) + m\\) est une sinusoïde.", "Amplitude \\(|A|\\), période \\(\\frac{2\\pi}{k}\\), valeurs entre \\(m - |A|\\) et \\(m + |A|\\).", ["\\(3\\sin(2x)\\) : amplitude 3, période \\(\\pi\\)"], "Plus \\(k\\) est grand, plus la période est courte."],
droites: ["Équations de droites", "\\(y = mx + h\\) : pente \\(m\\), ordonnée à l'origine \\(h\\).", "\\(m = \\frac{y_B - y_A}{x_B - x_A}\\). Parallèles : même pente. Perpendiculaires : \\(m \\cdot m' = -1\\).", ["Par \\(A(0 ; 1)\\) et \\(B(2 ; 5)\\) : \\(y = 2x + 1\\)", "Perpendiculaire à \\(y = 2x\\) : pente \\(-\\frac{1}{2}\\)"], "Une droite verticale n'a pas de pente : son équation est \\(x = c\\)."],
cercle: ["Équations de cercles", "Les points à distance \\(r\\) du centre.", "\\((x - a)^2 + (y - b)^2 = r^2\\) : centre \\((a ; b)\\), rayon \\(r\\). Forme développée : compléter les carrés.", ["\\((x - 1)^2 + (y + 2)^2 = 9\\) : centre \\((1 ; -2)\\), rayon 3"], "Le second membre est \\(r^2\\), pas \\(r\\)."],
};






const FINE = [];
const fx = (v, k = 6) => +(+v).toFixed(k);

const QVtraps = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 * Math.max(1, Math.abs(value)) && !seen.has(+t.v.toFixed(9)) && seen.add(+t.v.toFixed(9))); };
const QV = (q, value, sol, o = {}) => Object.assign({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}, o.plain ? { plain: true } : {}), sol }, o.fig ? { fig: o.fig } : {}, o.traps ? { traps: QVtraps(value, o.traps) } : {}, o.guide ? { guide: o.guide } : {}, o.ctx ? { ctx: o.ctx } : {});
const QX = (q, expr, sol, o = {}) => Object.assign({ q, spec: Object.assign({ kind: "expr", expr }, o.form ? { form: o.form } : {}), sol }, o.fig ? { fig: o.fig } : {}, o.guide ? { guide: o.guide } : {}, o.ctx ? { ctx: o.ctx } : {}, o.canon ? { canon: o.canon } : {});
const tu = (u) => "\\ \\text{" + u.replace(/([a-zA-Z]+)\^(\d)/, "$1}^$2\\text{") + "}";
const pickN = (arr, n) => shuffle(arr.slice()).slice(0, n);
const lst = (a) => a.map((v) => M(typeof v === "number" ? dec(v) : v)).join(" ; ");
const divisors = (n) => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const hm = (m) => Math.floor(m / 60) + " h " + (m % 60 < 10 ? "0" : "") + (m % 60);


FINE.push(
{ id: "decread", theme: "no", label: "Lire et décomposer un nombre décimal", ex: "3{,}407 = 3 + \\frac{4}{10} + \\frac{7}{1000}", CH: [9], codes: "9NO1\\.0[123]",
hint: "Après la virgule : dixièmes, centièmes, millièmes.",
lesson: ["Lire un nombre décimal", "Chaque chiffre a une valeur selon sa position.", "À gauche de la virgule : unités, dizaines, centaines. À droite : dixièmes, centièmes, millièmes. \\(\\frac{347}{100} = 3{,}47\\).", ["\\(5{,}28\\) : 2 est le chiffre des dixièmes", "\\(3 + \\frac{4}{10} + \\frac{7}{1000} = 3{,}407\\)"], "Dans \\(3{,}47\\), le chiffre des centièmes est 7, mais il y a 347 centièmes en tout."],
g: [
() => { const ds = pickN([1, 2, 3, 4, 5, 6, 7, 8, 9], 5), n = ds[0] * 10 + ds[1] + ds[2] / 10 + ds[3] / 100 + ds[4] / 1000, k = R.int(0, 4), nm = ["dizaines", "unités", "dixièmes", "centièmes", "millièmes"][k]; return QV("Dans le nombre " + M(dec(n)) + ", quel est le chiffre des " + nm + " ?", ds[k], (k < 2 ? "À gauche de la virgule : dizaines, puis unités" : "À droite de la virgule : dixièmes, centièmes, millièmes")  + ". Le chiffre des " + nm + " est " + M(ds[k]) + ".", { guide: [GS("Rangs, de gauche à droite : dizaines, unités, puis dixièmes, centièmes, millièmes. Les " + nm + " sont au combientième rang ?", k + 1, "Rang " + (k + 1) + "."), GS("Chiffre des " + nm + " ?", ds[k], M(ds[k]) + ".")], traps: [TRAP(ds[k === 0 ? 1 : k - 1], "Attention aux rangs : dizaines, unités, puis après la virgule dixièmes, centièmes, millièmes."), TRAP(ds[k === 4 ? 3 : k + 1], "Attention aux rangs : dizaines, unités, puis après la virgule dixièmes, centièmes, millièmes.")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), v = a + b / 10 + c / 1000; return QV("Écris en nombre décimal : " + M(a) + " unités, " + M(b) + " dixièmes et " + M(c) + " millièmes.", fx(v), M(a + " + \\frac{" + b + "}{10} + \\frac{" + c + "}{1000} = " + dec(v)) + " (il n'y a pas de centième : on écrit 0).", { guide: [GS("Chiffre des centièmes (il n'y en a pas) ?", 0, "0 : on l'écrit pour garder la place."), GS("Le nombre ?", fx(v), M(dec(v)) + ".")], traps: [TRAP(fx(a + b / 10 + c / 100), "Il n'y a pas de centièmes : on écrit 0 à leur place, puis les millièmes."), TRAP(fx(a + b / 100 + c / 1000), "Les dixièmes sont le 1er chiffre après la virgule.")], plain: true }); },
() => { if (R.rand() < 0.5) { const n = R.int(101, 999), k = R.pick([10, 100]); if (n % 10 === 0) return GEN.decread(3); return QV("Combien y a-t-il de " + (k === 10 ? "dixièmes" : "centièmes") + " en tout dans " + M(dec(n / k)) + " ?", n, M(dec(n / k) + " = \\frac{" + n + "}{" + k + "}") + " : il y a " + M(n) + (k === 10 ? " dixièmes." : " centièmes."), { guide: [GS("Combien d'unités entières dans " + M(dec(n / k)) + " ?", Math.floor(n / k), M(Math.floor(n / k)) + "."), GS("Une unité = " + k + " " + (k === 10 ? "dixièmes" : "centièmes") + ". En tout (unités · " + k + " + le reste) ?", n, M(n) + ".")], traps: [TRAP(n % 10, "On demande le nombre total de " + (k === 10 ? "dixièmes" : "centièmes") + ", pas seulement le chiffre des " + (k === 10 ? "dixièmes" : "centièmes") + "."), TRAP(Math.floor(n / k), "Ce sont les unités ; chaque unité vaut " + k + " " + (k === 10 ? "dixièmes" : "centièmes") + ".")] }); } const n = R.int(1001, 9999), k = R.pick([100, 1000]); if (n % 10 === 0) return GEN.decread(3); return QV("Écris " + M("\\frac{" + n + "}{" + k + "}") + " en nombre décimal.", fx(n / k), "Diviser par " + M(k) + " : la virgule recule de " + (k === 100 ? "deux" : "trois") + " rangs. " + M("\\frac{" + n + "}{" + k + "} = " + dec(n / k)), { plain: true, traps: [TRAP(fx(n / (k === 100 ? 1000 : 100)), "Diviser par " + k + " fait reculer la virgule de " + (k === 100 ? "deux" : "trois") + " rangs (autant que de zéros)."), TRAP(fx(n / 10), "Diviser par " + k + " : la virgule recule de " + (k === 100 ? "deux" : "trois") + " rangs, pas d'un seul.")], guide: [GS("Diviser par " + k + " : de combien de rangs la virgule recule-t-elle ?", k === 100 ? 2 : 3, (k === 100 ? 2 : 3) + " rangs."), GS("Le nombre décimal ?", fx(n / k), M(dec(n / k)) + ".")] }); },
] },
{ id: "deccomp", theme: "no", label: "Comparer et ranger des nombres décimaux", ex: "3{,}7 > 3{,}65", CH: [9], codes: "9NO1\\.0[45]",

hint: "Écris les nombres avec autant de décimales (3,7 = 3,70) : tu peux alors les comparer rang par rang, les ranger ou calculer leur écart (370 centièmes − 365 centièmes).",
lesson: ["Comparer des décimaux", "Le nombre le plus long n'est pas le plus grand.", "On compare rang par rang, de gauche à droite. On peut compléter avec des zéros : \\(3{,}7 = 3{,}70\\).", ["\\(3{,}7 > 3{,}65\\) car \\(3{,}70 > 3{,}65\\)", "\\(0{,}09 < 0{,}1\\) car \\(0{,}09 < 0{,}10\\)"], "\\(4{,}12 < 4{,}5\\) : 12 centièmes, c'est moins que 5 dixièmes (50 centièmes)."],
g: [
() => { const a = R.int(11, 98) / 10; if (Number.isInteger(a)) return GEN.deccomp(1); const b = fx(a + R.pick([-0.07, -0.05, -0.03, 0.02, 0.04, 0.06])), big = R.rand() < 0.5; return QV("Quel est le plus " + (big ? "grand" : "petit") + " de ces deux nombres : " + M(dec(a)) + " ou " + M(dec(b)) + " ?", big ? Math.max(a, b) : Math.min(a, b), "On écrit " + M(dec(a) + " = " + a.toFixed(2).replace(".", "{,}")) + " : " + M(dec(Math.min(a, b)) + " < " + dec(Math.max(a, b))) + ".", { guide: [GS("Écris " + M(dec(a)) + " avec deux chiffres après la virgule : " + M(a.toFixed(2).replace(".", "{,}")) + ". Compare les centièmes : le plus grand des deux ?", Math.max(a, b), M(dec(Math.max(a, b))) + "."), ...(big ? [] : [GS("Donc le plus petit ?", Math.min(a, b), M(dec(Math.min(a, b))) + ".")])], traps: [TRAP(big ? Math.min(a, b) : Math.max(a, b), "Compare chiffre par chiffre, en écrivant les deux nombres avec autant de décimales.")] }); },
() => { const b = R.int(2, 9), vs = [b + R.int(1, 9) / 10, b + R.int(1, 9) / 100, b + R.int(11, 99) / 100, b + R.int(101, 999) / 1000].map((v) => fx(v)); if (new Set(vs).size < 4) return GEN.deccomp(2); const big = R.rand() < 0.5, s = vs.slice().sort((x, y) => x - y); return QV("Quel est le plus " + (big ? "grand" : "petit") + " de ces nombres ? " + lst(shuffle(vs.slice())), big ? s[3] : s[0], "Rangés dans l'ordre croissant : " + M(s.map(dec).join(" < ")) + ".", { guide: [GS("Écris-les tous avec trois décimales. Le plus " + (big ? "petit" : "grand") + " ?", big ? s[0] : s[3], M(dec(big ? s[0] : s[3])) + "."), GS("Le plus " + (big ? "grand" : "petit") + " ?", big ? s[3] : s[0], M(s.map(dec).join(" < ")) + ".")], traps: [TRAP(big ? s[0] : s[3], "C'est le plus " + (big ? "petit" : "grand") + "."), TRAP(vs[3], "Un nombre n'est pas plus grand parce qu'il a plus de chiffres après la virgule.")] }); },
() => { const k = R.pick([10, 100]), a2 = k === 10 ? R.int(11, 98) / 10 : R.int(101, 998) / 100, b = fx(a2 + 1 / k); return QV("Quel nombre est exactement au milieu entre " + M(dec(a2)) + " et " + M(dec(b)) + " ?", fx(a2 + 0.5 / k), "On écrit " + M(dec(a2) + " = " + a2.toFixed(k === 10 ? 2 : 3).replace(".", "{,}")) + " et " + M(dec(b) + " = " + b.toFixed(k === 10 ? 2 : 3).replace(".", "{,}")) + " : le milieu est " + M(dec(fx(a2 + 0.5 / k))) + ".", { guide: [GS("Écart entre les deux nombres ?", 1 / k, M(dec(1 / k)) + "."), GS("La moitié de l'écart ?", 0.5 / k, M(dec(0.5 / k)) + "."), GS("Milieu = le plus petit + la moitié de l'écart ?", fx(a2 + 0.5 / k), M(dec(fx(a2 + 0.5 / k))) + ".")], traps: [TRAP(fx(a2 + 0.1 / k), "Le milieu est à mi-chemin : la moitié de l'écart " + dec(1 / k) + " est " + dec(0.5 / k) + "."), TRAP(fx(a2 + 0.5 / k / 10), "Écris les deux nombres avec un chiffre de plus après la virgule, puis prends le milieu.")] }); },
] },
{ id: "decarr", theme: "no", label: "Encadrer et arrondir", ex: "3{,}476 \\approx 3{,}48", CH: [9], codes: "9NO1\\.0[67]",
hint: "Regarde le chiffre juste après celui que tu gardes : de 0 à 4 on garde, de 5 à 9 on augmente de 1.",
lesson: ["Arrondir, encadrer", "Arrondir, c'est remplacer un nombre par un nombre proche, plus simple.", "On regarde le chiffre qui suit le rang demandé : 0 à 4, on garde ; 5 à 9, on augmente de 1. Encadrer au dixième : \\(7{,}3 < 7{,}386 < 7{,}4\\).", ["\\(3{,}476 \\approx 3{,}48\\) au centième", "\\(3{,}476 \\approx 3{,}5\\) au dixième"], "\\(4{,}996 \\approx 5{,}00\\) au centième : la retenue se propage."],
g: [
() => { const n0 = R.int(1000, 99999); if (n0 % 10 === 0 || n0 % 100 < 10) return GEN.decarr(1); const v = n0 / 1000, k = R.pick([1, 2]), r = Math.round(v * 10 ** k) / 10 ** k; return QV("Arrondis " + M(dec(v)) + " au " + (k === 1 ? "dixième" : "centième") + ".", r, "On regarde le chiffre suivant : " + M(dec(v) + " \\approx " + dec(r)) + ".", { guide: [GS("Chiffre juste après le " + (k === 1 ? "dixième" : "centième") + " ?", Math.floor(n0 / 10 ** (2 - k)) % 10, M(Math.floor(n0 / 10 ** (2 - k)) % 10) + (Math.floor(n0 / 10 ** (2 - k)) % 10 >= 5 ? " : 5 ou plus, on monte." : " : moins de 5, on garde.")), GS("Arrondi ?", r, M(dec(v) + " \\approx " + dec(r)) + ".")], traps: [TRAP(Math.floor(v * 10 ** k) / 10 ** k === r ? r6(r + 10 ** -k) : Math.floor(v * 10 ** k) / 10 ** k, "On regarde le chiffre juste après : 5 ou plus, on arrondit vers le haut ; sinon, vers le bas."), TRAP(Math.round(v * 10 ** (3 - k)) / 10 ** (3 - k) !== v && 3 - k !== k ? Math.round(v * 10 ** (3 - k)) / 10 ** (3 - k) : NaN, k === 1 ? "Au dixième : un seul chiffre après la virgule." : "Au centième : deux chiffres après la virgule.")] }); },
() => { const n0 = R.int(1001, 9999); if (n0 % 100 === 0 || n0 % 10 === 0) return GEN.decarr(2); const v = n0 / 1000, lo = Math.floor(v * 10) / 10, up = R.rand() < 0.5; return QV("On encadre " + M(dec(v)) + " par deux nombres consécutifs à un chiffre après la virgule. Quel est le plus " + (up ? "grand" : "petit") + " des deux ?", up ? fx(lo + 0.1) : lo, M(dec(lo) + " < " + dec(v) + " < " + dec(fx(lo + 0.1))) + ".", { guide: [GS("On coupe après le premier chiffre après la virgule : " + (up ? "le plus petit" : "le plus grand") + " des deux ?", up ? lo : fx(lo + 0.1), M(dec(up ? lo : fx(lo + 0.1))) + "."), GS((up ? "Le plus grand (un dixième de plus) ?" : "Le plus petit (un dixième de moins) ?"), up ? fx(lo + 0.1) : lo, M(dec(lo) + " < " + dec(v) + " < " + dec(fx(lo + 0.1))) + ".")], traps: [TRAP(up ? lo : fx(lo + 0.1), up ? "C'est le plus petit des deux." : "C'est le plus grand des deux."), TRAP(up ? fx(lo + 0.01 * 10 + 0.1) : fx(lo - 0.1), "Les deux nombres sont consécutifs et entourent " + dec(v) + ".")] }); },
() => { if (R.rand() < 0.5) { const u = R.int(2, 8), v = u + R.pick([0.995, 0.996, 0.997, 0.998]); return QV("Arrondis " + M(dec(v)) + " au centième.", u + 1, "Le chiffre des millièmes est au moins 5 : on augmente les centièmes, et la retenue se propage : " + M(dec(v) + " \\approx " + (u + 1) + "{,}00") + ".", { guide: [GS("Chiffre des millièmes ?", Math.round((v - u) * 1000) % 10, "Au moins 5 : on augmente les centièmes."), GS("0,99 + 0,01 = 1 : l'arrondi au centième ?", u + 1, M((u + 1) + "{,}00") + ".")], traps: [TRAP(r6(u + 0.99), "Le chiffre des millièmes est au moins 5 : 0,99 + 0,01 fait passer à l'unité suivante."), TRAP(u, "On arrondit vers le haut : le chiffre suivant est au moins 5.")] }); } const v = R.int(1050, 9940) + R.int(1, 9) / 10, k = R.pick([10, 100]); if (Math.round(v) % k === k / 2) return GEN.decarr(3); return QV("Arrondis " + M(nb(v)) + " à la " + (k === 10 ? "dizaine" : "centaine") + ".", Math.round(v / k) * k, "On regarde le chiffre des " + (k === 10 ? "unités" : "dizaines") + " : " + M(nb(v) + " \\approx " + nb(Math.round(v / k) * k)) + ".", { traps: [TRAP(Math.round(v / k) * k === Math.floor(v / k) * k ? Math.ceil(v / k) * k : Math.floor(v / k) * k, "Regarde le chiffre juste après le rang demandé : de 0 à 4 on arrondit vers le bas, de 5 à 9 vers le haut."), TRAP(Math.round(v / (110 - k)) * (110 - k), "Tu as arrondi à la " + (k === 10 ? "centaine" : "dizaine") + ". On demande la " + (k === 10 ? "dizaine" : "centaine") + "."), TRAP(Math.round(v), "Tu as arrondi à l'unité. On demande la " + (k === 10 ? "dizaine" : "centaine") + ".")], guide: [GS("Chiffre des " + (k === 10 ? "unités" : "dizaines") + " (celui qui suit le rang demandé) ?", k === 10 ? Math.floor(v) % 10 : Math.floor(v / 10) % 10, "5 ou plus : on monte ; sinon on garde."), GS("Arrondi ?", Math.round(v / k) * k, M(nb(Math.round(v / k) * k)) + ".")] }); },
] },
{ id: "ordgr", theme: "no", label: "Ordre de grandeur", ex: "48{,}7 \\cdot 21{,}2 \\approx 50 \\cdot 20", CH: [9], again: [10], codes: "9NO2\\.02|10NO1\\.01",
hint: "Arrondis chaque nombre pour obtenir un calcul que tu peux faire de tête.",
lesson: ["Ordre de grandeur", "Avant de calculer, on estime le résultat.", "On remplace chaque nombre par un nombre proche et simple, puis on calcule de tête. Cela permet de repérer une erreur de virgule.", ["\\(398 + 513 \\approx 400 + 500 = 900\\)", "\\(48{,}7 \\cdot 21{,}2 \\approx 50 \\cdot 20 = 1000\\)"], "Un ordre de grandeur n'est pas le résultat exact : \\(48{,}7 \\cdot 21{,}2 = 1032{,}44\\)."],
g: [
() => { const A = R.int(2, 9) * 100, B = R.int(2, 9) * 100, a = A + R.nz(-18, 18), b = B + R.nz(-18, 18); return QV("Estime " + M(a + " + " + b) + " en arrondissant chaque nombre à la centaine.", A + B, M(a + " \\approx " + A) + " et " + M(b + " \\approx " + B) + " : " + M(A + " + " + B + " = " + (A + B)) + "."); },
() => { const A = R.int(2, 9) * 10, B = R.int(2, 6) * 10, a = fx(A + R.pick([-2.3, -1.2, 0.8, 1.9])), b = fx(B + R.pick([-1.8, -0.7, 1.3, 2.4])); return QV("Estime " + M(dec(a) + " \\cdot " + dec(b)) + " en arrondissant chaque nombre à la dizaine.", A * B, M(dec(a) + " \\approx " + A) + " et " + M(dec(b) + " \\approx " + B) + " : " + M(A + " \\cdot " + B + " = " + nb(A * B)) + "."); },
() => { const [B, q] = R.pick([[20, 100], [20, 150], [20, 200], [40, 50], [40, 100], [50, 40], [50, 80], [50, 120]]), a = q * B + R.nz(-300, 300), b = fx(B + R.pick([-1.8, -0.7, 1.3, 2.4])); return QV("Estime " + M(nb(a) + " : " + dec(b)) + " en arrondissant le premier nombre au millier et le second à la dizaine.", q, M(nb(a) + " \\approx " + nb(q * B)) + " et " + M(dec(b) + " \\approx " + B) + " : " + M(nb(q * B) + " : " + B + " = " + q) + "."); },
] },
{ id: "decadd", theme: "no", label: "Additionner et soustraire des décimaux", ex: "12{,}4 - 3{,}75 = 8{,}65", CH: [9], again: [10], codes: "9NO2\\.03|10NO1\\.01",
hint: "Aligne les virgules : unités sous unités, dixièmes sous dixièmes. Complète avec des zéros.",
lesson: ["Additionner, soustraire", "On additionne des chiffres de même rang.", "On aligne les virgules et on complète avec des zéros : \\(12{,}4 - 3{,}75 = 12{,}40 - 3{,}75\\).", ["\\(4{,}7 + 2{,}6 = 7{,}3\\)", "\\(12{,}40 - 3{,}75 = 8{,}65\\)"], "\\(2{,}5 + 1{,}25 \\ne 3{,}30\\) : 5 dixièmes et 25 centièmes font 75 centièmes, donc \\(3{,}75\\)."],
g: [
() => { const a = R.int(11, 99) / 10, b = R.int(11, 99) / 10; return QV("Calcule : " + M(dec(a) + " + " + dec(b)), fx(a + b), M(dec(a) + " + " + dec(b) + " = " + dec(fx(a + b)))); },
() => { const a = R.int(101, 300) / 10, b0 = R.int(105, 995); if (b0 % 10 === 0) return GEN.decadd(2); const b = b0 / 100; return QV("Calcule : " + M(dec(a) + " - " + dec(b)), fx(a - b), M(a.toFixed(2).replace(".", "{,}") + " - " + dec(b) + " = " + dec(fx(a - b)))); },
() => { const A = R.pick([10, 20, 50, 100]), b0 = R.int(105, 495); if (b0 % 10 === 0) return GEN.decadd(3); const b = b0 / 100, c = R.int(3, 9) / 10; return QV("Calcule : " + M(A + " - " + dec(b) + " - " + dec(c)), fx(A - b - c), M(A + " - " + dec(b) + " = " + dec(fx(A - b))) + ", puis " + M(dec(fx(A - b)) + " - " + dec(c) + " = " + dec(fx(A - b - c))) + "."); },
] },
{ id: "dec10", theme: "no", label: "Multiplier et diviser par 10, 100, 1000", ex: "3{,}47 \\cdot 100 = 347", CH: [9],  codes: "9NO2\\.04",
hint: "Multiplier par 10, 100, 1000 : la virgule avance de 1, 2, 3 rangs. Multiplier par 0,1, c'est diviser par 10.",
lesson: ["× et : par 10, 100, 1000", "Chaque chiffre change de rang.", "\\(\\cdot\\,10\\) : la virgule avance d'un rang vers la droite ; \\(: 10\\) : elle recule d'un rang. Multiplier par \\(0{,}1\\) revient à diviser par \\(10\\) ; diviser par \\(0{,}1\\) revient à multiplier par \\(10\\).", ["\\(3{,}47 \\cdot 100 = 347\\)", "\\(52{,}6 : 1000 = 0{,}0526\\)", "\\(8{,}3 \\cdot 0{,}01 = 0{,}083\\)"], "\\(4{,}5 : 0{,}1 = 45\\) : diviser par un nombre plus petit que 1 agrandit."],
g: [
() => { const n = R.int(12, 9999); if (n % 10 === 0) return GEN.dec10(1); const v = n / 100, k = R.pick([10, 100, 1000]); return QV("Calcule : " + M(dec(v) + " \\cdot " + k), fx(v * k), "La virgule avance de " + (String(k).length - 1) + " rang" + (k > 10 ? "s" : "") + " : " + M(dec(v) + " \\cdot " + k + " = " + nb(fx(v * k))) + ".", { guide: [GS("Combien de zéros dans " + k + " ? (la virgule avance d'autant de rangs vers la droite)", (String(k).length - 1), (String(k).length - 1) + " rang(s)."), GS("Résultat ?", fx(v * k), M(dec(v) + " \\cdot " + k + " = " + nb(fx(v * k))) + ".")], traps: [TRAP(fx(v * k / 10), "La virgule avance d'autant de rangs qu'il y a de zéros : " + (String(k).length - 1) + "."), TRAP(fx(v * k * 10), "Un rang de trop : " + k + " a " + (String(k).length - 1) + " zéro" + (k > 10 ? "s" : "") + "."), TRAP(fx(v / k), "Multiplier par " + k + " agrandit le nombre : la virgule avance vers la droite.")], plain: true }); },
() => { const n = R.int(12, 9999); if (n % 10 === 0) return GEN.dec10(2); const v = n / 10, k = R.pick([10, 100, 1000]); return QV("Calcule : " + M(dec(v) + " : " + k), fx(v / k), "La virgule recule : " + M(dec(v) + " : " + k + " = " + dec(fx(v / k))) + ".", { guide: [GS("Combien de zéros dans " + k + " ? (la virgule recule d'autant de rangs vers la gauche)", (String(k).length - 1), (String(k).length - 1) + " rang(s)."), GS("Résultat ?", fx(v / k), M(dec(v) + " : " + k + " = " + dec(fx(v / k))) + ".")], traps: [TRAP(fx(v / k * 10), "La virgule recule d'autant de rangs qu'il y a de zéros : " + (String(k).length - 1) + "."), TRAP(fx(v / k / 10), "Un rang de trop : " + k + " a " + (String(k).length - 1) + " zéro" + (k > 10 ? "s" : "") + "."), TRAP(fx(v * k), "Diviser par " + k + " rend le nombre plus petit : la virgule recule.")], plain: true }); },
() => { const n = R.int(12, 999); if (n % 10 === 0) return GEN.dec10(3); const v = n / 10, k = R.pick([0.1, 0.01, 0.001]), mul = R.rand() < 0.5, r = fx(mul ? v * k : v / k); return QV("Calcule : " + M(dec(v) + (mul ? " \\cdot " : " : ") + dec(k)), r, (mul ? "Multiplier par " + M(dec(k)) + " revient à diviser par " + M(Math.round(1 / k)) : "Diviser par " + M(dec(k)) + " revient à multiplier par " + M(Math.round(1 / k))) + " : " + M(nb(r)) + ".", { guide: [GS((mul ? "Multiplier" : "Diviser") + " par " + dec(k) + " revient à " + (mul ? "diviser" : "multiplier") + " par quel nombre ?", Math.round(1 / k), M(Math.round(1 / k)) + "."), GS("Résultat ?", r, M(nb(r)) + ".")], traps: [TRAP(fx(mul ? v / k : v * k), mul ? "Multiplier par " + dec(k) + " rend le nombre plus petit : c'est diviser par " + Math.round(1 / k) + "." : "Diviser par " + dec(k) + " rend le nombre plus grand : c'est multiplier par " + Math.round(1 / k) + "."), TRAP(fx(mul ? v * k * 10 : v / k / 10), "Compte bien les rangs : " + dec(k) + " = 1 : " + Math.round(1 / k) + ".")], plain: true }); },
] },
{ id: "decmul", theme: "no", label: "Multiplier des nombres décimaux", ex: "2{,}3 \\cdot 1{,}4 = 3{,}22", CH: [9], again: [10], codes: "9NO2\\.05|10NO1\\.01",
hint: "Calcule sans les virgules, puis replace autant de chiffres après la virgule qu'il y en a en tout dans les deux facteurs.",
lesson: ["Multiplier des décimaux", "On multiplie comme des entiers, puis on place la virgule.", "Le produit a autant de décimales que les deux facteurs réunis.", ["\\(2{,}3 \\cdot 1{,}4\\) : \\(23 \\cdot 14 = 322\\), deux décimales : \\(3{,}22\\)", "\\(0{,}03 \\cdot 0{,}4 = 0{,}012\\)"], "\\(0{,}5 \\cdot 0{,}5 = 0{,}25\\) : multiplier par un nombre plus petit que 1 diminue."],
g: [
() => { const a = R.int(11, 99) / 10, n = R.int(2, 9); return QV("Calcule sans calculatrice : " + M(dec(a) + " \\cdot " + n), fx(a * n), M(Math.round(a * 10) + " \\cdot " + n + " = " + Math.round(a * 10) * n) + ", une décimale : " + M(dec(fx(a * n))) + "."); },
() => { const a = R.int(11, 99) / 10, b = R.int(11, 49) / 10; return QV("Calcule sans calculatrice : " + M(dec(a) + " \\cdot " + dec(b)), fx(a * b), M(Math.round(a * 10) + " \\cdot " + Math.round(b * 10) + " = " + Math.round(a * 10) * Math.round(b * 10)) + ", deux décimales : " + M(dec(fx(a * b))) + "."); },
() => { const [a, b] = R.rand() < 0.5 ? [R.int(2, 9) / 100, R.int(2, 9) / 10] : R.pick([[1.25, 0.8], [2.5, 0.4], [0.125, 8], [1.5, 0.06], [0.25, 0.12], [0.75, 0.4]]); return QV("Calcule sans calculatrice : " + M(dec(a) + " \\cdot " + dec(b)), fx(a * b), "On calcule sans les virgules, puis on replace les décimales : " + M(dec(a) + " \\cdot " + dec(b) + " = " + dec(fx(a * b))) + "."); },
] },
{ id: "decdiv", theme: "no", label: "Diviser des nombres décimaux", ex: "12 : 0{,}4 = 30", CH: [9], again: [10], codes: "9NO2\\.06|10NO1\\.01",
hint: "Pour diviser par un décimal, multiplie les deux nombres par 10 (ou 100) : le quotient ne change pas.",
lesson: ["Diviser des décimaux", "On se ramène à une division par un entier.", "Le quotient ne change pas si on multiplie le dividende et le diviseur par le même nombre : \\(12 : 0{,}4 = 120 : 4\\).", ["\\(7{,}2 : 3 = 2{,}4\\)", "\\(12 : 0{,}4 = 120 : 4 = 30\\)", "\\(8{,}64 : 2{,}4 = 86{,}4 : 24 = 3{,}6\\)"], "\\(6 : 0{,}5 = 12\\) : diviser par 0,5, c'est doubler."],
g: [
() => { const q = R.int(11, 99) / 10, n = R.int(2, 9); return QV("Calcule sans calculatrice : " + M(dec(fx(q * n)) + " : " + n), q, M(Math.round(q * n * 10) + " : " + n + " = " + Math.round(q * 10)) + ", donc " + M(dec(fx(q * n)) + " : " + n + " = " + dec(q)) + "."); },
() => { const [b, m] = R.pick([[0.2, 5], [0.4, 5], [0.5, 2], [0.25, 4], [0.8, 5]]), q = m * R.int(2, 9), D = Math.round(q * b); return QV("Calcule sans calculatrice : " + M(D + " : " + dec(b)), q, "On multiplie les deux nombres par " + (b === 0.25 ? "100" : "10") + " : " + M((b === 0.25 ? D * 100 : D * 10) + " : " + Math.round(b * (b === 0.25 ? 100 : 10)) + " = " + q) + "."); },
() => { const q = R.int(11, 99) / 10, b = R.int(11, 49) / 10; return QV("Calcule sans calculatrice : " + M(dec(fx(q * b)) + " : " + dec(b)), q, "On multiplie les deux nombres par 10 : " + M(dec(fx(q * b * 10)) + " : " + Math.round(b * 10) + " = " + dec(q)) + "."); },
] },
{ id: "decprob", theme: "no", label: "Problèmes avec des nombres décimaux", ex: "3 \\cdot 2{,}40 + 1{,}75", CH: [9], codes: "9NO2\\.0[78]",
hint: "Écris d'abord le calcul à faire (une ligne), puis calcule en respectant les priorités.",
lesson: ["Problèmes avec des décimaux", "Prix, mesures, monnaie : la vie courante est pleine de décimaux.", "On repère les données, on écrit le calcul, on estime l'ordre de grandeur, puis on calcule.", ["3 cahiers à \\(2{,}40\\) CHF : \\(3 \\cdot 2{,}40 = 7{,}20\\) CHF", "Monnaie sur 20 CHF : \\(20 - 7{,}20 = 12{,}80\\) CHF"], "Vérifie que la réponse est plausible : une monnaie rendue ne dépasse pas le billet donné."],
g: [
() => { const n = R.int(3, 8), p = R.int(23, 59) * 5 / 100; return QV("Un cahier coûte " + M(p.toFixed(2).replace(".", "{,}")) + " CHF. Combien coûtent " + M(n) + " cahiers (en CHF) ?", fx(n * p), M(n + " \\cdot " + dec(p) + " = " + dec(fx(n * p))) + " CHF.", { guide: [GS("Pour " + n + " cahiers, on multiplie le prix par " + n + ". Sans virgule : " + M(n + " \\cdot " + Math.round(p * 100)) + " = ? (en centimes)", Math.round(n * p * 100), M(Math.round(n * p * 100)) + " centimes."), GS("En CHF ?", fx(n * p), M(dec(fx(n * p))) + " CHF.")], traps: [TRAP(fx(n + p), "Pour " + n + " cahiers, on multiplie le prix par " + n + "."), TRAP(fx(n * p * 10), "Vérifie la place de la virgule.")]}); },
() => { const n1 = R.int(2, 5), p1 = R.int(23, 79) * 5 / 100, n2 = R.int(2, 4), p2 = R.int(9, 36) * 5 / 100, tot = fx(n1 * p1 + n2 * p2), billet = tot < 20 ? 20 : 50; return QV("Tu achètes " + M(n1) + " cahiers à " + M(p1.toFixed(2).replace(".", "{,}")) + " CHF et " + M(n2) + " stylos à " + M(p2.toFixed(2).replace(".", "{,}")) + " CHF. Tu paies avec un billet de " + M(billet) + " CHF. Combien te rend-on (en CHF) ?", fx(billet - tot), "Total : " + M(n1 + " \\cdot " + dec(p1) + " + " + n2 + " \\cdot " + dec(p2) + " = " + dec(tot)) + " CHF. Monnaie : " + M(billet + " - " + dec(tot) + " = " + dec(fx(billet - tot))) + " CHF.", { guide: [GS("Prix des cahiers ?", fx(n1 * p1), M(n1 + " \\cdot " + dec(p1) + " = " + dec(fx(n1 * p1))) + " CHF."), GS("Prix des stylos ?", fx(n2 * p2), M(n2 + " \\cdot " + dec(p2) + " = " + dec(fx(n2 * p2))) + " CHF."), GS("Total ?", tot, M(dec(tot)) + " CHF."), GS("Monnaie rendue sur " + billet + " CHF ?", fx(billet - tot), M(billet + " - " + dec(tot) + " = " + dec(fx(billet - tot))) + " CHF.")], traps: [TRAP(tot, "C'est le prix total ; on demande la monnaie rendue."), TRAP(fx(billet - n1 * p1 - p2), "Il y a " + n2 + " stylos, pas un seul.")]}); },
() => { const k = R.int(3, 6), per = R.int(18, 50) / 2, tot = per * k, a = Math.round(tot * 0.7 * 2) / 2, b = fx(tot - a); return QV(M(k) + " amis partagent équitablement une addition : " + M(dec(a)) + " CHF de pizzas et " + M(dec(b)) + " CHF de boissons. Combien chacun paie-t-il (en CHF) ?", per, "Total : " + M(dec(a) + " + " + dec(b) + " = " + dec(tot)) + " CHF. Part : " + M(dec(tot) + " : " + k + " = " + dec(per)) + " CHF.", { guide: [GS("Addition totale ?", tot, M(dec(a) + " + " + dec(b) + " = " + dec(tot)) + " CHF."), GS("Part de chacun : " + M(dec(tot) + " : " + k) + " = ?", per, M(dec(per)) + " CHF.")], traps: [TRAP(tot, "C'est l'addition totale ; chacun paie une part."), TRAP(fx(a / k), "N'oublie pas les boissons dans le total.")] }); },
] },
{ id: "pow9", theme: "no", label: "Carrés, cubes et puissances", ex: "5^3 = 5 \\cdot 5 \\cdot 5 = 125", CH: [9], codes: "9NO3\\.01",
hint: "a² = a · a et a³ = a · a · a. L'exposant compte le nombre de facteurs.",
lesson: ["Puissances", "Une puissance est une multiplication répétée.", "\\(a^n\\) est le produit de \\(n\\) facteurs égaux à \\(a\\). \\(10^n\\) s'écrit 1 suivi de \\(n\\) zéros.", ["\\(5^3 = 5 \\cdot 5 \\cdot 5 = 125\\)", "\\(0{,}3^2 = 0{,}3 \\cdot 0{,}3 = 0{,}09\\)", "\\(10^4 = 10'000\\)"], "\\(2^3 = 8\\) et non \\(6\\) : on ne multiplie pas la base par l'exposant."],
g: [
() => { if (R.rand() < 0.6) { const a = R.int(2, 12); return QV("Calcule : " + M(a + "^2"), a * a, M(a + "^2 = " + a + " \\cdot " + a + " = " + a * a), { guide: [GS(M(a + "^2") + " = " + M(a + " \\cdot " + a) + " = ?", a * a, M(a * a) + ".")], traps: [TRAP(2 * a, a + "² = " + a + " · " + a + ", pas 2 · " + a + "."), TRAP(a * a + a, a + "² = " + a + " · " + a + ".")] }); } const a = R.int(2, 5); return QV("Calcule : " + M(a + "^3"), a ** 3, M(a + "^3 = " + a + " \\cdot " + a + " \\cdot " + a + " = " + a ** 3), { guide: [GS(M(a + " \\cdot " + a) + " = ?", a * a, M(a * a) + "."), GS("Encore " + M("\\cdot " + a) + " : " + M(a + "^3") + " = ?", a ** 3, M(a ** 3) + ".")], traps: [TRAP(3 * a, a + "³ = " + a + " · " + a + " · " + a + ", pas 3 · " + a + "."), TRAP(a * a, "C'est " + a + "² ; " + a + "³ a trois facteurs.")] }); },
() => { const t = R.int(0, 2); if (t === 0) { const a = R.int(2, 9) / 10; return QV("Calcule : " + M(dec(a) + "^2"), fx(a * a), M(dec(a) + " \\cdot " + dec(a) + " = " + dec(fx(a * a))), { guide: [GS("Sans la virgule : " + M(Math.round(a * 10) + "^2") + " = ?", Math.round(a * 10) ** 2, M(Math.round(a * 10) ** 2) + "."), GS("Une décimale dans chaque facteur : deux en tout. Résultat ?", fx(a * a), M(dec(fx(a * a))) + ".")], traps: [TRAP(fx(2 * a), dec(a) + "² = " + dec(a) + " · " + dec(a) + ", pas 2 · " + dec(a) + "."), TRAP(fx(a * a * 10), "Deux décimales dans chaque facteur : le résultat en a deux.")] }); } if (t === 1) { const n = R.int(3, 6); return QV("Calcule : " + M("10^" + n), 10 ** n, M("10^" + n) + " s'écrit 1 suivi de " + n + " zéros : " + M(nb(10 ** n)) + ".", { guide: [GS("Combien de zéros après le 1 ?", n, n + " zéros."), GS(M("10^" + n) + " = ?", 10 ** n, M(nb(10 ** n)) + ".")], traps: [TRAP(10 * n, M("10^{" + n + "}") + " s'écrit 1 suivi de " + n + " zéros, pas 10 · " + n + "."), TRAP(10 ** (n - 1), M("10^{" + n + "}") + " : 1 suivi de " + n + " zéros.")] }); } const a = R.int(11, 15) / 10; return QV("Calcule : " + M(dec(a) + "^2"), fx(a * a), M(dec(a) + " \\cdot " + dec(a) + " = " + dec(fx(a * a))), { guide: [GS("Sans la virgule : " + M(Math.round(a * 10) + "^2") + " = ?", Math.round(a * 10) ** 2, M(Math.round(a * 10) ** 2) + "."), GS("Une décimale dans chaque facteur : deux en tout. Résultat ?", fx(a * a), M(dec(fx(a * a))) + ".")], traps: [TRAP(fx(2 * a), dec(a) + "² = " + dec(a) + " · " + dec(a) + ", pas 2 · " + dec(a) + "."), TRAP(fx(a * a * 10), "Deux décimales dans chaque facteur : le résultat en a deux.")] }); },
() => { const a = R.int(4, 9), b = R.int(2, 3), c = b === 2 ? R.int(4, 5) : R.int(2, 5), v = a * a - b ** 3 + 2 ** c; return QV("Calcule : " + M(a + "^2 - " + b + "^3 + 2^" + c), v, M(a * a + " - " + b ** 3 + " + " + 2 ** c + " = " + v), { guide: [GS(M(a + "^2") + " = ?", a * a, M(a * a) + "."), GS(M(b + "^3") + " = ?", b ** 3, M(b ** 3) + "."), GS(M("2^" + c) + " = ?", 2 ** c, M(2 ** c) + "."), GS("Résultat : " + M(a * a + " - " + b ** 3 + " + " + 2 ** c) + " = ?", v, M(v) + ".")], traps: [TRAP(2 * a - 3 * b + 2 * c, "Une puissance n'est pas un produit par l'exposant."), TRAP(a * a - b ** 3 - 2 ** c, "Attention au signe devant \\(2^{" + c + "}\\).")] }); },
] },
{ id: "tradexpr", theme: "no", label: "Traduire un énoncé en calcul", ex: "\\text{le double de la somme de 3 et 4} = 2 \\cdot (3 + 4)", CH: [9],  codes: "9NO3\\.03",
hint: "Somme : +, différence : −, produit : ×, quotient : ÷. Le premier mot de la phrase dit quelle opération on fait en dernier : « le double de la somme de 3 et 5 » = 2 · (3 + 5).",
lesson: ["Du français au calcul", "Une phrase décrit un calcul, avec son ordre.", "Somme (+), différence (−), produit (·), quotient (:). « Le double de la somme » : on calcule d'abord la somme, donc on met des parenthèses.", ["Le double de la somme de 3 et 4 : \\(2 \\cdot (3 + 4) = 14\\)", "La somme de 3 et du double de 4 : \\(3 + 2 \\cdot 4 = 11\\)"], "« Le produit de 2 par la somme de 3 et 4 » n'est pas \\(2 \\cdot 3 + 4\\)."],
g: [
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9); if (R.rand() < 0.5) return QV("Calcule le double de la somme de " + M(a) + " et " + M(b) + ".", 2 * (a + b), M("2 \\cdot (" + a + " + " + b + ") = " + 2 * (a + b))); return QV("Calcule la somme de " + M(a) + " et du produit de " + M(b) + " par " + M(c) + ".", a + b * c, M(a + " + " + b + " \\cdot " + c + " = " + (a + b * c))); },
() => { const a = R.int(3, 9), b = R.int(3, 9), e = R.int(2, 6), c = e * R.int(2, 5); return QV("Calcule la différence entre le produit de " + M(a) + " par " + M(b) + " et le quotient de " + M(c) + " par " + M(e) + ".", a * b - c / e, M(a + " \\cdot " + b + " - " + c + " : " + e + " = " + a * b + " - " + c / e + " = " + (a * b - c / e))); },
() => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 7); return QV("Calcule le carré de la somme de " + M(a) + " et " + M(b) + ", diminué du triple de " + M(c) + ".", (a + b) ** 2 - 3 * c, M("(" + a + " + " + b + ")^2 - 3 \\cdot " + c + " = " + (a + b) ** 2 + " - " + 3 * c + " = " + ((a + b) ** 2 - 3 * c))); },
] },
{ id: "multdiv", theme: "no", label: "Multiples et diviseurs", ex: "\\text{diviseurs de } 12 : \\; 1, 2, 3, 4, 6, 12", CH: [9], codes: "9NO4\\.01",
hint: "Les diviseurs vont par paires : 1 et n, 2 et n/2… Les multiples de a sont a, 2a, 3a…",
lesson: ["Multiples et diviseurs", "\\(12 = 3 \\cdot 4\\) : 12 est un multiple de 3 ; 3 est un diviseur de 12.", "Pour lister les diviseurs, on cherche les paires de facteurs : \\(1 \\cdot 12\\), \\(2 \\cdot 6\\), \\(3 \\cdot 4\\).", ["Diviseurs de 12 : 1, 2, 3, 4, 6, 12", "Multiples de 7 : 7, 14, 21, 28…"], "1 et le nombre lui-même sont toujours des diviseurs : ne les oublie pas."],
g: [
() => { const a = R.int(3, 9), N = R.int(30, 90), m = (Math.floor(N / a) + 1) * a; return QV("Quel est le plus petit multiple de " + M(a) + " strictement supérieur à " + M(N) + " ?", m, M(a + " \\cdot " + (m / a - 1) + " = " + (m - a)) + " ne dépasse pas " + M(N) + " ; le suivant est " + M(a + " \\cdot " + m / a + " = " + m) + ".", { guide: [GS("Combien de fois " + a + " entre-t-il dans " + N + " ? (quotient entier)", Math.floor(N / a), M(a + " \\cdot " + Math.floor(N / a) + " = " + Math.floor(N / a) * a) + " ≤ " + N + "."), GS("Le multiple suivant ?", m, M(a + " \\cdot " + m / a + " = " + m) + ".")], traps: [TRAP(m - a, m - a === N ? "Strictement supérieur : " + N + " lui-même ne compte pas." : "Ce multiple ne dépasse pas " + N + "."), TRAP(m + a, "Il y a un multiple plus petit au-dessus de " + N + ".")] }); },
() => { const n = R.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 60, 64, 72]), ds = divisors(n); return QV("Combien de diviseurs le nombre " + M(n) + " possède-t-il ?", ds.length, "Diviseurs : " + ds.join(", ") + ". Il y en a " + M(ds.length) + ".", { guide: [GS("Liste les diviseurs par paires (1 et " + n + ", " + ds[1] + " et " + n / ds[1] + "…). Dernier diviseur de la liste avant que les paires se répètent (il ne dépasse pas son partenaire) ?" , ds.filter((x) => x * x <= n).pop(), "Paires : " + ds.filter((x) => x * x <= n).map((x) => x + " · " + n / x).join(", ") + "."), GS("Nombre total de diviseurs ?", ds.length, ds.join(", ") + ".")], traps: [TRAP(ds.length - 2, "N'oublie pas 1 et le nombre lui-même."), TRAP(ds.length - 1, "Fais la liste par paires : 1 et " + n + ", " + ds[1] + " et " + n / ds[1] + "… sans en oublier.")] }); },
() => { const a = R.int(3, 9), L = R.int(10, 40), H = L + R.int(30, 60), c = Math.floor(H / a) - Math.ceil(L / a) + 1; return QV("Combien y a-t-il de multiples de " + M(a) + " entre " + M(L) + " et " + M(H) + " (bornes comprises) ?", c, "Du premier, " + M(Math.ceil(L / a) * a + " = " + a + " \\cdot " + Math.ceil(L / a)) + ", au dernier, " + M(Math.floor(H / a) * a + " = " + a + " \\cdot " + Math.floor(H / a)) + " : " + M(Math.floor(H / a) + " - " + Math.ceil(L / a) + " + 1 = " + c) + ".", { guide: [GS("Premier multiple de " + a + " à partir de " + L + " : " + M(a + " \\cdot ?") + " (rang)", Math.ceil(L / a), M(a + " \\cdot " + Math.ceil(L / a) + " = " + Math.ceil(L / a) * a) + "."), GS("Dernier multiple jusqu'à " + H + " : rang ?", Math.floor(H / a), M(a + " \\cdot " + Math.floor(H / a) + " = " + Math.floor(H / a) * a) + "."), GS("Nombre de multiples : dernier rang − premier rang + 1 ?", c, M(Math.floor(H / a) + " - " + Math.ceil(L / a) + " + 1 = " + c) + ".")], traps: [TRAP(c - 1, "Compte le premier et le dernier multiple : dernier rang − premier rang + 1."), TRAP(c + 1, "Vérifie le premier et le dernier multiple de l'intervalle.")] }); },
] },
{ id: "divcrit", theme: "no", label: "Critères de divisibilité", ex: "471 : \\; 4 + 7 + 1 = 12 \\Rightarrow \\text{divisible par } 3", CH: [9],  MP: [12, "S1"], codes: "9NO4\\.02",
hint: "Par 2 : dernier chiffre pair. Par 5 : finit par 0 ou 5. Par 3 (ou 9) : la somme des chiffres est divisible par 3 (ou 9).",
lesson: ["Critères de divisibilité", "On peut savoir si une division tombe juste sans la faire.", "Par 2 : chiffre des unités pair. Par 5 : 0 ou 5. Par 10 : 0. Par 3 : somme des chiffres divisible par 3. Par 9 : somme divisible par 9. Par 25 : finit par 00, 25, 50, 75.", ["\\(471\\) : \\(4 + 7 + 1 = 12\\), divisible par 3, pas par 9", "\\(1350\\) : divisible par 2, 3, 5, 9, 10, 25"], "Pour 3 et 9, c'est la somme des chiffres qui compte, pas le dernier chiffre : 13 n'est pas divisible par 3."],
g: [
() => { const k = R.pick([3, 9]); let ns; do ns = [0, 0, 0, 0].map(() => R.int(101, 998)); while (ns.filter((n) => n % k === 0).length !== 1 || new Set(ns).size < 4); const ok = ns.find((n) => n % k === 0); return QV("Lequel de ces nombres est divisible par " + M(k) + " ? " + lst(ns), ok, "Somme des chiffres de " + M(ok) + " : " + M(String(ok).split("").join(" + ") + " = " + String(ok).split("").reduce((s, c) => s + +c, 0)) + ", divisible par " + M(k) + "."); },
() => { let a, c; do { a = R.int(1, 9); c = R.int(0, 9); } while ((a + c) % 9 === 0); const x = 9 - ((a + c) % 9); return QV("Quel chiffre faut-il écrire à la place de ■ pour que le nombre " + M(a + "\\,■\\," + c) + " soit divisible par " + M(9) + " ?", x, "La somme des chiffres doit être un multiple de 9 : " + M(a + " + " + c + " + " + x + " = " + (a + c + x)) + "."); },
() => { const [k, txt] = R.pick([[6, "à la fois par 2 et par 3"], [15, "à la fois par 3 et par 5"], [9, "par 9"], [25, "par 25"]]); let ns; do ns = [0, 0, 0, 0, 0].map(() => (R.rand() < 0.5 ? k * R.int(4, 39) : R.int(101, 998))); while (new Set(ns).size < 5 || ns.every((n) => n % k === 0) || ns.every((n) => n % k !== 0)); const ok = ns.filter((n) => n % k === 0); return QV("Combien de ces nombres sont divisibles " + txt + " ? " + lst(ns), ok.length, "Divisibles " + txt + " : " + ok.join(", ") + ". Il y en a " + M(ok.length) + "."); },
] },
{ id: "premiers", theme: "no", label: "Nombres premiers, décomposition", ex: "84 = 2^2 \\cdot 3 \\cdot 7", CH: [9], again: [10], MP: [12, "S1"], codes: "9NO4\\.03|10NO2\\.01",
hint: "Un nombre premier n'a que deux diviseurs : 1 et lui-même. Pour décomposer, divise par 2, 3, 5, 7… tant que c'est possible.",
lesson: ["Nombres premiers", "Les nombres premiers sont les « briques » des entiers.", "Un nombre premier a exactement deux diviseurs. Tout entier s'écrit de façon unique comme produit de nombres premiers : on divise par 2, puis 3, 5, 7…", ["Premiers : 2, 3, 5, 7, 11, 13, 17, 19, 23…", "\\(84 = 2 \\cdot 2 \\cdot 3 \\cdot 7 = 2^2 \\cdot 3 \\cdot 7\\)"], "1 n'est pas premier (un seul diviseur) ; 2 est le seul nombre premier pair."],
g: [
() => { const n = R.int(10, 90); let p = n + 1; while (!isPrime(p)) p++; return QV("Quel est le plus petit nombre premier strictement supérieur à " + M(n) + " ?", p, M(p) + " n'est divisible ni par 2, ni par 3, ni par 5, ni par 7" + (p > 121 ? ", ni par 11" : "") + ".", { guide: [GS("Un premier plus grand que 2 est impair. Premier nombre impair supérieur à " + M(n) + " ?", n % 2 ? n + 2 : n + 1, M(n % 2 ? n + 2 : n + 1) + "."), GS("Teste les impairs à partir de là : divisible par 3, 5 ou 7 ? Le premier qui ne l'est pas ?", p, M(p) + " n'est divisible ni par 2, ni par 3, ni par 5, ni par 7.")], traps: [(() => { let q = n + 1; while (isPrime(q) || q % 2 === 0) q++; let d = 3; while (q % d) d += 2; return TRAP(q, q + " n'est pas premier : " + q + " = " + d + " · " + q / d + "."); })()] }); },
() => { let fs, n; do { fs = pickN([2, 2, 2, 3, 3, 5, 5, 7, 11, 13], R.int(3, 4)).sort((x, y) => x - y); n = fs.reduce((s, f) => s * f, 1); } while (n > 600 || new Set(fs).size < 2); return QV("Décompose " + M(n) + " en produit de facteurs premiers. Quel est son plus grand facteur premier ?", fs[fs.length - 1], M(n + " = " + fs.join(" \\cdot ")) + ".", { guide: [GS("Plus petit facteur premier de " + M(n) + " (essaie 2, puis 3, 5…) ?", fs[0], M(n + " = " + fs[0] + " \\cdot " + n / fs[0]) + "."), GS(M(n + " : " + fs[0]) + " = ?", n / fs[0], M(n / fs[0]) + " : on continue à le décomposer."), GS("Décomposition complète " + M(n + " = " + fs.join(" \\cdot ")) + ". Plus grand facteur premier ?", fs[fs.length - 1], M(fs[fs.length - 1]) + ".")], traps: [TRAP(isPrime(n / fs[0]) ? NaN : n / fs[0], "Ce facteur n'est pas premier : continue la décomposition."), TRAP(fs[0], "C'est le plus petit facteur premier.")] }); },
() => { let fs, n; do { fs = pickN([2, 2, 2, 2, 3, 3, 3, 5, 5, 7], R.int(4, 5)).sort((x, y) => x - y); n = fs.reduce((s, f) => s * f, 1); } while (n > 900); return QV("On décompose " + M(n) + " en produit de facteurs premiers. Combien de facteurs le produit contient-il (un facteur répété compte chaque fois) ?", fs.length, M(n + " = " + fs.join(" \\cdot ")) + " : " + M(fs.length) + " facteurs.", { guide: [GS("Combien de fois peut-on diviser " + M(n) + " par 2 ?", fs.filter((f) => f === 2).length, fs.filter((f) => f === 2).length + " fois."), GS("Puis par 3, 5, 7… Décomposition : " + M(n + " = " + fs.join(" \\cdot ")) + ". Combien de facteurs en tout ?", fs.length, M(fs.length) + " facteurs.")], traps: [TRAP(new Set(fs).size, "Un facteur répété compte chaque fois : " + fs.join(" · ") + "."), TRAP(fs.length - 1, "Compte tous les facteurs : " + fs.join(" · ") + ".")] }); },
] },
{ id: "relrep", theme: "no", label: "Nombres relatifs : repérer et comparer", ex: "-7 < -3 < 0 < 2", CH: [9], codes: "9NO5\\.0[12]",
hint: "Sur la droite graduée, plus un nombre est à gauche, plus il est petit : −7 est plus petit que −3.",
lesson: ["Repérer et comparer des relatifs", "Les nombres négatifs sont à gauche de zéro.", "De deux nombres, le plus petit est le plus à gauche sur la droite graduée. La distance entre deux nombres est toujours positive.", ["\\(-7 < -3 < 0 < 2\\)", "Distance entre \\(-4\\) et \\(3\\) : \\(4 + 3 = 7\\)"], "\\(-7 < -3\\), bien que \\(7 > 3\\)."],
g: [
() => { let ns; do ns = pickN([-15, -12, -9, -8, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 5, 7, 9, 11], 4); while (ns.filter((n) => n < 0).length < 2); const big = R.rand() < 0.4, s = ns.slice().sort((x, y) => x - y); return QV("Quel est le plus " + (big ? "grand" : "petit") + " de ces nombres ? " + lst(ns.map(String)), big ? s[3] : s[0], "Dans l'ordre croissant : " + M(s.join(" < ")) + ".", { guide: [GS("Le plus petit est le négatif le plus loin de zéro. Le plus petit ?", s[0], M(s[0]) + "."), ...(big ? [GS("Le plus grand ?", s[3], M(s.join(" < ")) + ".")] : [])], traps: [TRAP(big ? s[0] : s[3], "C'est le plus " + (big ? "petit" : "grand") + "."), TRAP(big ? NaN : ns.filter((n) => n < 0).sort((x, y) => y - x)[0], "Parmi les négatifs, le plus petit est le plus loin de zéro : −15 < −2.")] }); },
() => { const a = R.int(2, 12), b = R.int(1, 12); return QV("Sur une droite graduée, quelle est la distance entre les points d'abscisses " + M(-a) + " et " + M(b) + " ?", a + b, "De " + M(-a) + " à " + M(0) + " : " + M(a) + " ; de " + M(0) + " à " + M(b) + " : " + M(b) + ". Distance : " + M(a + " + " + b + " = " + (a + b)) + ".", { guide: [GS("Distance de " + M(-a) + " à 0 ?", a, M(a) + "."), GS("Plus la distance de 0 à " + M(b) + " : distance totale ?", a + b, M(a + " + " + b + " = " + (a + b)) + ".")], traps: [TRAP(Math.abs(b - a), "De " + (-a) + " à 0, puis de 0 à " + b + " : on additionne les deux distances."), TRAP(-(a + b), "Une distance est toujours positive.")], fig: FIG.numberLine(-a, [], { pts: [b] }) }); },
() => { const a = R.int(3, 13), b = a % 2 ? R.pick([1, 3, 5, 7, 9]) : R.pick([2, 4, 6, 8]); if (a === b) return GEN.relrep(3); return QV("Quel nombre est à égale distance de " + M(-a) + " et de " + M(b) + " sur la droite graduée ?", (b - a) / 2, "La distance entre les deux nombres est " + M(a + b) + " ; la moitié est " + M((a + b) / 2) + " : " + M(-a + " + " + (a + b) / 2 + " = " + (b - a) / 2) + ".", { guide: [GS("Distance entre " + M(-a) + " et " + M(b) + " ?", a + b, M(a + b) + "."), GS("La moitié ?", (a + b) / 2, M((a + b) / 2) + "."), GS("Pars de " + M(-a) + " et avance de " + (a + b) / 2 + " : ?", (b - a) / 2, M(-a + " + " + (a + b) / 2 + " = " + (b - a) / 2) + ".")], traps: [TRAP((a + b) / 2, "C'est la moitié de la distance ; il faut partir de " + (-a) + " et avancer de " + (a + b) / 2 + "."), TRAP((a - b) / 2, "Attention aux signes : partir de " + (-a) + " et avancer de la moitié de la distance.")] }); },
] },
{ id: "reladd", theme: "no", label: "Additionner et soustraire des relatifs", ex: "(-3) - (-5) = (-3) + 5 = 2", CH: [9], again: [10], codes: "9NO5\\.0[34]|10NO1\\.0[34]",
hint: "Soustraire un nombre, c'est ajouter son opposé : a − (−b) = a + b.",
lesson: ["Additionner, soustraire des relatifs", "On avance ou on recule sur la droite graduée.", "Même signe : on additionne les distances à zéro et on garde le signe. Signes contraires : on soustrait, et on garde le signe du plus éloigné de zéro. Soustraire, c'est ajouter l'opposé.", ["\\((-3) + (-5) = -8\\)", "\\((-3) + 5 = 2\\)", "\\(4 - (-6) = 4 + 6 = 10\\)"], "\\(-3 - 5 = -8\\) et non \\(-2\\) : on recule encore de 5."],
g: [
() => { const a = R.nz(-12, 12), b = R.nz(-12, 12); return QV("Calcule : " + M(par(a) + " + " + par(b)), a + b, M(par(a) + " + " + par(b) + " = " + (a + b)), { }); },
() => { const a = R.nz(-12, 12), b = R.int(-12, -1); return QV("Calcule : " + M(par(a) + " - " + par(b)), a - b, "Soustraire " + M(b) + ", c'est ajouter " + M(-b) + " : " + M(par(a) + " + " + -b + " = " + (a - b)) + "."); },
() => { const ts = [R.nz(-15, 15), R.nz(-15, 15), R.nz(-15, 15), R.nz(-15, 15), R.nz(-15, 15)], s = ts.reduce((x, y) => x + y, 0), pos = ts.filter((t) => t > 0).reduce((x, y) => x + y, 0); return QV("Calcule : " + M(ts.map((t, i) => (i === 0 ? String(t) : (t < 0 ? "- " + -t : "+ " + t))).join(" ")), s, "On regroupe : les positifs font " + M(pos) + ", les négatifs " + M(s - pos) + ". Somme : " + M(s) + "."); },
] },
{ id: "fracrep", theme: "no", label: "Fractions : comparer et encadrer", ex: "\\frac{2}{3} < \\frac{5}{6}", CH: [9], again: [10], codes: "9NO6\\.0[12]|10NO2\\.03",
hint: "Même dénominateur : compare les numérateurs. Sinon, mets d'abord au même dénominateur. Deux fractions négatives : la plus grande est la plus proche de 0.",
lesson: ["Comparer des fractions", "Une fraction est un nombre : on peut la placer sur la droite graduée.", "Même dénominateur : la plus grande a le plus grand numérateur. Dénominateurs différents : on amplifie pour avoir le même dénominateur. \\(\\frac{17}{5} = 3 + \\frac{2}{5}\\) est entre 3 et 4.", ["\\(\\frac{2}{3} = \\frac{4}{6} < \\frac{5}{6}\\)", "\\(3 < \\frac{17}{5} < 4\\)"], "\\(\\frac{1}{3} > \\frac{1}{4}\\) : plus on partage en parts nombreuses, plus chaque part est petite."],
g: [
() => { const b = R.int(5, 12); let a, c; do { a = R.int(1, b - 1); c = R.int(1, b - 1); } while (c === a); const big = R.rand() < 0.5, [lo, hi] = a < c ? [a, c] : [c, a]; return QV("Quelle est la plus " + (big ? "grande" : "petite") + " de ces deux fractions : " + M("\\frac{" + a + "}{" + b + "}") + " ou " + M("\\frac{" + c + "}{" + b + "}") + " ?", (big ? hi : lo) / b, "Même dénominateur : on compare les numérateurs. " + M("\\frac{" + lo + "}{" + b + "} < \\frac{" + hi + "}{" + b + "}") + ".", { guide: [GS("Même dénominateur : on compare les numérateurs. Numérateur le plus " + (big ? "grand" : "petit") + " ?", big ? hi : lo, M(big ? hi : lo) + "."), GS("La fraction la plus " + (big ? "grande" : "petite") + " ?", (big ? hi : lo) / b, M("\\frac{" + (big ? hi : lo) + "}{" + b + "}") + ".")], traps: [TRAP((big ? lo : hi) / b, "Même dénominateur : la plus grande a le plus grand numérateur.")] }); },
() => { const b = R.int(2, 5), k = R.int(2, 3), e = b * k, a = R.int(1, b - 1), c = a * k + R.pick([-1, 1]); if (c < 1 || c >= e || gcd(a, b) !== 1) return GEN.fracrep(2); const big = R.rand() < 0.5, first = (a * k > c) === big; return QV("Quelle est la plus " + (big ? "grande" : "petite") + " de ces deux fractions : " + M("\\frac{" + a + "}{" + b + "}") + " ou " + M("\\frac{" + c + "}{" + e + "}") + " ?", first ? a / b : c / e, "On amplifie : " + M("\\frac{" + a + "}{" + b + "} = \\frac{" + a * k + "}{" + e + "}") + ", à comparer avec " + M("\\frac{" + c + "}{" + e + "}") + ".", { guide: [GS("Amplifie " + M("\\frac{" + a + "}{" + b + "}") + " par " + k + " pour avoir le dénominateur " + e + " : quel numérateur ?", a * k, M("\\frac{" + a + "}{" + b + "} = \\frac{" + a * k + "}{" + e + "}") + "."), GS("On compare " + M("\\frac{" + a * k + "}{" + e + "}") + " et " + M("\\frac{" + c + "}{" + e + "}") + ". La fraction la plus " + (big ? "grande" : "petite") + " (écrite comme dans l'énoncé) ?", first ? a / b : c / e, M(first ? "\\frac{" + a + "}{" + b + "}" : "\\frac{" + c + "}{" + e + "}") + ".")], traps: [TRAP(first ? c / e : a / b, "Mets les fractions au même dénominateur (" + e + ") avant de comparer.")] }); },
() => { const d = R.int(3, 9), n = R.int(d + 1, 6 * d); if (n % d === 0) return GEN.fracrep(3); const f = Math.floor(n / d); return QV("La fraction " + M("\\frac{" + n + "}{" + d + "}") + " est comprise entre deux entiers consécutifs. Quel est le plus petit des deux ?", f, M(n + " = " + f + " \\cdot " + d + " + " + (n - f * d)) + ", donc " + M(f + " < \\frac{" + n + "}{" + d + "} < " + (f + 1)) + ".", { guide: [GS("Combien de fois " + d + " entre-t-il dans " + n + " ? (quotient de la division entière)", f, M(n + " = " + f + " \\cdot " + d + " + " + (n - f * d)) + "."), GS("Donc " + M(f + " < \\frac{" + n + "}{" + d + "} < " + (f + 1)) + ". Le plus petit des deux entiers ?", f, M(f) + ".")], traps: [TRAP(f + 1, "C'est le plus grand des deux."), TRAP(n % d, "C'est le reste de la division ; le plus petit entier est le quotient.")] }); },
] },
{ id: "fracsimp", theme: "no", label: "Amplifier et simplifier une fraction", ex: "\\frac{36}{48} = \\frac{3}{4}", CH: [9], again: [10], MP: [12, "S1"], codes: "9NO6\\.03|10NO2\\.04",
hint: "On multiplie (ou on divise) le numérateur et le dénominateur par le même nombre. Irréductible : on divise par le PGDC.",
lesson: ["Amplifier, simplifier", "Une même quantité s'écrit avec plusieurs fractions.", "On ne change pas une fraction en multipliant ou en divisant ses deux termes par le même nombre. Une fraction est irréductible quand on ne peut plus simplifier.", ["\\(\\frac{3}{4} = \\frac{15}{20}\\) (amplifiée par 5)", "\\(\\frac{36}{48} = \\frac{3}{4}\\) (simplifiée par 12)"], "\\(\\frac{36}{48} = \\frac{18}{24}\\) est simplifiée, mais pas encore irréductible."],
g: [
() => { const b = R.int(3, 9), a = R.int(1, b - 1), k = R.int(2, 6); if (gcd(a, b) !== 1) return GEN.fracsimp(1); return QV("Complète : " + M("\\frac{" + a + "}{" + b + "} = \\frac{?}{" + b * k + "}"), a * k, "On amplifie par " + M(k) + " : " + M("\\frac{" + a + " \\cdot " + k + "}{" + b + " \\cdot " + k + "} = \\frac{" + a * k + "}{" + b * k + "}") + ".", { guide: [GS("Par combien a-t-on multiplié le dénominateur ? " + M(b * k + " : " + b), k, M(b * k + " : " + b + " = " + k) + "."), GS("On multiplie aussi le numérateur : " + M(a + " \\cdot " + k) + " = ?", a * k, M("\\frac{" + a * k + "}{" + b * k + "}") + ".")], traps: [TRAP(a + (b * k - b), "Amplifier, c'est multiplier le numérateur et le dénominateur par le même nombre (pas ajouter)."), TRAP(a * k + 1 === a * k ? NaN : b * k / a, "On multiplie le numérateur par " + k + ", comme le dénominateur.")] }); },
() => { const q = R.int(3, 9), p = R.int(1, q - 1), g = R.pick([2, 3, 4, 5, 6]); if (gcd(p, q) !== 1) return GEN.fracsimp(2); return QV("Rends la fraction " + M("\\frac{" + p * g + "}{" + q * g + "}") + " irréductible. Quel est le dénominateur de la fraction obtenue ?", q, "On simplifie par " + M(g) + " : " + M("\\frac{" + p * g + "}{" + q * g + "} = \\frac{" + p + "}{" + q + "}") + ".", { guide: [...pgdcGuide(p * g, q * g, g), GS("Divise le dénominateur par " + g + " : " + M(q * g + " : " + g) + " = ?", q, M("\\frac{" + p * g + "}{" + q * g + "} = \\frac{" + p + "}{" + q + "}") + ".")], traps: [TRAP(q * g / 2 !== q ? q * g / 2 : NaN, "On simplifie par le plus grand diviseur commun, pas seulement par 2."), TRAP(p, "On demande le dénominateur.")] }); },
() => { const q = R.int(5, 11), p = R.int(2, q - 1), g = R.pick([12, 14, 15, 18, 21]); if (gcd(p, q) !== 1) return GEN.fracsimp(3); return QV("Rends la fraction " + M("\\frac{" + p * g + "}{" + q * g + "}") + " irréductible. Quel est le numérateur de la fraction obtenue ?", p, "Le PGDC de " + M(p * g) + " et " + M(q * g) + " est " + M(g) + " : " + M("\\frac{" + p * g + "}{" + q * g + "} = \\frac{" + p + "}{" + q + "}") + ".", { guide: [...pgdcGuide(p * g, q * g, g), GS("Divise le numérateur par " + g + " : " + M(p * g + " : " + g) + " = ?", p, M("\\frac{" + p * g + "}{" + q * g + "} = \\frac{" + p + "}{" + q + "}") + ".")], traps: [TRAP(p * g / 3 % 1 === 0 && p * g / 3 !== p ? p * g / 3 : p * g / 2, "On simplifie par le PGDC (" + g + "), pas par un petit diviseur commun."), TRAP(q, "On demande le numérateur.")] }); },
] },
{ id: "fracconv", theme: "no", label: "Fraction, nombre décimal, pourcentage", ex: "\\frac{3}{4} = 0{,}75 = 75\\,\\%", CH: [9], again: [10, 11], codes: "9NO6\\.04|10NO2\\.05|11NO1\\.06",
hint: "Fraction → décimal : divise le numérateur par le dénominateur. Décimal → pourcentage : multiplie par 100.",
lesson: ["Trois écritures d'un même nombre", "\\(\\frac{3}{4}\\), \\(0{,}75\\) et \\(75\\,\\%\\) désignent le même nombre.", "Fraction → décimal : on divise. Décimal → pourcentage : on multiplie par 100. Pourcentage → fraction : sur 100, puis on simplifie.", ["\\(\\frac{3}{4} = 0{,}75 = 75\\,\\%\\)", "\\(35\\,\\% = \\frac{35}{100} = \\frac{7}{20}\\)"], "\\(\\frac{1}{5} = 0{,}2\\) et non \\(0{,}5\\) ; \\(0{,}5 = \\frac{1}{2}\\)."],
g: [
() => { const [a, b] = R.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [9, 10]]); return QV("Écris " + M("\\frac{" + a + "}{" + b + "}") + " en nombre décimal.", a / b, M(a + " : " + b + " = " + dec(a / b)), { plain: true }); },
() => { const [a, b] = R.pick([[1, 8], [3, 8], [5, 8], [7, 8], [3, 20], [7, 20], [9, 25], [11, 50], [13, 20], [6, 25]]); return QV("Écris " + M("\\frac{" + a + "}{" + b + "}") + " en pourcentage (donne seulement le nombre).", fx(a / b * 100), M("\\frac{" + a + "}{" + b + "} = " + dec(a / b) + " = " + dec(fx(a / b * 100)) + "\\,\\%"), { plain: true }); },
() => { const p = R.pick([15, 35, 45, 12, 24, 36, 48, 65, 85, 4, 8, 16, 32, 28, 44]), g = gcd(p, 100); return QV("Écris " + M(p + "\\,\\%") + " sous forme de fraction irréductible. Quel est son dénominateur ?", 100 / g, M(p + "\\,\\% = \\frac{" + p + "}{100} = \\frac{" + p / g + "}{" + 100 / g + "}") + " (simplifiée par " + M(g) + ")."); },
] },
{ id: "fracper", theme: "no", label: "Fractions et nombres périodiques", ex: "\\frac{2}{3} = 0{,}666\\ldots", CH: [9], again: [10], codes: "9NO6\\.0[56]|10NO2\\.10",
hint: "Pose la division : quand un reste revient, les chiffres se répètent. 0,333… = 1/3 et 0,111… = 1/9.",
lesson: ["Nombres périodiques", "Certaines divisions ne s'arrêtent jamais.", "Quand un reste se répète, les décimales se répètent : c'est la période. \\(\\frac{1}{3} = 0{,}333\\ldots\\), \\(\\frac{1}{9} = 0{,}111\\ldots\\), donc \\(0{,}777\\ldots = \\frac{7}{9}\\).", ["\\(\\frac{2}{3} = 0{,}666\\ldots\\)", "\\(\\frac{3}{11} = 0{,}2727\\ldots\\) (période 27)", "\\(0{,}444\\ldots = \\frac{4}{9}\\)"], "\\(0{,}333\\ldots\\) n'est pas \\(0{,}33\\) : \\(0{,}33 = \\frac{33}{100}\\), alors que \\(0{,}333\\ldots = \\frac{1}{3}\\)."],
g: [
() => { const b = R.pick([3, 9, 9]), a = R.int(10, 70); if (a % b === 0) return GEN.fracper(1); const r = b === 9 ? a % 9 : 3 * (a % 3); if (r === b || String(a).includes(String(r))) return GEN.fracper(1); return QV("Dans l'écriture décimale de " + M("\\frac{" + a + "}{" + b + "}") + ", quel chiffre se répète indéfiniment ?", r, M("\\frac{" + a + "}{" + b + "} = " + (Math.floor(a / b * 10000 + 1e-9) / 10000).toFixed(4).replace(".", "{,}") + "\\ldots") + " : le chiffre " + M(r) + " se répète.", { traps: Math.floor(a / b) > 1 ? [TRAP(Math.floor(a / b), "C'est la partie entière (avant la virgule). Le chiffre qui se répète est après la virgule.")] : [], guide: [GS("Division entière " + a + " : " + b + " : quotient ?", Math.floor(a / b), M(a + " = " + Math.floor(a / b) + " \\cdot " + b + " + " + (a % b)) + "."), GS("Reste ?", a % b, "Le reste " + (a % b) + " revient à chaque étape de la division."), GS("Chiffre qui se répète après la virgule (" + (b === 9 ? "le reste" : "reste · 3") + ") ?", r, M(r) + ".")] }); },
() => { const a = R.int(2, 10); return QV("L'écriture décimale de " + M("\\frac{" + a + "}{11}") + " répète indéfiniment un groupe de deux chiffres. Lequel (écris-le comme un nombre) ?", 9 * a, M("\\frac{" + a + "}{11} = 0{,}" + 9 * a + "" + 9 * a + "\\ldots") + " : la période est " + M(9 * a) + ".", { traps: a > 1 ? [TRAP(a, "La période n'est pas le numérateur : effectue la division " + M(a + " : 11") + " pour voir le groupe qui se répète.")] : [], guide: [GS(M("\\frac{1}{11} = 0{,}090909\\ldots") + " : chaque « 09 » est multiplié par " + a + ". Calcule " + M("9 \\cdot " + a) + ".", 9 * a, M("\\frac{" + a + "}{11} = 0{,}" + 9 * a + 9 * a + "\\ldots") + ".")] }); },
() => { const a = R.pick([1, 2, 4, 5, 7, 8]), u = R.pick([0, 0, 1, 2]); return QV("Écris le nombre " + M(u + "{,}" + a + a + a + "\\ldots") + " sous forme de fraction.", u + a / 9, M("0{,}111\\ldots = \\frac{1}{9}") + ", donc " + M("0{,}" + a + a + a + "\\ldots = \\frac{" + a + "}{9}") + (u ? " et " + M(u + " + \\frac{" + a + "}{9} = \\frac{" + (9 * u + a) + "}{9}") : "") + ".", { traps: [TRAP(u + a / 10, "Un chiffre qui se répète sans fin donne des neuvièmes, pas des dixièmes : " + M("0{,}" + a + a + a + "\\ldots = \\frac{" + a + "}{9}") + "."), ...(u ? [TRAP(a / 9, "N'oublie pas la partie entière " + M(u) + ".")] : [])], guide: [GS(M("0{,}111\\ldots = \\frac{1}{9}") + ", donc " + M("0{,}" + a + a + a + "\\ldots = \\frac{?}{9}") + " : numérateur ?", a, M("\\frac{" + a + "}{9}") + "."), GS("Le nombre sous forme de fraction" + (u ? " (ajoute " + u + ")" : "") + " ?", u + a / 9, M(u ? u + " + \\frac{" + a + "}{9} = \\frac{" + (9 * u + a) + "}{9}" : "\\frac{" + a + "}{9}") + ".")] }); },
] },
{ id: "fractout", theme: "no", label: "Fraction d'une quantité", ex: "\\frac{3}{4} \\text{ de } 20 = 15", CH: [9], again: [10], codes: "9NO6\\.0[79]|10NO2\\.12",
hint: "Prendre les a/b d'une quantité : divise par b, puis multiplie par a.",
lesson: ["Fraction d'une quantité", "Prendre les trois quarts de 20, c'est partager 20 en 4 parts égales et en prendre 3.", "Pour calculer les \\(\\frac{a}{b}\\) de \\(n\\), on divise \\(n\\) par \\(b\\) (une part), puis on multiplie par \\(a\\). En une ligne, cela donne \\(n \\div b \\cdot a\\). À l'envers, si les \\(\\frac{3}{5}\\) d'un nombre valent 18, alors un cinquième vaut \\(18 \\div 3 = 6\\) et le nombre vaut \\(6 \\cdot 5 = 30\\).", ["Les \\(\\frac{3}{4}\\) de \\(20\\) valent \\(20 \\div 4 \\cdot 3 = 15\\).", "\\(\\frac{2}{3}\\) de 24 élèves sont des filles : 16 filles, 8 garçons"], "Lis bien la question : on demande parfois ce qui reste, pas la part prise."],
g: [
() => { const b = R.int(3, 9), a = R.int(2, b - 1), k = R.int(2, 9); if (gcd(a, b) !== 1) return GEN.fractout(1); return QV("Calcule les " + M("\\frac{" + a + "}{" + b + "}") + " de " + M(b * k) + ".", a * k, M(b * k + " \\div " + b + " = " + k) + ", puis " + M(k + " \\cdot " + a + " = " + a * k) + ".", { guide: [GS(M("\\frac{1}{" + b + "}") + " de " + b * k + " : " + M(b * k + " \\div " + b) + " = ?", k, M(k) + "."), GS("Les " + M("\\frac{" + a + "}{" + b + "}") + " : " + M(k + " \\cdot " + a) + " = ?", a * k, M(a * k) + ".")], traps: [TRAP(k, "C'est " + "1/" + b + " ; il faut encore multiplier par " + a + "."), TRAP(b * k * a, "On divise d'abord par " + b + ", puis on multiplie par " + a + ".")] }); },
() => { const b = R.int(3, 6), a = R.int(1, b - 1), k = R.int(3, 6); if (gcd(a, b) !== 1) return GEN.fractout(2); return QV("Dans une classe de " + M(b * k) + " élèves, les " + M("\\frac{" + a + "}{" + b + "}") + " sont des filles. Combien y a-t-il de garçons ?", b * k - a * k, "Filles : " + M(b * k + " \\div " + b + " \\cdot " + a + " = " + a * k) + ". Garçons : " + M(b * k + " - " + a * k + " = " + (b * k - a * k)) + ".", { guide: [GS("Un " + NTH[b] + " de la classe : " + M(b * k + " \\div " + b) + " = ?", k, M(k) + " élèves."), GS("Filles : " + M(k + " \\cdot " + a) + " = ?", a * k, M(a * k) + " filles."), GS("Garçons : " + M(b * k + " - " + a * k) + " = ?", b * k - a * k, M(b * k - a * k) + " garçons.")], traps: [TRAP(a * k, "C'est le nombre de filles ; on demande les garçons."), TRAP(b * k - a, "Calcule d'abord le nombre de filles : " + M(b * k + " : " + b + " \\cdot " + a) + ".")] }); },
() => { const b = R.int(3, 8), a = R.int(2, b - 1), k = R.int(3, 9); if (gcd(a, b) !== 1) return GEN.fractout(3); return QV("Les " + M("\\frac{" + a + "}{" + b + "}") + " d'un nombre valent " + M(a * k) + ". Quel est ce nombre ?", b * k, "Un " + ["", "", "", "tiers", "quart", "cinquième", "sixième", "septième", "huitième"][b] + " vaut " + M(a * k + " \\div " + a + " = " + k) + " ; le nombre vaut " + M(k + " \\cdot " + b + " = " + b * k) + ".", { guide: [GS("Les " + a + " " + NTH[b] + (/s$/.test(NTH[b]) ? "" : "s") + " valent " + a * k + ". Un " + NTH[b] + " : " + M(a * k + " \\div " + a) + " = ?", k, M(k) + "."), GS("Le nombre contient " + b + " " + NTH[b] + (/s$/.test(NTH[b]) ? "" : "s") + " : " + M(k + " \\cdot " + b) + " = ?", b * k, M(b * k) + ".")], traps: [TRAP(a * k * a / b, "On cherche le nombre entier : un " + ["", "", "", "tiers", "quart", "cinquième", "sixième", "septième", "huitième"][b] + " vaut " + a * k + " : " + a + "."), TRAP(k, "C'est un " + ["", "", "", "tiers", "quart", "cinquième", "sixième", "septième", "huitième"][b] + " ; le nombre en contient " + b + ".")] }); },
] },
{ id: "ulong", theme: "gm", label: "Unités de longueur et de masse", ex: "2{,}4\\ \\text{km} = 2400\\ \\text{m}", CH: [9], codes: "9GM1\\.0[126]",
hint: "km, hm, dam, m, dm, cm, mm : ×10 à chaque rang vers la droite. Même chose pour kg … g … mg ; 1 t = 1000 kg.",
lesson: ["Longueurs et masses", "Changer d'unité, c'est multiplier ou diviser par 10, 100, 1000…", "Vers une unité plus petite, on multiplie ; vers une unité plus grande, on divise. \\(1\\ \\text{km} = 1000\\ \\text{m}\\), \\(1\\ \\text{m} = 100\\ \\text{cm}\\), \\(1\\ \\text{kg} = 1000\\ \\text{g}\\), \\(1\\ \\text{t} = 1000\\ \\text{kg}\\).", ["\\(2{,}4\\ \\text{km} = 2400\\ \\text{m}\\)", "\\(350\\ \\text{g} = 0{,}35\\ \\text{kg}\\)"], "Avant d'additionner des mesures, mets-les dans la même unité."],
g: [
() => { const c = R.pick([["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["m", "mm", 1000], ["dm", "cm", 10], ["kg", "g", 1000], ["t", "kg", 1000], ["g", "mg", 1000]]), v = (() => { let x; do x = R.int(12, 950); while (x % 100 === 0); return x / 100; })();  return QV("Convertis " + M(dec(v) + tu(c[0])) + " en " + c[1] + ".", fx(v * c[2]), M("1" + tu(c[0]) + " = " + c[2] + tu(c[1])) + " : " + M(dec(v) + " \\cdot " + c[2] + " = " + nb(fx(v * c[2]))) + " " + c[1] + ".", { guide: [GS("1 " + c[0] + " = combien de " + c[1] + " ?", c[2], M("1" + tu(c[0]) + " = " + c[2] + tu(c[1])) + "."), GS("Unité plus petite : on multiplie. " + M(dec(v) + " \\cdot " + c[2]) + " = ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + " " + c[1] + ".")], traps: [TRAP(fx(v * c[2] / 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : la virgule se déplace d'un rang de trop peu."), TRAP(fx(v * c[2] * 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : la virgule se déplace d'un rang de trop."), TRAP(fx(v / c[2]), "Vers une unité plus petite, on multiplie : le nombre devient plus grand.")], plain: true }); },
() => { const c = R.pick([["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["m", "mm", 1000], ["kg", "g", 1000], ["t", "kg", 1000], ["m", "dm", 10]]), n = R.int(12, 9500); if (n % 10 === 0) return GEN.ulong(2); const v = n / 10; return QV("Convertis " + M(dec(v) + tu(c[1])) + " en " + c[0] + ".", fx(v / c[2]), M(dec(v) + " : " + c[2] + " = " + dec(fx(v / c[2]))) + " " + c[0] + ".", { guide: [GS("1 " + c[0] + " = combien de " + c[1] + " ?", c[2], M("1" + tu(c[0]) + " = " + c[2] + tu(c[1])) + "."), GS("Unité plus grande : on divise. " + M(dec(v) + " : " + c[2]) + " = ?", fx(v / c[2]), M(dec(fx(v / c[2]))) + " " + c[0] + ".")], traps: [TRAP(fx(v / c[2] * 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : on divise par " + c[2] + ", la virgule recule d'un rang de moins que ça."), TRAP(fx(v / c[2] / 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : la virgule recule d'un rang de trop."), TRAP(fx(v * c[2]), "Vers une unité plus grande, on divise : le nombre devient plus petit.")], plain: true }); },
() => { if (R.rand() < 0.5) { const a = R.int(11, 59) / 10, b = R.int(5, 95) * 10; return QV("Calcule en mètres : " + M(dec(a) + tu("km") + " + " + b + tu("m")), fx(a * 1000 + b), M(dec(a) + tu("km") + " = " + nb(fx(a * 1000)) + tu("m")) + " ; total : " + M(nb(fx(a * 1000 + b))) + " m.", { guide: [GS(dec(a) + " km en m ?", fx(a * 1000), M(nb(fx(a * 1000))) + " m."), GS("Total en m ?", fx(a * 1000 + b), M(nb(fx(a * 1000)) + " + " + b + " = " + nb(fx(a * 1000 + b))) + " m.")], traps: [TRAP(fx(a + b), "Il faut d'abord convertir les km en m avant d'additionner."), TRAP(fx(a * 100 + b), "1 km = 1000 m, pas 100 m.")] }); } const a = R.int(11, 59) / 10, b = R.int(5, 95) * 10; return QV("Un colis de " + M(dec(a)) + " kg contient un objet de " + M(b) + " g ; le reste est l'emballage. Quelle est la masse de l'emballage, en grammes ?", fx(a * 1000 - b), M(dec(a) + tu("kg") + " = " + nb(fx(a * 1000)) + tu("g")) + " ; " + M(nb(fx(a * 1000)) + " - " + b + " = " + nb(fx(a * 1000 - b))) + " g.", { guide: [GS(dec(a) + " kg en g ?", fx(a * 1000), M(nb(fx(a * 1000))) + " g."), GS("Emballage : " + M(nb(fx(a * 1000)) + " - " + b) + " = ?", fx(a * 1000 - b), M(nb(fx(a * 1000 - b))) + " g.")], traps: [TRAP(fx(a * 100 - b), "1 kg = 1000 g, pas 100 g."), TRAP(fx(a * 1000 + b), "On cherche la masse de l'emballage : on enlève celle de l'objet.")] }); },
] },
{ id: "uaire", theme: "gm", label: "Unités d'aire", ex: "1\\ \\text{m}^2 = 100\\ \\text{dm}^2", CH: [9], codes: "9GM1\\.03",
hint: "Pour les aires, on multiplie par 100 à chaque rang : 1 m² = 100 dm² = 10'000 cm².",
lesson: ["Unités d'aire", "Un carré de 1 m de côté contient \\(10 \\cdot 10 = 100\\) carrés de 1 dm de côté.", "D'une unité d'aire à la suivante : \\(\\cdot\\,100\\). \\(1\\ \\text{m}^2 = 100\\ \\text{dm}^2 = 10'000\\ \\text{cm}^2\\). \\(1\\ \\text{ha} = 10'000\\ \\text{m}^2\\), \\(1\\ \\text{a} = 100\\ \\text{m}^2\\).", ["\\(2{,}5\\ \\text{m}^2 = 250\\ \\text{dm}^2\\)", "\\(3\\ \\text{ha} = 30'000\\ \\text{m}^2\\)"], "\\(1\\ \\text{m}^2\\) ne vaut pas \\(100\\ \\text{cm}^2\\), mais \\(10'000\\ \\text{cm}^2\\)."],
g: [
() => { const c = R.pick([["m^2", "dm^2"], ["dm^2", "cm^2"], ["cm^2", "mm^2"]]), v = R.int(12, 950) / 10; return QV("Convertis " + M(dec(v) + tu(c[0])) + " en " + M(tu(c[1]).trim()) + ".", fx(v * 100), "Pour les aires, " + M("\\cdot\\,100") + " par rang : " + M(dec(v) + " \\cdot 100 = " + nb(fx(v * 100))) + ".", { guide: [GS("Aires : 1 rang = ×100 (10 · 10 petits carrés). " + M("1" + tu(c[0]) + " = \\;?" + tu(c[1])), 100, M("1" + tu(c[0]) + " = 100" + tu(c[1])) + "."), GS(M(dec(v) + " \\cdot 100") + " = ?", fx(v * 100), M(nb(fx(v * 100))) + ".")], traps: [TRAP(fx(v * 10), "Pour les aires, on multiplie par 100 à chaque rang (un carré de 1 sur 1 contient 10 · 10 petits carrés), pas par 10."), TRAP(fx(v * 1000), "× 1000 par rang, c'est pour les volumes ; pour les aires, c'est × 100."), TRAP(fx(v / 100), "Vers une unité plus petite, on multiplie.")], plain: true}); },
() => { const c = R.pick([["m^2", "cm^2", 10000], ["dm^2", "m^2", 0.01], ["cm^2", "dm^2", 0.01], ["mm^2", "cm^2", 0.01], ["dm^2", "mm^2", 10000]]), v = c[2] < 1 ? R.int(12, 950) * 10 : R.int(12, 95) / 10; return QV("Convertis " + M(nb(v) + tu(c[0])) + " en " + M(tu(c[1]).trim()) + ".", fx(v * c[2]), (c[2] < 1 ? "Vers une unité plus grande, on divise par 100 : " : "Deux rangs : " + M("\\cdot\\,100 \\cdot 100") + " : ") + M(nb(fx(v * c[2]))) + ".", { guide: [GS("Deux rangs entre les unités, ×100 par rang. " + (c[2] < 1 ? "Unité plus grande : on divise par 100. Facteur (0,01) ?" : "Facteur 100 · 100 = ?"), c[2], M(nb(c[2])) + "."), GS("Résultat ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + ".")], traps: [TRAP(fx(v * (c[2] < 1 ? 0.1 : 100)), c[2] < 1 ? "Pour les aires, on divise par 100 à chaque rang, pas par 10." : "Deux rangs : · 100 · 100 = · 10'000, pas · 100."), TRAP(fx(v / c[2]), c[2] < 1 ? "Vers une unité plus grande, on divise." : "Vers une unité plus petite, on multiplie."), TRAP(fx(v * (c[2] < 1 ? 0.0001 : 1000000)), "Un rang de trop : compte les rangs entre les deux unités.")], plain: true }); },
() => { const c = R.pick([["ha", "m^2", 10000], ["a", "m^2", 100], ["km^2", "ha", 100], ["m^2", "ha", 0.0001], ["m^2", "a", 0.01]]), v = c[2] < 1 ? R.int(12, 950) * 100 : R.int(12, 95) / 10; return QV("Convertis " + M(nb(v) + tu(c[0])) + " en " + M(tu(c[1]).trim()) + ".", fx(v * c[2]), M("1\\ \\text{ha} = 10'000\\ \\text{m}^2") + ", " + M("1\\ \\text{a} = 100\\ \\text{m}^2") + ", " + M("1\\ \\text{km}^2 = 100\\ \\text{ha}") + " : " + M(nb(fx(v * c[2]))) + ".", { guide: [GS("1 ha = 10'000 m², 1 a = 100 m², 1 km² = 100 ha. Pour passer de " + c[0].replace("^2", "²") + " à " + c[1].replace("^2", "²") + ", on multiplie par ?", c[2], M(nb(c[2])) + (c[2] < 1 ? " (on divise)." : ".")), GS("Résultat ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + ".")], traps: [TRAP(fx(v / c[2]), "Sens : vers une unité plus grande, on divise ; vers une plus petite, on multiplie."), TRAP(fx(v * c[2] / 100), "1 ha = 10'000 m², 1 a = 100 m² : ne confonds pas hectare et are."), TRAP(fx(v * c[2] * 100), "1 ha = 10'000 m², 1 a = 100 m² : ne confonds pas hectare et are.")], plain: true }); },
] },
{ id: "uvol", theme: "gm", label: "Unités de volume et de capacité", ex: "1\\ \\text{dm}^3 = 1\\ \\text{L}", CH: [9], again: [10], codes: "9GM1\\.04|10GM2\\.06",
hint: "Capacités (L, dL, cL, mL) : ×10 par rang. Volumes (m³, dm³, cm³) : ×1000 par rang. 1 dm³ = 1 L.",
lesson: ["Volumes et capacités", "Un cube de 1 dm de côté contient exactement 1 litre.", "Capacités : \\(1\\ \\text{L} = 10\\ \\text{dL} = 100\\ \\text{cL} = 1000\\ \\text{mL}\\). Volumes : \\(\\cdot\\,1000\\) par rang. Lien : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\), \\(1\\ \\text{cm}^3 = 1\\ \\text{mL}\\), \\(1\\ \\text{m}^3 = 1000\\ \\text{L}\\).", ["\\(2{,}5\\ \\text{L} = 250\\ \\text{cL}\\)", "\\(0{,}4\\ \\text{m}^3 = 400\\ \\text{dm}^3 = 400\\ \\text{L}\\)"], "\\(1\\ \\text{m}^3 = 1000\\ \\text{dm}^3\\), pas 10 ni 100."],
g: [
() => { const c = R.pick([["L", "dL", 10], ["L", "cL", 100], ["L", "mL", 1000], ["hL", "L", 100], ["dL", "mL", 100]]), v = (() => { let x; do x = R.int(12, 950); while (x % 100 === 0); return x / 100; })();  return QV("Convertis " + M(dec(v) + tu(c[0])) + " en " + c[1] + ".", fx(v * c[2]), M("1" + tu(c[0]) + " = " + c[2] + tu(c[1])) + " : " + M(dec(v) + " \\cdot " + c[2] + " = " + nb(fx(v * c[2]))) + " " + c[1] + ".", { guide: [GS(M("1" + tu(c[0]) + " = \\;?" + tu(c[1])) + " (capacités : ×10 par rang)", c[2], M("1" + tu(c[0]) + " = " + c[2] + tu(c[1])) + "."), GS("Multiplie : " + M(dec(v) + " \\cdot " + c[2]) + " = ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + " " + c[1] + ".")], traps: [TRAP(fx(v * c[2] / 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : la virgule se déplace d'un rang de trop peu."), TRAP(fx(v * c[2] * 10), "1 " + c[0] + " = " + c[2] + " " + c[1] + " : la virgule se déplace d'un rang de trop."), TRAP(fx(v / c[2]), "Vers une unité plus petite, on multiplie.")], plain: true }); },
() => { const c = R.pick([["m^3", "dm^3", 1000], ["dm^3", "cm^3", 1000], ["dm^3", "m^3", 0.001], ["cm^3", "dm^3", 0.001]]), v = c[2] < 1 ? R.int(12, 950) * 10 : R.int(12, 95) / 10; return QV("Convertis " + M(nb(v) + tu(c[0])) + " en " + M(tu(c[1]).trim()) + ".", fx(v * c[2]), "Pour les volumes, " + M("\\cdot\\,1000") + " par rang : " + M(nb(fx(v * c[2]))) + ".", { guide: [GS("Volumes : ×1000 par rang. Pour passer de " + M(tu(c[0]).trim()) + " à " + M(tu(c[1]).trim()) + ", on multiplie par ? (" + (c[2] < 1 ? "0,001 = on divise par 1000" : "1000") + ")", c[2], (c[2] < 1 ? "Unité plus grande : on divise par 1000." : "Unité plus petite : on multiplie par 1000.")), GS("Résultat ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + ".")], traps: [TRAP(fx(v * (c[2] < 1 ? 0.01 : 100)), "Pour les volumes, c'est · 1000 (ou : 1000) à chaque rang, pas · 100."), TRAP(fx(v / c[2]), c[2] < 1 ? "Vers une unité plus grande, on divise." : "Vers une unité plus petite, on multiplie."), TRAP(fx(v * (c[2] < 1 ? 0.1 : 10)), "Pour les volumes, · 1000 par rang : un cube contient 10 · 10 · 10 petits cubes.")], plain: true}); },
() => { const c = R.pick([["m^3", "L", 1000], ["dm^3", "mL", 1000], ["cm^3", "L", 0.001], ["L", "cm^3", 1000], ["cL", "cm^3", 10], ["m^3", "hL", 10]]), v = c[2] < 1 ? 50 * R.int(3, 60) : R.int(2, 95) / 10; return QV("Convertis " + M(nb(v) + tu(c[0])) + " en " + M(tu(c[1]).trim()) + ".", fx(v * c[2]), "Rappel : " + M("1\\ \\text{dm}^3 = 1\\ \\text{L}") + " et " + M("1\\ \\text{cm}^3 = 1\\ \\text{mL}") + ". Résultat : " + M(nb(fx(v * c[2]))) + ".", { guide: [GS("Avec " + M("1\\ \\text{dm}^3 = 1\\ \\text{L}") + " et " + M("1\\ \\text{cm}^3 = 1\\ \\text{mL}") + " : " + M("1" + tu(c[0]) + " = \\;?" + tu(c[1])), c[2], M("1" + tu(c[0]) + " = " + nb(c[2]) + tu(c[1])) + "."), GS("Résultat : " + M(nb(v) + " \\cdot " + nb(c[2])) + " = ?", fx(v * c[2]), M(nb(fx(v * c[2]))) + ".")], traps: [TRAP(fx(v / c[2]), "Sens de la conversion : regarde si l'unité d'arrivée est plus grande ou plus petite."), TRAP(fx(v * c[2] / 1000), "1 dm³ = 1 L et 1 cm³ = 1 mL : vérifie le lien entre volume et capacité."), TRAP(fx(v * c[2] * 1000), "1 dm³ = 1 L et 1 cm³ = 1 mL : vérifie le lien entre volume et capacité.")], plain: true }); },
] },
{ id: "utemps", theme: "gm", label: "Durées et horaires", ex: "1\\ \\text{h}\\ 48\\ \\text{min} = 108\\ \\text{min}", CH: [9], again: [10], codes: "9GM1\\.05|10GM3\\.0[12]",
hint: "1 h = 60 min et 1 min = 60 s : on ne compte pas en base 10. 1,5 h = 1 h 30 min.",
lesson: ["Durées", "Le temps se compte par 60.", "\\(1\\ \\text{h} = 60\\ \\text{min}\\), \\(1\\ \\text{min} = 60\\ \\text{s}\\). Pour une durée entre deux horaires, on complète jusqu'à l'heure suivante, puis on ajoute.", ["\\(1\\ \\text{h}\\ 48 = 60 + 48 = 108\\ \\text{min}\\)", "De 9 h 47 à 14 h 12 : 13 min + 4 h + 12 min = 4 h 25"], "\\(1{,}5\\ \\text{h}\\) n'est pas 1 h 50, mais 1 h 30 : \\(0{,}5 \\cdot 60 = 30\\)."],
g: [
() => { if (R.rand() < 0.5) { const h = R.int(1, 4), m = R.int(5, 55); return QV("Convertis " + M(h + tu("h") + "\\ " + m + tu("min")) + " en minutes.", 60 * h + m, M(h + " \\cdot 60 + " + m + " = " + (60 * h + m)) + " min."); } const v = R.pick([0.25, 0.5, 0.75, 1.25, 1.5, 1.75, 2.25, 2.5, 0.1, 0.2, 1.2]); return QV("Convertis " + M(dec(v) + tu("h")) + " en minutes.", fx(v * 60), M(dec(v) + " \\cdot 60 = " + fx(v * 60)) + " min."); },
() => { const a = R.int(65, 170), b = R.int(65, 170); if ((a % 60) + (b % 60) < 60) return GEN.utemps(2); return QV("Un film dure " + hm(a) + " et le suivant " + hm(b) + ". Quelle est la durée totale, en minutes ?", a + b, hm(a) + " + " + hm(b) + " = " + hm(a + b) + ", soit " + M(a + b) + " min."); },
() => { const s = R.int(7, 11) * 60 + R.int(31, 58), e = R.int(13, 17) * 60 + R.int(2, 28); return QV("Un train part à " + hm(s) + " et arrive à " + hm(e) + ". Combien de minutes dure le trajet ?", e - s, "De " + hm(s) + " à " + (Math.floor(s / 60) + 1) + " h 00 : " + M(60 - (s % 60)) + " min ; puis jusqu'à " + hm(e) + " : " + hm(e - (Math.floor(s / 60) + 1) * 60) + ". Total : " + hm(e - s) + " = " + M(e - s) + " min."); },
] },
{ id: "perim", theme: "gm", label: "Périmètre d'un polygone", ex: "P_{\\text{rectangle}} = 2 \\cdot (L + l)", CH: [9], codes: "9GM2\\.01",
hint: "Le périmètre est la longueur du tour : additionne tous les côtés.",
lesson: ["Périmètre", "Le périmètre est la longueur du contour.", "On additionne les longueurs de tous les côtés. Rectangle : \\(2 \\cdot (L + l)\\). Carré : \\(4c\\).", ["Rectangle 7 cm sur 4 cm : \\(2 \\cdot (7 + 4) = 22\\) cm", "Carré de côté 5 cm : 20 cm"], "Enlever un coin rectangulaire à un rectangle ne change pas son périmètre."],
g: [
() => { const L = R.int(5, 15), l = R.int(2, L - 1); return QV("Calcule le périmètre d'un rectangle de " + M(L) + " cm sur " + M(l) + " cm (en cm).", 2 * (L + l), M("2 \\cdot (" + L + " + " + l + ") = " + 2 * (L + l)) + " cm.", { guide: [GS("Une longueur + une largeur (demi-périmètre) ?", L + l, M(L + " + " + l + " = " + (L + l)) + " cm."), GS("Le tour compte deux fois ce demi-périmètre : périmètre ?", 2 * (L + l), M("2 \\cdot " + (L + l) + " = " + 2 * (L + l)) + " cm.")], traps: [TRAP(L * l, "C'est l'aire. Le périmètre est la longueur du tour : 2 · (L + l)."), TRAP(L + l, "Seulement deux côtés : le tour en compte quatre, 2 · (L + l).")], fig: FIG.rectFig(L, l, L + " cm", l + " cm") }); },
() => { const L = R.int(6, 18), l = R.int(2, L - 1), P = 2 * (L + l); return QV("Un rectangle a un périmètre de " + M(P) + " cm et une longueur de " + M(L) + " cm. Quelle est sa largeur (en cm) ?", l, "Demi-périmètre : " + M(P + " : 2 = " + (L + l)) + " cm. Largeur : " + M(L + l + " - " + L + " = " + l) + " cm.", { guide: [GS("Demi-périmètre (une longueur + une largeur) ?", L + l, M(P + " : 2 = " + (L + l)) + " cm."), GS("Largeur : " + M((L + l) + " - " + L) + " = ?", l, M(l) + " cm.")], traps: [TRAP(P - L, "Le périmètre compte deux longueurs : d'abord le demi-périmètre " + P / 2 + " cm, puis on enlève la longueur."), TRAP(P / 2 - 2 * L > 0 ? P / 2 - 2 * L : P - 2 * L, "Demi-périmètre " + P / 2 + " cm = une longueur + une largeur.")], fig: GF.rect(L, l, { lw: L + " cm", lh: "?" }) }); },
() => { const a = R.int(8, 16), b = R.int(6, 12), c = R.int(2, 5), e = R.int(2, 4); return QV("Dans un coin d'un rectangle de " + M(a) + " cm sur " + M(b) + " cm, on découpe un rectangle de " + M(c) + " cm sur " + M(e) + " cm. Quel est le périmètre de la figure obtenue (en cm) ?", 2 * (a + b), "Les deux nouveaux côtés (" + M(c) + " cm et " + M(e) + " cm) remplacent exactement les parties enlevées : le périmètre reste " + M("2 \\cdot (" + a + " + " + b + ") = " + 2 * (a + b)) + " cm.", { guide: [GS("Les deux nouveaux côtés (" + c + " cm et " + e + " cm) remplacent exactement les morceaux enlevés du bord. Le périmètre est donc celui du rectangle de départ. Demi-périmètre ?", a + b, M(a + " + " + b + " = " + (a + b)) + " cm."), GS("Périmètre ?", 2 * (a + b), M("2 \\cdot " + (a + b) + " = " + 2 * (a + b)) + " cm.")], traps: [TRAP(2 * (a + b) - 2 * (c + e), "Les deux nouveaux côtés remplacent exactement les morceaux enlevés : le périmètre ne diminue pas."), TRAP(2 * (a + b) + 2 * (c + e), "Rien ne s'ajoute : les nouveaux côtés remplacent les morceaux enlevés."), TRAP(a * b - c * e, "C'est l'aire de la figure, pas son périmètre.")], fig: GF.notch(a, b, c, e, { la: a + " cm", lb: b + " cm", lc: c + " cm", le: e + " cm" }) }); },
] },
{ id: "aire1", theme: "gm", label: "Aire : carré, rectangle, triangle", ex: "A_{\\text{triangle}} = \\frac{b \\cdot h}{2}", CH: [9], codes: "9GM2\\.02",
hint: "Rectangle : longueur × largeur. Triangle : base × hauteur, divisé par 2.",
lesson: ["Aires de base", "L'aire mesure la surface, en unités carrées.", "Carré : \\(c^2\\). Rectangle : \\(L \\cdot l\\). Triangle : \\(\\frac{b \\cdot h}{2}\\) (la hauteur est perpendiculaire à la base).", ["Rectangle 7 cm sur 4 cm : \\(28\\ \\text{cm}^2\\)", "Triangle de base 6 cm et de hauteur 5 cm : \\(15\\ \\text{cm}^2\\)"], "Pour le triangle, n'oublie pas de diviser par 2."],
g: [
() => { if (R.rand() < 0.3) { const c = R.int(3, 12); return QV("Calcule l'aire d'un carré de côté " + M(c) + " cm (en cm²).", c * c, M(c + "^2 = " + c * c) + " cm².", { guide: [GS("Aire d'un carré = côté · côté : " + M(c + " \\cdot " + c) + " = ?", c * c, M(c * c) + " cm².")], traps: [TRAP(4 * c, "C'est le périmètre. L'aire d'un carré : côté · côté."), TRAP(2 * c, "L'aire d'un carré : côté · côté, pas 2 · côté.")], fig: GF.rect(c, c, { lw: c + " cm" }) }); } const L = R.int(5, 15), l = R.int(2, L - 1); return QV("Calcule l'aire d'un rectangle de " + M(L) + " cm sur " + M(l) + " cm (en cm²).", L * l, M(L + " \\cdot " + l + " = " + L * l) + " cm².", { guide: [GS("Aire = longueur · largeur : " + M(L + " \\cdot " + l) + " = ?", L * l, M(L * l) + " cm².")], traps: [TRAP(2 * (L + l), "C'est le périmètre. L'aire d'un rectangle : longueur · largeur."), TRAP(L + l, "L'aire d'un rectangle se calcule en multipliant : longueur · largeur.")], fig: FIG.rectFig(L, l, L + " cm", l + " cm") }); },
() => { const b = R.int(4, 14), h = R.int(3, 12); return QV("Calcule l'aire d'un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", b * h / 2, M("\\frac{" + b + " \\cdot " + h + "}{2} = " + dec(b * h / 2)) + " cm².", { guide: [GS("Base · hauteur ?", b * h, M(b + " \\cdot " + h + " = " + b * h) + "."), GS("Le triangle est la moitié : aire ?", b * h / 2, M(b * h + " : 2 = " + dec(b * h / 2)) + " cm².")], traps: [TRAP(b * h, "N'oublie pas de diviser par 2 : un triangle est la moitié d'un rectangle."), TRAP((b + h) / 2, "On multiplie la base par la hauteur, puis on divise par 2.")], fig: FIG.triangleFig(b + " cm", h + " cm") }); },
() => { if (R.rand() < 0.5) { const c = R.int(3, 12); return QV("Un carré a un périmètre de " + M(4 * c) + " cm. Quelle est son aire (en cm²) ?", c * c, "Côté : " + M(4 * c + " : 4 = " + c) + " cm. Aire : " + M(c + "^2 = " + c * c) + " cm².", { guide: [GS("Côté : " + M(4 * c + " : 4") + " = ?", c, M(c) + " cm."), GS("Aire : " + M(c + "^2") + " = ?", c * c, M(c * c) + " cm².")], traps: [TRAP(16 * c * c, "Il faut d'abord trouver le côté : périmètre : 4."), TRAP(4 * c, "C'est le périmètre donné : calcule d'abord le côté, puis côté · côté.")] }); } const a = R.int(2, 6), b = R.int(12, 45); return QV("Un triangle rectangle a des côtés de l'angle droit de " + M(a) + " dm et " + M(b) + " cm. Quelle est son aire, en cm² ?", a * 10 * b / 2, M(a + tu("dm") + " = " + a * 10 + tu("cm")) + ". Aire : " + M("\\frac{" + a * 10 + " \\cdot " + b + "}{2} = " + dec(a * 10 * b / 2)) + " cm².", { guide: [GS(a + " dm en cm ?", a * 10, M(a * 10) + " cm."), GS("Produit des côtés de l'angle droit ?", a * 10 * b, M(a * 10 + " \\cdot " + b + " = " + a * 10 * b) + "."), GS("Aire (moitié) ?", a * 10 * b / 2, M(dec(a * 10 * b / 2)) + " cm².")], traps: [TRAP(a * b / 2, "Convertis d'abord les dm en cm : " + a + " dm = " + a * 10 + " cm."), TRAP(a * 10 * b, "N'oublie pas de diviser par 2 : c'est la moitié d'un rectangle.")], fig: GF.rightTri(a * 10, b, { la: a + " dm", lb: b + " cm" }) }); },
] },
{ id: "aire2", theme: "gm", label: "Aire : parallélogramme, losange", ex: "A_{\\text{losange}} = \\frac{D \\cdot d}{2}", CH: [9], codes: "9GM2\\.03",
hint: "Parallélogramme : base × hauteur (pas le côté oblique). Losange : produit des diagonales, divisé par 2.",
lesson: ["Parallélogramme et losange", "En découpant et recollant, on retrouve un rectangle.", "Parallélogramme : \\(b \\cdot h\\), avec \\(h\\) perpendiculaire à la base. Losange : \\(\\frac{D \\cdot d}{2}\\).", ["Parallélogramme : base 8 cm, hauteur 5 cm : \\(40\\ \\text{cm}^2\\)", "Losange de diagonales 10 cm et 6 cm : \\(30\\ \\text{cm}^2\\)"], "Le côté oblique d'un parallélogramme ne sert pas pour l'aire."],
g: [
() => { const b = R.int(5, 14), h = R.int(3, 9); return QV("Calcule l'aire d'un parallélogramme de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", b * h, M(b + " \\cdot " + h + " = " + b * h) + " cm².", { guide: [GS("Aire du parallélogramme = base · hauteur : " + M(b + " \\cdot " + h) + " = ?", b * h, M(b * h) + " cm².")], traps: [TRAP(b * h / 2, "Un parallélogramme n'est pas un triangle : base · hauteur, sans diviser par 2."), TRAP(2 * (b + h), "L'aire : base · hauteur.")], fig: GF.para(b, h, { lb: b + " cm", lh: h + " cm" }) }); },
() => { const D = 2 * R.int(3, 9), d = R.int(3, D - 1); return QV("Calcule l'aire d'un losange dont les diagonales mesurent " + M(D) + " cm et " + M(d) + " cm (en cm²).", D * d / 2, M("\\frac{" + D + " \\cdot " + d + "}{2} = " + D * d / 2) + " cm².", { guide: [GS("Produit des diagonales ?", D * d, M(D + " \\cdot " + d + " = " + D * d) + "."), GS("Le losange est la moitié du rectangle qui l'entoure : aire ?", D * d / 2, M(D * d / 2) + " cm².")], traps: [TRAP(D * d, "Aire du losange : (D · d) : 2, la moitié du rectangle qui l'entoure."), TRAP((D + d) / 2, "On multiplie les diagonales, puis on divise par 2.")], fig: GF.losange(D, d, { lD: D + " cm", ld: d + " cm" }) }); },
() => { const b = R.int(6, 14), h = R.int(3, 8), s = h + R.int(1, 3); return QV("Un parallélogramme a une base de " + M(b) + " cm, un côté oblique de " + M(s) + " cm et une hauteur (relative à la base) de " + M(h) + " cm. Quelle est son aire (en cm²) ?", b * h, "Le côté oblique ne sert pas : " + M(b + " \\cdot " + h + " = " + b * h) + " cm².", { guide: [GS("Quelle longueur est perpendiculaire à la base : le côté oblique (" + s + " cm) ou la hauteur ? Donne-la.", h, "La hauteur, " + M(h) + " cm ; le côté oblique ne sert pas."), GS("Aire : " + M(b + " \\cdot " + h) + " = ?", b * h, M(b * h) + " cm².")], traps: [TRAP(b * s, "Le côté oblique n'est pas la hauteur : la hauteur est perpendiculaire à la base."), TRAP(b * h / 2, "Un parallélogramme : base · hauteur, sans diviser par 2.")], fig: GF.para(b, h, { lb: b + " cm", lh: h + " cm", ls: s + " cm", k: Math.sqrt(s * s - h * h) }) }); },
] },
{ id: "aire3", theme: "gm", label: "Aire par décomposition", ex: "A = A_1 + A_2", CH: [9], again: [10], codes: "9GM2\\.04|10GM1\\.05",
hint: "Découpe la figure en rectangles et en triangles, calcule chaque aire, puis additionne (ou soustrais ce qui manque).",
lesson: ["Décomposer une figure", "Une figure compliquée est faite de figures simples.", "On découpe en rectangles et triangles et on additionne les aires. Parfois il est plus rapide de partir d'un grand rectangle et de soustraire ce qui manque.", ["Rectangle 6 × 4 surmonté d'un triangle de hauteur 3 : \\(24 + 9 = 33\\)", "Cadre : grand rectangle − petit rectangle"], "Vérifie que les morceaux ne se chevauchent pas et couvrent toute la figure."],
g: [
() => { const a = R.int(5, 10), b = R.int(3, 6), c = R.int(2, 4), e = R.int(2, 5); return QV("Une figure est formée d'un rectangle de " + M(a) + " cm sur " + M(b) + " cm accolé à un rectangle de " + M(c) + " cm sur " + M(e) + " cm. Quelle est son aire (en cm²) ?", a * b + c * e, M(a + " \\cdot " + b + " + " + c + " \\cdot " + e + " = " + a * b + " + " + c * e + " = " + (a * b + c * e)) + " cm².", { guide: [GS("Aire du rectangle de " + a + " cm sur " + b + " cm (en cm²) ?", a * b, M(a + " \\cdot " + b + " = " + a * b) + " cm²."), GS("Aire du rectangle de " + c + " cm sur " + e + " cm ?", c * e, M(c + " \\cdot " + e + " = " + c * e) + " cm²."), GS("Aire de la figure : somme des deux ?", a * b + c * e, M(a * b + " + " + c * e + " = " + (a * b + c * e)) + " cm².")], traps: [TRAP((a + c) * (b + e), "La figure n'est pas un grand rectangle : on additionne les deux aires."), TRAP(2 * (a + b) + 2 * (c + e), "C'est une somme de périmètres ; on cherche une aire.")], fig: GF.lshape(a, b, c, e, { a: a + " cm", b: b + " cm", c: c + " cm", e: e + " cm" }) }); },
() => { const a = 2 * R.int(2, 6), b = R.int(3, 8), h = R.int(2, 6); return QV("Une façade a la forme d'un rectangle de " + M(a) + " m de large et " + M(b) + " m de haut, surmonté d'un triangle de base " + M(a) + " m et de hauteur " + M(h) + " m. Quelle est son aire (en m²) ?", a * b + a * h / 2, M(a + " \\cdot " + b + " + \\frac{" + a + " \\cdot " + h + "}{2} = " + a * b + " + " + a * h / 2 + " = " + (a * b + a * h / 2)) + " m².", { guide: [GS("Aire du rectangle (en m²) ?", a * b, M(a + " \\cdot " + b + " = " + a * b) + " m²."), GS("Aire du triangle : base · hauteur : 2 ?", a * h / 2, M("\\frac{" + a + " \\cdot " + h + "}{2} = " + a * h / 2) + " m²."), GS("Aire de la façade ?", a * b + a * h / 2, M(a * b + " + " + a * h / 2 + " = " + (a * b + a * h / 2)) + " m².")], traps: [TRAP(a * b + a * h, "L'aire du triangle se divise par 2."), TRAP(a * (b + h), "Le haut est un triangle, pas un rectangle : son aire se divise par 2.")], fig: GF.house(a, b, h, { a: a + " m", b: b + " m", h: h + " m" }) }); },
() => { const w = R.int(1, 2), a = R.int(8, 14), b = R.int(6, a - 1); return QV("Un cadre rectangulaire mesure " + M(a) + " cm sur " + M(b) + " cm à l'extérieur. Sa bordure a partout " + M(w) + " cm de large. Quelle est l'aire de la bordure (en cm²) ?", a * b - (a - 2 * w) * (b - 2 * w), "Intérieur : " + M((a - 2 * w) + " \\cdot " + (b - 2 * w) + " = " + (a - 2 * w) * (b - 2 * w)) + " cm². Bordure : " + M(a * b + " - " + (a - 2 * w) * (b - 2 * w) + " = " + (a * b - (a - 2 * w) * (b - 2 * w))) + " cm².", { guide: [GS("Aire du grand rectangle extérieur (en cm²) ?", a * b, M(a + " \\cdot " + b + " = " + a * b) + " cm²."), GS("L'intérieur mesure " + (a - 2 * w) + " cm sur " + (b - 2 * w) + " cm (la bordure est des deux côtés). Son aire ?", (a - 2 * w) * (b - 2 * w), M((a - 2 * w) + " \\cdot " + (b - 2 * w) + " = " + (a - 2 * w) * (b - 2 * w)) + " cm²."), GS("Aire de la bordure : extérieur − intérieur ?", a * b - (a - 2 * w) * (b - 2 * w), M(a * b + " - " + (a - 2 * w) * (b - 2 * w) + " = " + (a * b - (a - 2 * w) * (b - 2 * w))) + " cm².")], traps: [TRAP(a * b - (a - w) * (b - w), "La bordure est des deux côtés : l'intérieur mesure " + (a - 2 * w) + " cm sur " + (b - 2 * w) + " cm."), TRAP((a - 2 * w) * (b - 2 * w), "C'est l'aire de l'intérieur ; la bordure est ce qui reste autour.")], fig: GF.frame(a, b, w, { a: a + " cm", b: b + " cm", w: w + " cm" }) }); },
] },
{ id: "volpave", theme: "gm", label: "Cube et pavé : volume et aire", ex: "V = a \\cdot b \\cdot c", CH: [9], codes: "9GM3\\.01",
hint: "Volume du pavé : longueur × largeur × hauteur. Aire totale : la somme des aires des 6 faces.",
lesson: ["Cube et pavé droit", "Le volume compte les cubes-unités qui remplissent le solide.", "Pavé : \\(V = a \\cdot b \\cdot c\\), aire totale \\(2 \\cdot (ab + bc + ac)\\). Cube : \\(V = a^3\\), aire totale \\(6a^2\\).", ["Pavé 5 × 4 × 3 cm : \\(V = 60\\ \\text{cm}^3\\)", "Cube d'arête 3 cm : aire \\(6 \\cdot 9 = 54\\ \\text{cm}^2\\)"], "L'aire se mesure en cm², le volume en cm³ : ce ne sont pas les mêmes grandeurs."],
g: [
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9); return QV("Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", a * b * c, M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³.", { guide: [GS(M(a + " \\cdot " + b) + " = ? (aire de la base)", a * b, M(a * b) + " cm²."), GS("Volume : " + M(a * b + " \\cdot " + c) + " = ?", a * b * c, M(a * b * c) + " cm³.")], traps: [TRAP(a + b + c, "Le volume se calcule en multipliant les trois dimensions."), TRAP(2 * (a * b + b * c + a * c), "C'est l'aire totale ; le volume : longueur · largeur · hauteur.")], fig: FIG.box(a + " cm", b + " cm", c + " cm") }); },
() => { if (R.rand() < 0.5) { const a = R.int(2, 9); return QV("Calcule l'aire totale d'un cube d'arête " + M(a) + " cm (en cm²).", 6 * a * a, "6 faces carrées : " + M("6 \\cdot " + a + "^2 = " + 6 * a * a) + " cm².", { guide: [GS("Aire d'une face : " + M(a + "^2") + " = ?", a * a, M(a * a) + " cm²."), GS("6 faces : " + M("6 \\cdot " + a * a) + " = ?", 6 * a * a, M(6 * a * a) + " cm².")], traps: [TRAP(a * a * a, "C'est le volume. Aire totale : 6 faces carrées."), TRAP(4 * a * a, "Un cube a 6 faces, pas 4.")], fig: FIG.cube(a + " cm") }); } const a = R.int(3, 8), b = R.int(2, 6), c = R.int(2, 5); return QV("Calcule l'aire totale d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm²).", 2 * (a * b + b * c + a * c), M("2 \\cdot (" + a * b + " + " + b * c + " + " + a * c + ") = " + 2 * (a * b + b * c + a * c)) + " cm².", { guide: [GS("Aires des trois faces différentes : " + M(a * b + " + " + b * c + " + " + a * c) + " = ?", a * b + b * c + a * c, M(a * b + b * c + a * c) + " cm²."), GS("Chaque face existe deux fois : aire totale ?", 2 * (a * b + b * c + a * c), M(2 * (a * b + b * c + a * c)) + " cm².")], traps: [TRAP(a * b * c, "C'est le volume. Aire totale : la somme des 6 faces."), TRAP(a * b + b * c + a * c, "Chaque face existe deux fois : il faut doubler.")], fig: FIG.box(a + " cm", b + " cm", c + " cm") }); },
() => { const a = 10 * R.int(3, 8), b = 10 * R.int(2, 5), c = 10 * R.int(2, 5); return QV("Un aquarium a la forme d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm. Quelle est sa contenance, en litres ?", a * b * c / 1000, "En dm : " + M(a / 10 + " \\cdot " + b / 10 + " \\cdot " + c / 10 + " = " + a * b * c / 1000) + " dm³, soit " + M(a * b * c / 1000) + " L.", { guide: [GS("Dimensions en dm : volume en dm³ ?", a * b * c / 1000, M(a / 10 + " \\cdot " + b / 10 + " \\cdot " + c / 10 + " = " + a * b * c / 1000) + " dm³."), GS("En litres (1 dm³ = 1 L) ?", a * b * c / 1000, M(a * b * c / 1000) + " L.")], traps: [TRAP(a * b * c / 100, "1 L = 1 dm³ = 1000 cm³ : on divise par 1000."), TRAP(a * b * c / 10000, "1 L = 1 dm³ = 1000 cm³ : on divise par 1000.")], fig: FIG.box(a + " cm", b + " cm", c + " cm") }); },
] },
{ id: "solides", theme: "es", label: "Solides : faces, arêtes, sommets", ex: "\\text{pavé : 6 faces, 12 arêtes, 8 sommets}", CH: [9], again: [10], codes: "9ES4\\.01|10ES1\\.01",
hint: "Prisme droit dont la base a n côtés : n + 2 faces, 2n sommets, 3n arêtes. Pyramide dont la base a n côtés : n + 1 faces, n + 1 sommets, 2n arêtes.",
lesson: ["Décrire un solide", "Un solide a des faces, des arêtes et des sommets.", "Cube et pavé : 6 faces, 12 arêtes, 8 sommets. Prisme droit de base à \\(n\\) côtés : \\(n + 2\\) faces, \\(2n\\) sommets, \\(3n\\) arêtes. Pyramide de base à \\(n\\) côtés : \\(n + 1\\) faces, \\(n + 1\\) sommets, \\(2n\\) arêtes.", ["Prisme à base triangulaire : 5 faces, 6 sommets, 9 arêtes", "Pyramide à base carrée : 5 faces, 5 sommets, 8 arêtes", "Un pavé a 4 arêtes de chaque longueur"], "Les deux bases comptent parmi les faces."],
g: [
() => { if (R.rand() < 0.5) { const a = R.int(2, 12); return QV("Un cube a une arête de " + M(a) + " cm. Quelle est la longueur totale de ses arêtes (en cm) ?", 12 * a, "Un cube a 12 arêtes : " + M("12 \\cdot " + a + " = " + 12 * a) + " cm.", { guide: [GS("Combien d'arêtes a un cube ?", 12, "4 en haut, 4 en bas, 4 verticales : 12."), GS("Longueur totale : " + M("12 \\cdot " + a) + " = ?", 12 * a, M(12 * a) + " cm.")], traps: [TRAP(6 * a, "Un cube a 12 arêtes (6 faces, mais 12 arêtes)."), TRAP(8 * a, "Un cube a 12 arêtes et 8 sommets.")], fig: FIG.cube(a + " cm") }); } const [nm, v] = R.pick([["faces", 6], ["arêtes", 12], ["sommets", 8]]); return QV("Combien " + (nm === "arêtes" ? "d'" : "de ") + nm + " un pavé droit possède-t-il ?", v, "Un pavé droit a 6 faces, 12 arêtes et 8 sommets.", { guide: nm === "faces" ? [GS("Faces : dessus et dessous, puis devant, derrière, gauche, droite. Combien ?", 6, "6 faces.")] : nm === "arêtes" ? [GS("Arêtes du dessus ?", 4, "4."), GS("Avec celles du dessous et les 4 verticales : combien ?", 12, "4 + 4 + 4 = 12 arêtes.")] : [GS("Sommets du dessus ?", 4, "4."), GS("Avec ceux du dessous : combien ?", 8, "4 + 4 = 8 sommets.")], traps: [TRAP(nm === "faces" ? 4 : nm === "arêtes" ? 8 : 6, "Compte sur le dessin : un pavé a 6 faces, 12 arêtes et 8 sommets.")]}); },
() => { const n = R.int(3, 8), [nm, v, f] = R.pick([["faces", n + 2, "n + 2"], ["sommets", 2 * n, "2n"], ["arêtes", 3 * n, "3n"]]); return QV("Un prisme droit a pour base un polygone à " + M(n) + " côtés. Combien " + (nm === "arêtes" ? "d'" : "de ") + nm + " possède-t-il ?", v, "Avec " + M("n = " + n) + " : " + M(f + " = " + v) + " " + nm + ".", { guide: nm === "faces" ? [GS("Faces latérales (une par côté de la base) ?", n, M(n) + "."), GS("Avec les 2 bases : combien de faces ?", n + 2, M(n + " + 2 = " + (n + 2)) + ".")] : nm === "sommets" ? [GS("Sommets sur une base ?", n, M(n) + "."), GS("Deux bases : combien de sommets ?", 2 * n, M("2 \\cdot " + n + " = " + 2 * n) + ".")] : [GS("Arêtes des deux bases ?", 2 * n, M("2 \\cdot " + n + " = " + 2 * n) + "."), GS("Plus " + n + " arêtes latérales : combien ?", 3 * n, M(2 * n + " + " + n + " = " + 3 * n) + ".")], traps: [TRAP(nm === "faces" ? n : nm === "sommets" ? n : 2 * n, "Deux bases à " + n + " côtés : " + (nm === "faces" ? "2 bases + " + n + " faces latérales." : nm === "sommets" ? n + " sommets sur chaque base." : n + " arêtes par base + " + n + " arêtes latérales.")), TRAP(nm === "faces" ? n + 1 : nm === "sommets" ? n + 2 : 3 * n - 1, "Compte les deux bases et les éléments latéraux.")] }); },
() => { if (R.rand() < 0.5) { const a = R.int(3, 9), b = R.int(2, 7), c = R.int(2, 6); return QV("On construit en fil de fer les arêtes d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm. Quelle longueur de fil faut-il (en cm) ?", 4 * (a + b + c), "4 arêtes de chaque longueur : " + M("4 \\cdot (" + a + " + " + b + " + " + c + ") = " + 4 * (a + b + c)) + " cm.", { guide: [GS("Une arête de chaque longueur : " + M(a + " + " + b + " + " + c) + " = ?", a + b + c, M(a + b + c) + " cm."), GS("Un pavé a 4 arêtes de chaque longueur : " + M("4 \\cdot " + (a + b + c)) + " = ?", 4 * (a + b + c), M(4 * (a + b + c)) + " cm.")], traps: [TRAP(a + b + c, "Un pavé a 4 arêtes de chaque longueur."), TRAP(2 * (a + b + c), "Un pavé a 4 arêtes de chaque longueur, pas 2.")], fig: FIG.box(a + " cm", b + " cm", c + " cm") }); } const n = R.int(3, 9); return QV("Un prisme droit possède " + M(n + 2) + " faces. Combien de sommets a-t-il ?", 2 * n, "Les bases ont " + M(n + 2 + " - 2 = " + n) + " côtés ; il y a " + M("2 \\cdot " + n + " = " + 2 * n) + " sommets.", { traps: [TRAP(2 * (n + 2), "Les bases n'ont pas " + (n + 2) + " côtés : sur les " + (n + 2) + " faces, 2 sont les bases, il reste " + n + " faces latérales, donc des bases à " + n + " côtés."), TRAP(n, "Ce sont les sommets d'une seule base. Un prisme a deux bases.")], guide: [GS("Sans les 2 bases, il reste les faces latérales : combien ? (= nombre de côtés de la base)", n, M(n + 2 + " - 2 = " + n) + "."), GS("Sommets : " + M("2 \\cdot " + n) + " = ?", 2 * n, M(2 * n) + " sommets.")] }); },
] },
{ id: "proptab", theme: "fa", label: "Tableau de proportionnalité", ex: "\\times\\,2{,}5", CH: [9],  codes: "9FA1\\.01",
hint: "Dans un tableau de proportionnalité, on passe d'une ligne à l'autre en multipliant toujours par le même nombre.",
lesson: ["Reconnaître la proportionnalité", "Deux grandeurs sont proportionnelles si l'une s'obtient en multipliant l'autre par un nombre fixe.", "Ce nombre est le coefficient de proportionnalité : on le trouve en divisant une valeur de la 2e ligne par la valeur correspondante de la 1re.", ["\\(2 \\to 7\\) et \\(6 \\to 21\\) : coefficient \\(3{,}5\\)", "\\(4 \\to 10\\), donc \\(6 \\to 15\\) (coefficient \\(2{,}5\\))"], "Ajouter le même nombre partout ne donne pas une proportionnalité : \\(2 \\to 5\\) et \\(4 \\to 7\\) n'est pas proportionnel."],
g: [
() => { const k = R.int(3, 9), a = R.int(2, 6), b = a + R.int(1, 5); if (k === a || k === b) return GEN.proptab(1); return QV("Dans un tableau de proportionnalité, " + M(a) + " correspond à " + M(k * a) + " et " + M(b) + " à " + M(k * b) + ". Par quel nombre multiplie-t-on la première ligne ?", k, M(k * a + " : " + a + " = " + k) + " (et " + M(k * b + " : " + b + " = " + k) + ").", { guide: [GS("Coefficient = 2e ligne : 1re ligne = " + M(k * a + " : " + a) + " = ?", k, M(k) + " (vérifie : " + M(k * b + " : " + b + " = " + k) + ").")], traps: [TRAP(k * a - a, "On cherche un facteur (on multiplie), pas une différence."), TRAP(k * b - k * a, "C'est l'écart entre deux nombres de la 2e ligne ; le coefficient : " + M(k * a + " : " + a) + ".")] }); },
() => { const k = R.pick([1.5, 2.5, 3.5, 0.5, 0.4, 0.75, 1.2]), a = R.pick([4, 8, 12, 20]), b = a + R.pick([4, 8, 20]); return QV("Dans un tableau de proportionnalité, " + M(a) + " correspond à " + M(dec(fx(k * a))) + " et " + M(b) + " à " + M(dec(fx(k * b))) + ". Quel est le coefficient de proportionnalité (de la première à la deuxième ligne) ?", k, M(dec(fx(k * a)) + " : " + a + " = " + dec(k)) + ".", { guide: [GS("Coefficient = " + M(dec(fx(k * a)) + " : " + a) + " = ?", k, M(dec(k)) + ".")], traps: [TRAP(r6(1 / k), "Dans l'autre sens : on divise la 2e ligne par la 1re, " + M(dec(fx(k * a)) + " : " + a) + "."), TRAP(r6(fx(k * a) - a), "On cherche un facteur, pas une différence.")] }); },
() => { const k = R.pick([1.5, 2.5, 3.5]), a = R.pick([2, 4, 6]), b = a + R.pick([2, 4, 6, 8]); return QV("Le tableau est un tableau de proportionnalité : " + M(a + " \\to " + fx(k * a)) + " et " + M(b + " \\to \\; ?") + ". Quel nombre manque ?", fx(k * b), "Coefficient : " + M(fx(k * a) + " : " + a + " = " + dec(k)) + ". Donc " + M(b + " \\cdot " + dec(k) + " = " + dec(fx(k * b))) + ".", { guide: [GS("Coefficient : " + M(fx(k * a) + " : " + a) + " = ?", k, M(dec(k)) + "."), GS("Nombre manquant : " + M(b + " \\cdot " + dec(k)) + " = ?", fx(k * b), M(dec(fx(k * b))) + ".")], traps: [TRAP(fx(k * a + (b - a)), "Proportionnalité : on multiplie par le coefficient, on n'ajoute pas."), TRAP(fx(k * a * b), "Calcule d'abord le coefficient : " + M(fx(k * a) + " : " + a) + ".")] }); },
] },
{ id: "change", theme: "fa", label: "Taux de change", ex: "1\\ \\text{EUR} = 0{,}95\\ \\text{CHF}", CH: [9], codes: "9FA1\\.03",
hint: "Écris le taux comme une règle de trois : 1 EUR → t CHF. On multiplie dans un sens, on divise dans l'autre.",
lesson: ["Taux de change", "Changer de monnaie est une situation de proportionnalité.", "Si \\(1\\ \\text{EUR} = 0{,}95\\ \\text{CHF}\\) : pour passer des euros aux francs, on multiplie par \\(0{,}95\\) ; des francs aux euros, on divise par \\(0{,}95\\).", ["\\(40\\ \\text{EUR} = 40 \\cdot 0{,}95 = 38\\ \\text{CHF}\\)", "\\(57\\ \\text{CHF} = 57 : 0{,}95 = 60\\ \\text{EUR}\\)"], "Vérifie le sens : si l'euro vaut moins d'un franc, on obtient moins de francs que d'euros."],
g: [
() => { const t = R.pick([0.92, 0.95, 0.96, 1.05, 1.1, 0.9]), n = 10 * R.int(2, 20); return QV("Le taux de change est " + M("1\\ \\text{EUR} = " + dec(t) + "\\ \\text{CHF}") + ". Combien de francs obtient-on pour " + M(n) + " EUR ?", fx(n * t), M(n + " \\cdot " + dec(t) + " = " + dec(fx(n * t))) + " CHF.", { guide: [GS("1 EUR = " + dec(t) + " CHF. Pour " + n + " EUR, on multiplie par " + dec(t) + " : résultat en CHF ?", fx(n * t), M(n + " \\cdot " + dec(t) + " = " + dec(fx(n * t))) + " CHF.")], traps: [TRAP(fx(n / t), "Des euros vers les francs, on multiplie par le taux (1 EUR = " + dec(t) + " CHF)."), TRAP(fx(n + t), "On multiplie le nombre d'euros par le taux.")] }); },
() => { const t = R.pick([0.92, 0.95, 0.96, 1.05, 1.1, 0.9]), n = 10 * R.int(2, 20); return QV("Le taux de change est " + M("1\\ \\text{EUR} = " + dec(t) + "\\ \\text{CHF}") + ". Combien d'euros obtient-on pour " + M(dec(fx(n * t))) + " CHF ?", n, M(dec(fx(n * t)) + " : " + dec(t) + " = " + n) + " EUR.", { guide: [GS("Chaque euro coûte " + dec(t) + " CHF : combien de fois " + dec(t) + " dans " + dec(fx(n * t)) + " ? (on divise)", n, M(dec(fx(n * t)) + " : " + dec(t) + " = " + n) + " EUR.")], traps: [TRAP(fx(n * t * t), "Des francs vers les euros, on divise par le taux."), TRAP(fx(n * t), "C'est le montant en francs ; on le divise par le taux.")] }); },
() => { const t = R.pick([0.92, 0.95, 0.96, 0.9]), p = 5 * R.int(8, 30), q = Math.round(p * t) + R.pick([-6, -4, 3, 5, 8]); return QV("Un jeu coûte " + M(p) + " EUR en France et " + M(q) + " CHF en Suisse. Le taux est " + M("1\\ \\text{EUR} = " + dec(t) + "\\ \\text{CHF}") + ". Quelle est la différence de prix, en francs ?", fx(Math.abs(p * t - q)), "Prix français en francs : " + M(p + " \\cdot " + dec(t) + " = " + dec(fx(p * t))) + " CHF. Différence : " + M(dec(fx(Math.abs(p * t - q)))) + " CHF.", { guide: [GS("Prix français en francs : " + M(p + " \\cdot " + dec(t)) + " = ?", fx(p * t), M(dec(fx(p * t))) + " CHF."), GS("Différence avec " + q + " CHF ?", fx(Math.abs(p * t - q)), M(dec(fx(Math.abs(p * t - q)))) + " CHF.")], traps: [TRAP(Math.abs(p - q), "Convertis d'abord le prix français en francs : " + p + " · " + dec(t) + "."), TRAP(fx(Math.abs(p / t - q)), "Euros vers francs : on multiplie par le taux.")] }); },
] },
{ id: "agrand", theme: "fa", label: "Agrandir, réduire", ex: "4\\ \\text{cm} \\to 10\\ \\text{cm} : \\; \\times 2{,}5", CH: [9], again: [10], codes: "9FA1\\.04|10ES3\\.03",
hint: "Dans un agrandissement, toutes les longueurs sont multipliées par le même nombre : image ÷ départ.",
lesson: ["Agrandir, réduire", "Un agrandissement garde la forme : toutes les longueurs sont multipliées par le même nombre.", "Facteur \\(= \\frac{\\text{longueur image}}{\\text{longueur de départ}}\\). Plus grand que 1 : agrandissement ; plus petit que 1 : réduction.", ["\\(4\\ \\text{cm} \\to 10\\ \\text{cm}\\) : facteur \\(2{,}5\\)", "Avec ce facteur, \\(6\\ \\text{cm} \\to 15\\ \\text{cm}\\)"], "On multiplie, on n'ajoute pas : ajouter 6 cm à chaque côté déforme la figure."],
g: [
() => { const k = R.pick([1.5, 2, 2.5, 3, 0.5, 4]), a = 2 * R.int(2, 8); return QV("Sur une photocopie, une longueur de " + M(a) + " cm devient " + M(dec(fx(a * k))) + " cm. Par quel nombre les longueurs ont-elles été multipliées ?", k, M(dec(fx(a * k)) + " : " + a + " = " + dec(k)) + ".", { guide: [GS("Facteur = nouvelle longueur ÷ ancienne longueur = " + M(dec(fx(a * k)) + " : " + a) + " = ?", k, M(dec(k)) + ".")], traps: [TRAP(fx(a * k - a), "On cherche un facteur (on divise), pas une différence."), TRAP(fx(1 / k), "Dans l'autre sens : nouvelle longueur : ancienne longueur.")]}); },
() => { const k = R.pick([1.5, 2.5, 3, 4]), a = 2 * R.int(2, 6), b = a + 2 * R.int(1, 4); return QV("On agrandit une photo de " + M(a) + " cm sur " + M(b) + " cm : sa largeur passe de " + M(a) + " cm à " + M(fx(a * k)) + " cm. Quelle est sa nouvelle longueur (en cm) ?", fx(b * k), "Facteur : " + M(fx(a * k) + " : " + a + " = " + dec(k)) + ". Longueur : " + M(b + " \\cdot " + dec(k) + " = " + dec(fx(b * k))) + " cm.", { guide: [GS("Facteur : " + M(fx(a * k) + " : " + a) + " = ?", k, M(dec(k)) + "."), GS("Nouvelle longueur : " + M(b + " \\cdot " + dec(k)) + " = ?", fx(b * k), M(dec(fx(b * k))) + " cm.")], traps: [TRAP(fx(b + (a * k - a)), "Agrandir, c'est multiplier toutes les longueurs par le même nombre, pas ajouter."), TRAP(fx(b * k * k), "Calcule d'abord le facteur : " + M(fx(a * k) + " : " + a) + ".")] }); },
() => { const [n, d] = R.pick([[3, 4], [2, 3], [3, 5], [2, 5], [5, 4], [4, 3]]), a = d * R.int(2, 5), b = d * R.int(6, 9); return QV("On transforme un plan : un segment de " + M(a) + " cm devient un segment de " + M(a * n / d) + " cm. Que devient un segment de " + M(b) + " cm (en cm) ?", b * n / d, "Facteur : " + M("\\frac{" + a * n / d + "}{" + a + "} = \\frac{" + n + "}{" + d + "}") + ". " + M(b + " \\cdot \\frac{" + n + "}{" + d + "} = " + b * n / d) + " cm.", { guide: [GS("Facteur (nouveau : ancien) " + M(a * n / d + " : " + a) + " = ? (fraction)", n / d, M("\\frac{" + n + "}{" + d + "}") + "."), GS("Nouveau segment : " + M(b + " \\cdot \\frac{" + n + "}{" + d + "}") + " = ?", b * n / d, M(b * n / d) + " cm.")], traps: [TRAP(b + (a * n / d - a), "On multiplie toutes les longueurs par le même nombre, on n'ajoute pas."), TRAP(b * d / n, "Le facteur est " + n + "/" + d + " (nouveau : ancien), pas l'inverse.")] }); },
] },
{ id: "litelab", theme: "fa", label: "Écrire une expression littérale", ex: "\\text{le triple de } x \\text{ plus } 5 : \\; 3x + 5", CH: [9], again: [10, 11], codes: "9FA2\\.0[13]|10FA1\\.0[1345]|11FA2\\.0[134]",
hint: "La lettre remplace un nombre qu'on ne connaît pas : écris le calcul comme si x était un nombre.",
lesson: ["Écrire avec des lettres", "Une lettre désigne un nombre quelconque.", "On traduit l'énoncé comme un calcul. Conventions : \\(3 \\cdot x = 3x\\), \\(x \\cdot x = x^2\\), \\(1x = x\\).", ["Le triple de \\(x\\), augmenté de 5 : \\(3x + 5\\)", "Périmètre d'un rectangle de côtés \\(x\\) et 4 : \\(2x + 8\\)"], "« Le double de \\(x\\) plus 3 » : \\(2x + 3\\). « Le double de la somme de \\(x\\) et 3 » : \\(2(x + 3)\\)."],
g: [
() => { const a = R.int(2, 9), b = R.int(1, 9); return QX("Je choisis un nombre " + M("x") + ". Je le multiplie par " + M(a) + ", puis j'ajoute " + M(b) + ". Écris le résultat en fonction de " + M("x") + ".", a + "x+" + b, M(a + "x + " + b)); },
() => { const a = R.int(2, 9); if (R.rand() < 0.5) return QX("Un rectangle a pour longueur " + M("x") + " et pour largeur " + M(a) + ". Exprime son périmètre en fonction de " + M("x") + ".", "2x+" + 2 * a, M("2 \\cdot (x + " + a + ") = 2x + " + 2 * a)); return QX("Un triangle isocèle a deux côtés de longueur " + M("x") + " et un côté de longueur " + M(a) + ". Exprime son périmètre en fonction de " + M("x") + ".", "2x+" + a, M("x + x + " + a + " = 2x + " + a)); },
() => { const a = R.int(2, 6), k = R.int(2, 4); return QX("Lina a " + M("x") + " ans. Son frère a " + M(a) + " ans de plus qu'elle et sa mère a " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de l'âge de Lina. Exprime la somme de leurs trois âges en fonction de " + M("x") + " (forme réduite).", (k + 2) + "x+" + a, M("x + (x + " + a + ") + " + k + "x = " + (k + 2) + "x + " + a)); },
] },
{ id: "angtype", theme: "es", label: "Angles : types et mesures", ex: "\\text{aigu} < 90° < \\text{obtus} < 180°", CH: [9], codes: "9ES1\\.05",
hint: "Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°. Plein : 360°.",
lesson: ["Les types d'angles", "On classe les angles selon leur mesure.", "Nul : \\(0°\\). Aigu : entre \\(0°\\) et \\(90°\\). Droit : \\(90°\\). Obtus : entre \\(90°\\) et \\(180°\\). Plat : \\(180°\\). Rentrant : entre \\(180°\\) et \\(360°\\). Plein : \\(360°\\).", ["Deux angles qui forment un angle plat : \\(65° + 115° = 180°\\)", "Autour d'un point : la somme vaut \\(360°\\)"], "\\(90°\\) n'est ni aigu ni obtus : c'est un angle droit."],
g: [
() => { const a = R.int(15, 165); return QV("Un angle plat est partagé en deux angles. L'un mesure " + M(a + "°") + ". Combien mesure l'autre (en degrés) ?", 180 - a, M("180° - " + a + "° = " + (180 - a) + "°"), { guide: [GS("Un angle plat mesure combien de degrés ?", 180, "180°."), GS("L'autre angle : " + M("180° - " + a + "°") + " = ?", 180 - a, M((180 - a) + "°") + ".")], traps: [TRAP(90 - a > 0 ? 90 - a : 360 - a, "Un angle plat mesure 180°, pas " + (90 - a > 0 ? "90°" : "360°") + "."), TRAP(a, "Les deux angles ne sont pas égaux : ils ont pour somme 180°.")], fig: GF.straight(a, a + "°", "?") }); },
() => { const a = R.int(40, 150), b = R.int(40, 150); return QV("Trois angles se partagent le tour complet autour d'un point. Deux d'entre eux mesurent " + M(a + "°") + " et " + M(b + "°") + ". Combien mesure le troisième (en degrés) ?", 360 - a - b, M("360° - " + a + "° - " + b + "° = " + (360 - a - b) + "°"), { guide: [GS("Le tour complet mesure combien de degrés ?", 360, "360°."), GS("Somme des deux angles connus ?", a + b, M(a + "° + " + b + "° = " + (a + b) + "°") + "."), GS("Troisième angle : " + M("360° - " + (a + b) + "°") + " = ?", 360 - a - b, M((360 - a - b) + "°") + ".")], traps: [TRAP(180 - a - b > 0 ? 180 - a - b : 360 - a, "Le tour complet mesure 360°."), TRAP(360 - a, "Il faut enlever les deux angles connus.")], fig: GF.around(a, b, a + "°", b + "°", "?") }); },
() => { const kind = R.pick(["aigus", "obtus"]); let as; do as = pickN([12, 35, 48, 67, 89, 90, 90, 91, 104, 120, 135, 158, 179, 180, 180, 200, 270], 6); while (new Set(as).size < 6); const ok = as.filter((a) => (kind === "aigus" ? a < 90 : a > 90 && a < 180)); if (!ok.length) return GEN.angtype(3); return QV("Combien de ces angles sont " + kind + " ? " + lst(as.map((a) => a + "°")), ok.length, (kind === "aigus" ? "Aigus (moins de 90°) : " : "Obtus (entre 90° et 180°) : ") + ok.map((a) => a + "°").join(", ") + ". Il y en a " + M(ok.length) + ".", { guide: [GS(kind === "aigus" ? "Aigu = strictement moins de 90°. Combien en trouves-tu ?" : "Obtus = strictement entre 90° et 180°. Combien en trouves-tu ?", ok.length, ok.map((a) => a + "°").join(", ") + ".")], traps: [TRAP(kind === "aigus" ? as.filter((a) => a <= 90).length : as.filter((a) => a >= 90 && a <= 180).length, kind === "aigus" ? "Un angle droit (90°) n'est pas aigu : aigu veut dire moins de 90°." : "Obtus : strictement entre 90° et 180° ; 90° est droit, 180° est plat.")] }); },
] },
{ id: "quadri", theme: "es", label: "Quadrilatères particuliers", ex: "\\text{losange : 4 côtés égaux}", CH: [9], codes: "9ES2\\.02",
hint: "Parallélogramme : côtés opposés égaux, angles consécutifs de somme 180°, diagonales qui se coupent en leur milieu.",
lesson: ["Quadrilatères particuliers", "Chaque famille a ses propriétés.", "Parallélogramme : côtés opposés parallèles et égaux, angles opposés égaux, angles consécutifs de somme \\(180°\\), diagonales qui se coupent en leur milieu. Losange : 4 côtés égaux, diagonales perpendiculaires. Rectangle : 4 angles droits, diagonales égales. Carré : losange et rectangle.", ["Losange de périmètre 36 cm : côté 9 cm", "Parallélogramme : un angle de 70°, le suivant de 110°"], "Un carré est à la fois un rectangle et un losange."],
g: [
() => { const c = R.int(3, 15), nm = R.pick(["losange", "carré"]); return QV("Un " + nm + " a un périmètre de " + M(4 * c) + " cm. Combien mesure un côté (en cm) ?", c, "Quatre côtés égaux : " + M(4 * c + " : 4 = " + c) + " cm.", { guide: [GS("Combien de côtés égaux a un " + nm + " ?", 4, "4."), GS("Un côté : " + M(4 * c + " : 4") + " = ?", c, M(c) + " cm.")], traps: [TRAP(2 * c, "Un " + nm + " a 4 côtés égaux : on divise par 4."), TRAP(16 * c, "On divise le périmètre par 4.")], fig: nm === "carré" ? GF.rect(c, c, { lw: "?" }) : GF.para(c, c * 0.8, { lb: "?", k: c * 0.6, noH: true }) }); },
() => { const a = R.int(35, 85); return QV("Dans un parallélogramme, un angle mesure " + M(a + "°") + ". Combien mesure un angle voisin (consécutif), en degrés ?", 180 - a, "Deux angles consécutifs ont pour somme " + M("180°") + " : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".", { guide: [GS("Deux angles voisins d'un parallélogramme ont pour somme ? (en degrés)", 180, "180°."), GS("Angle voisin : " + M("180° - " + a + "°") + " = ?", 180 - a, M((180 - a) + "°") + ".")], traps: [TRAP(a, "Ce sont les angles opposés qui sont égaux ; deux angles voisins font 180°."), TRAP(360 - a, "Deux angles voisins font 180°.")], fig: GF.paraAngles(a, { la: a + "°", lb: "?" }) }); },
() => { if (R.rand() < 0.5) { const [nm, v] = R.pick([["un carré", 4], ["un rectangle (non carré)", 2], ["un losange (non carré)", 2], ["un parallélogramme quelconque", 0]]); return QV("Combien d'axes de symétrie " + nm + " possède-t-il ?", v, v === 4 ? "Les deux médianes et les deux diagonales : 4 axes." : v === 2 ? (nm.includes("rectangle") ? "Les deux médianes : 2 axes (les diagonales n'en sont pas)." : "Les deux diagonales : 2 axes.") : "Aucun axe : il a seulement un centre de symétrie.", { guide: [GS("Les médianes (droites qui joignent les milieux des côtés opposés) sont-elles des axes ? Combien en sont ?", nm.includes("carré") && !nm.includes("non") ? 2 : nm.includes("rectangle") ? 2 : 0, nm.includes("losange") || nm.includes("parallélogramme") ? "Aucune." : "Les deux."), GS("Et les diagonales ? Nombre total d'axes ?", v, v + " axe" + (v > 1 ? "s" : "") + ".")], traps: [TRAP(v === 4 ? 2 : v === 2 ? 4 : 2, v === 2 && nm.includes("rectangle") ? "Les diagonales d'un rectangle ne sont pas des axes de symétrie." : v === 2 ? "Les médianes d'un losange ne sont pas des axes de symétrie." : v === 0 ? "Un parallélogramme quelconque n'a aucun axe de symétrie (il a un centre de symétrie)." : "Un carré a 4 axes : 2 médianes et 2 diagonales.")] }); } const d = 2 * R.int(3, 12); return QV("Les diagonales d'un rectangle mesurent " + M(d) + " cm. À quelle distance d'un sommet se trouve leur point d'intersection (en cm) ?", d / 2, "Les diagonales se coupent en leur milieu : " + M(d + " : 2 = " + d / 2) + " cm.", { traps: [TRAP(d, "Le point d'intersection est au milieu de la diagonale : la distance vaut la moitié de " + M(d) + " cm."), TRAP(d / 4, "Le point d'intersection est au milieu : on divise la diagonale par 2, pas par 4.")], guide: [GS("Les diagonales d'un rectangle se coupent en leur milieu. Moitié de " + d + " cm ?", d / 2, M(d + " : 2 = " + d / 2) + " cm.")], fig: GF.rect(8, 5, { diag: d + " cm" }) }); },
] },
);


const fr = (n, d) => (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";
const pex = (cs) => cs.map((c, i) => "(" + c + ")" + (cs.length - 1 - i ? "*x^" + (cs.length - 1 - i) : "")).join("+");
const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29], [10, 24, 26], [15, 20, 25]];
const sciT = (a, n) => dec(a) + " \\cdot 10^{" + n + "}";
FINE.push(
{ id: "grandmanq", theme: "gm", label: "Retrouver une dimension à partir de l'aire", ex: "h = \\frac{2A}{b}", CH: [10], codes: "10GM1\\.06",
hint: "Écris la formule de l'aire, remplace ce que tu connais, puis résous comme une équation.",
lesson: ["Retrouver une dimension", "Une formule d'aire se lit dans les deux sens.", "On écrit la formule, on remplace les grandeurs connues, puis on isole l'inconnue. Rectangle : \\(l = A : L\\). Triangle : \\(h = \\frac{2A}{b}\\).", ["Rectangle d'aire 48 cm² et de longueur 8 cm : largeur 6 cm", "Triangle d'aire 30 cm² et de base 12 cm : \\(h = \\frac{60}{12} = 5\\) cm"], "Pour le triangle, on multiplie d'abord l'aire par 2."],
g: [
() => { const L = R.int(5, 15), l = R.int(2, L - 1); return QV("Un rectangle a une aire de " + M(L * l) + " cm² et une longueur de " + M(L) + " cm. Quelle est sa largeur (en cm) ?", l, M(L * l + " : " + L + " = " + l) + " cm.", { guide: [GS("Aire = longueur · largeur. Quelle opération pour retrouver la largeur ? Calcule " + M(L * l + " : " + L) + ".", l, M(L * l + " : " + L + " = " + l) + " cm.")], traps: [TRAP(L * l - L, "Aire = longueur · largeur : on divise l'aire par la longueur."), TRAP(L * l / 2 - L, "Pour un rectangle, on divise l'aire par la longueur.")], fig: GF.rect(L, l, { lw: L + " cm", lh: "?" }) }); },
() => { const b = R.int(4, 14), h = R.int(3, 12); return QV("Un triangle a une aire de " + M(dec(b * h / 2)) + " cm² et une base de " + M(b) + " cm. Quelle est sa hauteur (en cm) ?", h, M("\\frac{" + b + " \\cdot h}{2} = " + dec(b * h / 2)) + ", donc " + M("h = \\frac{" + b * h + "}{" + b + "} = " + h) + " cm.", { guide: [GS("Aire = base · hauteur : 2. Double d'abord l'aire : " + M("2 \\cdot " + dec(b * h / 2)) + " = ?", b * h, M("2 \\cdot " + dec(b * h / 2) + " = " + b * h) + " (c'est base · hauteur)."), GS("Hauteur = " + M(b * h + " : " + b) + " ?", h, M(b * h + " : " + b + " = " + h) + " cm.")], traps: [TRAP(h / 2, "Aire = base · hauteur : 2 : il faut d'abord doubler l'aire."), TRAP(b * h / 2 - b, "On divise (2 · aire) par la base.")], fig: FIG.triangleFig(b + " cm", "h = ?") }); },
() => { if (R.rand() < 0.5) { const D = 2 * R.int(3, 9), d = R.int(3, 12); return QV("Un losange a une aire de " + M(D * d / 2) + " cm². L'une de ses diagonales mesure " + M(D) + " cm. Combien mesure l'autre (en cm) ?", d, M("\\frac{" + D + " \\cdot d}{2} = " + D * d / 2) + ", donc " + M("d = \\frac{" + D * d + "}{" + D + "} = " + d) + " cm.", { guide: [GS("Aire = (D · d) : 2. Double d'abord l'aire : " + M("2 \\cdot " + D * d / 2) + " = ?", D * d, M("2 \\cdot " + D * d / 2 + " = " + D * d) + "."), GS("Autre diagonale = " + M(D * d + " : " + D) + " ?", d, M(D * d + " : " + D + " = " + d) + " cm.")], traps: [TRAP(d / 2, "Aire = (D · d) : 2 : il faut d'abord doubler l'aire."), TRAP(D * d / 2 - D, "On divise (2 · aire) par la diagonale connue.")], fig: GF.losange(D, d, { lD: D + " cm", ld: "?" }) }); } const b = 2 * R.int(2, 6), h = R.int(3, 9), a = R.pick(divisors(b * h / 2).filter((x) => x > 1 && x < b * h / 2)) || 1, c = b * h / 2 / a; if (a === 1 || 2 * a === b || 2 * c === b || h === a || h === c) return GEN.grandmanq(3); return QV("Un triangle de base " + M(b) + " cm a la même aire qu'un rectangle de " + M(a) + " cm sur " + M(c) + " cm. Quelle est sa hauteur (en cm) ?", h, "Aire : " + M(a + " \\cdot " + c + " = " + a * c) + " cm². " + M("h = \\frac{2 \\cdot " + a * c + "}{" + b + "} = " + h) + " cm.", { traps: [TRAP(a * c / b, "L'aire d'un triangle est la moitié de base fois hauteur. Il faut doubler l'aire avant de diviser par la base."), TRAP(a * c, "C'est l'aire commune. Pour la hauteur du triangle, divise le double de l'aire par la base.")], guide: [GS("Aire du rectangle (en cm²) ?", a * c, M(a + " \\cdot " + c + " = " + a * c) + " cm²."), GS("Le triangle a la même aire. Double-la : base · hauteur = ?", 2 * a * c, M("2 \\cdot " + a * c + " = " + 2 * a * c) + "."), GS("Hauteur = " + M(2 * a * c + " : " + b) + " ?", h, M(2 * a * c + " : " + b + " = " + h) + " cm.")], fig: FIG.triangleFig(b + " cm", "h = ?") }); },
] },
{ id: "fracops", theme: "no", label: "Fractions relatives et priorités", ex: "\\frac{1}{2} - \\frac{3}{4} \\cdot \\frac{2}{3} = 0", CH: [10], again: [11,12], MP: [12, "S1"], codes: "10NO2\\.09|11NO1\\.0[45]",
hint: "Règle des signes comme pour les entiers ; la multiplication et la division passent avant l'addition.",
lesson: ["Fractions : signes et priorités", "Les règles des relatifs et des priorités s'appliquent aussi aux fractions.", "On détermine le signe, puis on calcule. Multiplier : numérateurs entre eux, dénominateurs entre eux (simplifier avant). Diviser : multiplier par l'inverse. Les multiplications et divisions passent avant les additions et soustractions.", ["\\(-\\frac{2}{3} \\cdot \\frac{9}{4} = -\\frac{3}{2}\\)", "\\(\\frac{1}{2} + \\frac{3}{4} \\cdot \\left(-\\frac{2}{3}\\right) = \\frac{1}{2} - \\frac{1}{2} = 0\\)"], "\\(\\frac{1}{2} - \\frac{2}{3} = -\\frac{1}{6}\\) : le résultat peut être négatif."],
g: [
() => { let b, e; do { b = R.int(2, 6); e = R.int(2, 8); } while (b === e); const a = R.int(1, b - 1), c = R.int(1, 2 * e), n = a * e - c * b, d = b * e; if (n >= 0 || gcd(a, b) !== 1 || gcd(c, e) !== 1) return GEN.fracops(1); return Object.assign(QV("Calcule et simplifie : " + M(fr(a, b) + " - " + fr(c, e)), n / d, M("\\frac{" + a * e + "}{" + d + "} - \\frac{" + c * b + "}{" + d + "} = " + frac(n, d))), { guide: [
GS("Dénominateur commun : " + M(b + " \\cdot " + e) + " = ?", d, M(b + " \\cdot " + e + " = " + d) + "."),
GS("Avec ce dénominateur : " + M(fr(a, b) + " = \\frac{" + a * e + "}{" + d + "}") + " et " + M(fr(c, e) + " = \\frac{" + c * b + "}{" + d + "}") + ". Différence des numérateurs " + M(a * e + " - " + c * b) + " = ?", n, M(a * e + " - " + c * b + " = " + n) + "."),
GS("Le résultat est " + M(fr(n, d)) + ". Écris-le simplifié si possible :", n / d, M(fr(n, d) + (gcd(Math.abs(n), d) > 1 ? " = " + frac(n, d) : "")) + (gcd(Math.abs(n), d) > 1 ? "." : " : déjà simplifié."))] }); },
() => { const b = R.int(2, 7), a = R.int(1, b + 3), e = R.int(2, 7), c = R.int(1, e + 3); if (gcd(a, b) !== 1 || gcd(c, e) !== 1 || a === b || c === e) return GEN.fracops(2); if (R.rand() < 0.5) return Object.assign(QV("Calcule et simplifie : " + M("\\left(" + fr(-a, b) + "\\right) \\cdot " + fr(c, e)), -a * c / (b * e), "Signe − ; " + M("\\frac{" + a + " \\cdot " + c + "}{" + b + " \\cdot " + e + "}") + " : " + M(frac(-a * c, b * e)) + "."), { guide: [
GS("Négatif fois positif : le résultat est négatif. Produit des numérateurs (sans le signe) : " + M(a + " \\cdot " + c) + " = ?", a * c, M(a + " \\cdot " + c + " = " + a * c) + "."),
GS("Produit des dénominateurs : " + M(b + " \\cdot " + e) + " = ?", b * e, M(b + " \\cdot " + e + " = " + b * e) + "."),
GS("Avec le signe −, simplifié : résultat ?", -a * c / (b * e), M("-\\frac{" + a * c + "}{" + b * e + "} = " + frac(-a * c, b * e)) + ".")] });
return Object.assign(QV("Calcule et simplifie : " + M("\\left(" + fr(-a, b) + "\\right) : \\left(" + fr(-c, e) + "\\right)"), a * e / (b * c), "Signe + ; on multiplie par l'inverse : " + M(fr(a, b) + " \\cdot " + fr(e, c) + " = " + frac(a * e, b * c)) + "."), { guide: [
GS("Négatif divisé par négatif : le résultat est positif. Diviser, c'est multiplier par l'inverse : l'inverse de " + M(fr(c, e)) + " a pour numérateur ?", e, "L'inverse de " + M(fr(c, e)) + " est " + M(fr(e, c)) + "."),
GS("Numérateurs : " + M(a + " \\cdot " + e) + " = ?", a * e, M(a + " \\cdot " + e + " = " + a * e) + "."),
GS("Dénominateurs : " + M(b + " \\cdot " + c) + " = ?", b * c, M(b + " \\cdot " + c + " = " + b * c) + "."),
GS("Résultat simplifié ?", a * e / (b * c), M("\\frac{" + a * e + "}{" + b * c + "} = " + frac(a * e, b * c)) + ".")] }); },
() => { const b = R.int(2, 4), a = 1, e = R.int(2, 5), c = R.int(1, e - 1), g2 = R.int(2, 4), f = R.int(1, g2 + 2); if (gcd(c, e) !== 1 || gcd(f, g2) !== 1 || f === g2) return GEN.fracops(3); const n = a * e * g2 - c * f * b, d = b * e * g2; return Object.assign(QV("Calcule et simplifie : " + M(fr(a, b) + " - " + fr(c, e) + " \\cdot " + fr(f, g2)), n / d, "D'abord le produit : " + M(fr(c, e) + " \\cdot " + fr(f, g2) + " = " + frac(c * f, e * g2)) + ". Puis " + M(fr(a, b) + " - " + frac(c * f, e * g2) + " = " + frac(n, d)) + "."), { guide: [
GS("La multiplication passe avant la soustraction : " + M(fr(c, e) + " \\cdot " + fr(f, g2)) + " = ? (simplifie)", c * f / (e * g2), M(fr(c, e) + " \\cdot " + fr(f, g2) + " = \\frac{" + c * f + "}{" + e * g2 + "} = " + frac(c * f, e * g2)) + "."),
GS("Il reste " + M(fr(a, b) + " - " + frac(c * f, e * g2)) + " : même dénominateur, puis soustraction. Résultat simplifié ?", n / d, M(fr(a, b) + " - " + frac(c * f, e * g2) + " = " + frac(n, d)) + ".")] }); },
] },
{ id: "airelat", theme: "gm", label: "Aire latérale et totale : prisme, cylindre", ex: "A_{\\text{lat}} = \\text{périmètre de base} \\cdot h", CH: [10], codes: "10GM2\\.0[25]",
hint: "Aire latérale = périmètre de la base × hauteur. Aire totale = aire latérale + 2 × aire de la base.",
lesson: ["Aire latérale, aire totale", "En déroulant la surface latérale, on obtient un rectangle.", "Aire latérale : périmètre de la base \\(\\cdot\\) hauteur. Cylindre : \\(2\\pi r \\cdot h\\). Aire totale : on ajoute les deux bases.", ["Prisme de base triangulaire 3, 4, 5 cm et de hauteur 10 cm : \\(12 \\cdot 10 = 120\\ \\text{cm}^2\\)", "Cylindre \\(r = 3\\), \\(h = 5\\) : \\(2\\pi \\cdot 3 \\cdot 5 = 30\\pi\\ \\text{cm}^2\\)"], "Aire latérale et aire totale ne sont pas la même chose : lis bien la question."],
g: [
() => { const [a, b, c] = R.pick(TRIPLES.slice(0, 6)), h = R.int(4, 12); return QV("Un prisme droit a pour base un triangle de côtés " + M(a) + " cm, " + M(b) + " cm et " + M(c) + " cm. Sa hauteur est " + M(h) + " cm. Calcule son aire latérale (en cm²).", (a + b + c) * h, "Périmètre de la base : " + M(a + " + " + b + " + " + c + " = " + (a + b + c)) + " cm. Aire latérale : " + M((a + b + c) + " \\cdot " + h + " = " + (a + b + c) * h) + " cm².", { guide: [GS("Périmètre de la base (en cm) ?", a + b + c, M(a + " + " + b + " + " + c + " = " + (a + b + c)) + " cm."), GS("Aire latérale = périmètre · hauteur ?", (a + b + c) * h, M((a + b + c) + " \\cdot " + h + " = " + (a + b + c) * h) + " cm².")], traps: [TRAP(a * b / 2 * h, "C'est le volume ; l'aire latérale : périmètre de la base · hauteur."), TRAP((a + b + c) * h + a * b, "L'aire latérale ne compte pas les deux bases.")], fig: FIG.prism("", "", h + " cm", { right: true, b: a, h: b }) }); },
() => { const r = R.int(2, 9), h = R.int(3, 12); return { guide: [GS("Le rectangle déroulé a pour longueur le tour du cylindre, " + M("2\\pi r") + ". Nombre devant π ?", 2 * r, M("2\\pi \\cdot " + r + " = " + 2 * r + "\\pi") + " cm."), GS("Aire latérale = tour · hauteur (valeur exacte avec π) ?", 2 * r * h * Math.PI, M(2 * r + "\\pi \\cdot " + h + " = " + 2 * r * h + "\\pi") + " cm².")], q: "Calcule l'aire latérale d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm. Donne la valeur exacte (avec π), en cm².", spec: { kind: "value", value: 2 * r * h * Math.PI }, traps: [TRAP(Math.PI * r * r * h, "Ça, c'est le volume du cylindre. L'aire latérale, c'est le périmètre de la base fois la hauteur."), TRAP(Math.PI * r * h, "Le périmètre de la base vaut " + M("2\\pi r") + " : n'oublie pas le facteur 2.")], canon: 2 * r * h + "π", sol: M("2\\pi \\cdot " + r + " \\cdot " + h + " = " + 2 * r * h + "\\pi") + " cm².", fig: FIG.cylinder("r = " + r, "h = " + h) }; },
() => { const r = R.int(2, 8), h = R.int(3, 12); return { fig: FIG.cylinder("r = " + r, "h = " + h), guide: [GS("Aire latérale " + M("2\\pi r h") + " : nombre devant π ?", 2 * r * h, M(2 * r * h + "\\pi") + " cm²."), GS("Les deux bases " + M("2 \\cdot \\pi r^2") + " : nombre devant π ?", 2 * r * r, M(2 * r * r + "\\pi") + " cm²."), GS("Aire totale (valeur exacte avec π) ?", 2 * r * (r + h) * Math.PI, M(2 * r * (r + h) + "\\pi") + " cm².")], q: "Calcule l'aire totale d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm. Donne la valeur exacte (avec π), en cm².", spec: { kind: "value", value: 2 * r * (r + h) * Math.PI }, traps: [TRAP(2 * Math.PI * r * h, "C'est seulement l'aire latérale. Ajoute les deux disques de base."), TRAP(Math.PI * r * (2 * h + r), "Il y a deux bases : ajoute " + M("2\\pi r^2") + ", pas un seul disque.")], canon: 2 * r * (r + h) + "π", sol: "Latérale : " + M(2 * r * h + "\\pi") + " ; deux bases : " + M("2 \\cdot \\pi \\cdot " + r + "^2 = " + 2 * r * r + "\\pi") + ". Total : " + M(2 * r * (r + h) + "\\pi") + " cm²." }; },
] },
{ id: "voldecomp", theme: "gm", label: "Volumes : décomposition et contenances", ex: "V = V_1 + V_2", CH: [10], codes: "10GM2\\.0[37]",
hint: "Découpe le solide en pavés et en prismes. Pour une contenance : 1 dm³ = 1 L et 1 m³ = 1000 L.",
lesson: ["Volumes composés, contenances", "Un solide compliqué est un assemblage de solides simples.", "On additionne les volumes des morceaux. Pour passer aux litres : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\), \\(1\\ \\text{m}^3 = 1000\\ \\text{L}\\).", ["Deux pavés accolés : \\(V = V_1 + V_2\\)", "Bassin de 5 m × 4 m rempli sur 1,5 m : \\(30\\ \\text{m}^3 = 30'000\\ \\text{L}\\)"], "Toutes les longueurs doivent être dans la même unité avant de multiplier."],
g: [
() => { const a = R.int(4, 9), b = R.int(3, 6), c = R.int(2, 5), e = R.int(2, 4), f = R.int(2, 4), g2 = R.int(2, 4); return QV("Un solide est formé de deux pavés droits accolés : l'un de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm, l'autre de " + M(e) + " cm × " + M(f) + " cm × " + M(g2) + " cm. Calcule son volume (en cm³).", a * b * c + e * f * g2, M(a * b * c + " + " + e * f * g2 + " = " + (a * b * c + e * f * g2)) + " cm³.", { guide: [GS("Volume du 1er pavé (en cm³) ?", a * b * c, M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³."), GS("Volume du 2e pavé ?", e * f * g2, M(e + " \\cdot " + f + " \\cdot " + g2 + " = " + e * f * g2) + " cm³."), GS("Volume du solide ?", a * b * c + e * f * g2, M(a * b * c + " + " + e * f * g2 + " = " + (a * b * c + e * f * g2)) + " cm³.")], traps: [TRAP((a + e) * (b + f) * (c + g2), "On additionne les deux volumes, on ne fusionne pas les dimensions."), TRAP(a * b * c, "Il faut ajouter le second pavé.")] }); },
() => { const L = R.int(6, 12), l = 2 * R.int(2, 4), h = R.int(3, 5), t = R.int(2, 4); return QV("Une maison a la forme d'un pavé droit de " + M(L) + " m de long, " + M(l) + " m de large et " + M(h) + " m de haut, surmonté d'un toit en forme de prisme dont la base est un triangle de base " + M(l) + " m et de hauteur " + M(t) + " m. Calcule le volume total (en m³).", L * l * h + l * t / 2 * L, "Pavé : " + M(L * l * h) + " m³. Toit : " + M("\\frac{" + l + " \\cdot " + t + "}{2} \\cdot " + L + " = " + l * t / 2 * L) + " m³. Total : " + M(L * l * h + l * t / 2 * L) + " m³.", { guide: [GS("Volume du pavé (en m³) ?", L * l * h, M(L + " \\cdot " + l + " \\cdot " + h + " = " + L * l * h) + " m³."), GS("Aire du triangle du toit ?", l * t / 2, M("\\frac{" + l + " \\cdot " + t + "}{2} = " + l * t / 2) + " m²."), GS("Volume du toit = aire du triangle · longueur ?", l * t / 2 * L, M(l * t / 2 + " \\cdot " + L + " = " + l * t / 2 * L) + " m³."), GS("Volume total ?", L * l * h + l * t / 2 * L, M(L * l * h + l * t / 2 * L) + " m³.")], traps: [TRAP(L * l * h + L * l * t, "Le toit est un prisme à base triangulaire : son volume se divise par 2."), TRAP(L * l * (h + t), "Le toit n'est pas un pavé : son volume = (" + l + " · " + t + " : 2) · " + L + ".")] }); },
() => { const L = R.int(4, 12), l = R.int(3, 6), h = R.pick([0.5, 0.8, 1.2, 1.5, 1.8]); return QV("Un bassin rectangulaire de " + M(L) + " m sur " + M(l) + " m est rempli d'eau sur une hauteur de " + M(dec(h)) + " m. Combien de litres d'eau contient-il ?", fx(L * l * h * 1000), M(L + " \\cdot " + l + " \\cdot " + dec(h) + " = " + dec(fx(L * l * h))) + " m³, soit " + M(nb(fx(L * l * h * 1000))) + " L.", { guide: [GS("Volume d'eau (en m³) ?", fx(L * l * h), M(L + " \\cdot " + l + " \\cdot " + dec(h) + " = " + dec(fx(L * l * h))) + " m³."), GS("En litres (1 m³ = 1000 L) ?", fx(L * l * h * 1000), M(nb(fx(L * l * h * 1000))) + " L.")], traps: [TRAP(fx(L * l * h), "C'est en m³ ; 1 m³ = 1000 L."), TRAP(fx(L * l * h * 100), "1 m³ = 1000 L.")], fig: FIG.box(L + " m", l + " m", decTxt(h) + " m") }); },
] },
{ id: "carres", theme: "no", label: "Carrés parfaits, racines exactes", ex: "\\sqrt{144} = 12", CH: [10], again: [11], codes: "10NO3\\.0[12]",
hint: "Connais les carrés de 1 à 15 par cœur : 121, 144, 169, 196, 225. La racine carrée « défait » le carré.",
lesson: ["Carrés parfaits et racines", "\\(\\sqrt{a}\\) est le nombre positif dont le carré vaut \\(a\\).", "Carrés à connaître : \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\). Cubes : \\(2^3 = 8\\), \\(3^3 = 27\\), \\(4^3 = 64\\), \\(5^3 = 125\\).", ["\\(\\sqrt{144} = 12\\)", "\\(\\sqrt[3]{125} = 5\\)", "\\(\\sqrt{0{,}49} = 0{,}7\\)"], "\\(\\sqrt{9 + 16} = \\sqrt{25} = 5\\), et non \\(3 + 4 = 7\\)."],
g: [
() => { const k = R.int(4, 15); return QV("Calcule : " + M("\\sqrt{" + k * k + "}"), k, M(k + "^2 = " + k * k) + ", donc " + M("\\sqrt{" + k * k + "} = " + k) + "."); },
() => { if (R.rand() < 0.5) { const k = R.pick([2, 3, 4, 5, 10]); return QV("Calcule : " + M("\\sqrt[3]{" + k ** 3 + "}"), k, M(k + "^3 = " + k ** 3) + ", donc " + M("\\sqrt[3]{" + k ** 3 + "} = " + k) + "."); } const k = R.pick([3, 4, 5, 6, 7, 8, 9, 11, 12]); return QV("Calcule : " + M("\\sqrt{" + dec(k * k / 100) + "}"), k / 10, M(dec(k / 10) + "^2 = " + dec(k * k / 100)) + ", donc " + M("\\sqrt{" + dec(k * k / 100) + "} = " + dec(k / 10)) + "."); },
() => { if (R.rand() < 0.5) { const [a, b, c] = R.pick(TRIPLES); return QV("Calcule : " + M("\\sqrt{" + a + "^2 + " + b + "^2}"), c, M("\\sqrt{" + a * a + " + " + b * b + "} = \\sqrt{" + c * c + "} = " + c) + "."); } const a = R.pick([4, 9, 16, 25]), b = R.pick([4, 9, 16, 25, 36, 49]); return QV("Calcule : " + M("\\sqrt{" + a + " \\cdot " + b + "}"), Math.sqrt(a * b), M("\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "} = " + Math.sqrt(a) + " \\cdot " + Math.sqrt(b) + " = " + Math.sqrt(a * b)) + "."); },
] },
{ id: "racenc", theme: "no", label: "Encadrer et comparer des racines", ex: "7 < \\sqrt{50} < 8", CH: [10],  codes: "10NO3\\.0[34]",
hint: "Encadre le nombre sous la racine par deux carrés parfaits consécutifs : 49 < 50 < 64, donc 7 < √50 < 8.",
lesson: ["Encadrer une racine", "La plupart des racines ne tombent pas juste.", "On encadre le nombre sous la racine par deux carrés parfaits consécutifs. Pour comparer une racine et un entier, on compare les carrés.", ["\\(49 < 50 < 64\\), donc \\(7 < \\sqrt{50} < 8\\)", "\\(\\sqrt{50} > 7\\) car \\(50 > 49\\)"], "\\(\\sqrt{50}\\) n'est pas \\(25\\) : la racine n'est pas la moitié."],
g: [
() => { const n = R.int(5, 150), f = Math.floor(Math.sqrt(n)); if (f * f === n) return GEN.racenc(1); return QV("Le nombre " + M("\\sqrt{" + n + "}") + " est compris entre deux entiers consécutifs. Quel est le plus petit des deux ?", f, M(f * f + " < " + n + " < " + (f + 1) ** 2) + ", donc " + M(f + " < \\sqrt{" + n + "} < " + (f + 1)) + "."); },
() => { const k = R.int(3, 12), n = k * k + R.pick([-3, -2, -1, 1, 2, 3]), big = R.rand() < 0.5, rootBigger = n > k * k; return QV("Quel est le plus " + (big ? "grand" : "petit") + " de ces deux nombres : " + M(k) + " ou " + M("\\sqrt{" + n + "}") + " ?", rootBigger === big ? Math.sqrt(n) : k, M(k + " = \\sqrt{" + k * k + "}") + " et " + M(k * k + (rootBigger ? " < " : " > ") + n) + ", donc " + M(k + (rootBigger ? " < " : " > ") + "\\sqrt{" + n + "}") + "."); },
() => { const a = R.int(3, 12); return QV("Combien y a-t-il de nombres entiers " + M("n") + " tels que " + M(a + " < \\sqrt{n} < " + (a + 1)) + " ?", 2 * a, "Il faut " + M(a * a + " < n < " + (a + 1) ** 2) + " : de " + M(a * a + 1) + " à " + M((a + 1) ** 2 - 1) + ", soit " + M(2 * a) + " entiers."); },
] },
{ id: "scicalc", theme: "no", label: "Calculer en notation scientifique", ex: "(2 \\cdot 10^3) \\cdot (4 \\cdot 10^5) = 8 \\cdot 10^8", CH: [10], again: [11],  codes: "10NO3\\.08|11NO1\\.09",
hint: "Multiplie les nombres entre eux et additionne les exposants de 10 (soustrais-les pour une division).",
lesson: ["Calculer en notation scientifique", "On traite séparément les nombres et les puissances de 10.", "\\((a \\cdot 10^m) \\cdot (b \\cdot 10^n) = (a \\cdot b) \\cdot 10^{m+n}\\) ; pour un quotient, \\(10^{m-n}\\). Si le premier facteur n'est plus entre 1 et 10, on le réécrit.", ["\\((2 \\cdot 10^3) \\cdot (4 \\cdot 10^5) = 8 \\cdot 10^8\\)", "\\((4 \\cdot 10^3) \\cdot (5 \\cdot 10^4) = 20 \\cdot 10^7 = 2 \\cdot 10^8\\)"], "\\(20 \\cdot 10^7\\) n'est pas une notation scientifique : il faut \\(2 \\cdot 10^8\\)."],
g: [
() => { const [a, b] = R.pick([[2, 3], [2, 4], [3, 3], [1.5, 2], [2.5, 2], [1.2, 5], [4, 2], [1.5, 4]]), m = R.int(2, 5), n = R.int(2, 5); return { q: "Calcule et donne le résultat en notation scientifique : " + M("(" + sciT(a, m) + ") \\cdot (" + sciT(b, n) + ")"), spec: { kind: "value", value: fx(a * b) * 10 ** (m + n) }, canon: fx(a * b) + "*10^" + (m + n), sol: M(dec(a) + " \\cdot " + dec(b) + " = " + dec(fx(a * b))) + " et " + M("10^{" + m + "} \\cdot 10^{" + n + "} = 10^{" + (m + n) + "}") + " : " + M(sciT(fx(a * b), m + n)) + "." }; },
() => { const [a, b] = R.pick([[8, 2], [9, 3], [6, 4], [7.5, 2.5], [8.4, 2], [9.6, 3], [6, 1.5]]), m = R.int(5, 9), n = R.int(2, 4); return { q: "Calcule et donne le résultat en notation scientifique : " + M("(" + sciT(a, m) + ") : (" + sciT(b, n) + ")"), spec: { kind: "value", value: fx(a / b) * 10 ** (m - n) }, canon: fx(a / b) + "*10^" + (m - n), sol: M(dec(a) + " : " + dec(b) + " = " + dec(fx(a / b))) + " et " + M("10^{" + m + "} : 10^{" + n + "} = 10^{" + (m - n) + "}") + " : " + M(sciT(fx(a / b), m - n)) + "." }; },
() => { const [a, b] = R.pick([[4, 5], [5, 6], [2.5, 8], [6, 7], [8, 5], [4, 7.5], [3, 9]]), m = R.int(2, 5), n = R.int(2, 5), p = fx(a * b); return { q: "Calcule et donne le résultat en notation scientifique : " + M("(" + sciT(a, m) + ") \\cdot (" + sciT(b, n) + ")"), spec: { kind: "value", value: p * 10 ** (m + n) }, canon: fx(p / 10) + "*10^" + (m + n + 1), sol: M(dec(a) + " \\cdot " + dec(b) + " = " + dec(p)) + " : " + M(sciT(p, m + n) + " = " + sciT(fx(p / 10), m + n + 1)) + "." }; },
] },
{ id: "monomes", theme: "fa", label: "Multiplier des monômes", ex: "3x \\cdot 4x = 12x^2", CH: [10], again: [11], codesMATU: "1\\.AL\\.01a", codes: "10FA1\\.08",
hint: "Multiplie les nombres entre eux et les lettres entre elles : x · x = x².",
lesson: ["Multiplier des monômes", "On regroupe les nombres d'un côté, les lettres de l'autre.", "\\(ax^m \\cdot bx^n = (a \\cdot b)\\,x^{m+n}\\). Pour une puissance : \\((ax)^2 = a^2x^2\\).", ["\\(3x \\cdot 4x = 12x^2\\)", "\\(-2x \\cdot 5x^2 = -10x^3\\)", "\\((3x)^2 = 9x^2\\)"], "\\(3x \\cdot 4x = 12x^2\\), alors que \\(3x + 4x = 7x\\)."],
g: [
() => { const a = R.int(2, 9), b = R.int(2, 9); return QX("Calcule : " + M(a + "x \\cdot " + b + "x"), a * b + "x^2", M(a + " \\cdot " + b + " \\cdot x \\cdot x = " + a * b + "x^2")); },
() => { const a = R.int(2, 6), b = R.int(2, 7), n = R.int(2, 3); return QX("Calcule : " + M("-" + a + "x \\cdot " + b + "x^" + n), -a * b + "x^" + (n + 1), M("-" + a + " \\cdot " + b + " = " + -a * b) + " et " + M("x \\cdot x^" + n + " = x^" + (n + 1)) + " : " + M(-a * b + "x^" + (n + 1)) + "."); },
() => { if (R.rand() < 0.5) { const a = R.int(2, 5), b = R.int(2, 5); return QX("Calcule : " + M("(" + a + "x)^2 \\cdot " + b + "x"), a * a * b + "x^3", M("(" + a + "x)^2 = " + a * a + "x^2") + ", puis " + M(a * a + "x^2 \\cdot " + b + "x = " + a * a * b + "x^3") + "."); } const a = R.int(2, 4); return QX("Calcule : " + M("(-" + a + "x)^3"), -(a ** 3) + "x^3", M("(-" + a + ")^3 = " + -(a ** 3)) + " : " + M(-(a ** 3) + "x^3") + "."); },
] },
{ id: "pythfig", theme: "gm", label: "Pythagore dans une figure ou un solide" , ex: "d = \\sqrt{a^2 + b^2 + c^2}", CH: [10], again: [11], MP: [12, "S2"], codesMATU: "1\\.GE\\.03d", codes: "10GM4\\.0[45]|11GM1\\.02",
hint: "Cherche le triangle rectangle caché : diagonale d'un rectangle, hauteur d'un triangle isocèle, diagonale d'un pavé.",
lesson: ["Pythagore dans une figure", "Il faut d'abord trouver le triangle rectangle.", "Diagonale d'un rectangle : \\(d^2 = L^2 + l^2\\). Hauteur d'un triangle isocèle : elle coupe la base en deux. Diagonale d'un pavé : \\(d^2 = a^2 + b^2 + c^2\\).", ["Rectangle 6 × 8 : diagonale 10", "Triangle isocèle de côtés 13, 13, 10 : \\(h = \\sqrt{13^2 - 5^2} = 12\\)"], "Dans le triangle isocèle, on utilise la moitié de la base."],
g: [
() => { const [a, b, c] = R.pick(TRIPLES); return QV("Un rectangle mesure " + M(b) + " cm sur " + M(a) + " cm. Calcule la longueur de sa diagonale (en cm).", c, M("d^2 = " + b + "^2 + " + a + "^2 = " + c * c) + ", donc " + M("d = " + c) + " cm.", { fig: FIG.rectFig(b, a, b + " cm", a + " cm") }); },
() => { const [a, h, c] = R.pick(TRIPLES); return QV("Un triangle isocèle a deux côtés de " + M(c) + " cm et une base de " + M(2 * a) + " cm. Calcule la hauteur relative à la base (en cm).", h, "La hauteur coupe la base en deux segments de " + M(a) + " cm : " + M("h^2 = " + c + "^2 - " + a + "^2 = " + h * h) + ", donc " + M("h = " + h) + " cm.", { fig: GF.isoH(2 * a, c, { lb: 2 * a + " cm", ls: c + " cm", lh: "h = ?" }) }); },
() => { const [a, b, c, d] = R.pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [2, 4, 4, 6], [4, 6, 12, 14]]); return QV("Un pavé droit mesure " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm. Calcule la longueur de sa grande diagonale (d'un sommet au sommet opposé), en cm.", d, M("d^2 = " + a + "^2 + " + b + "^2 + " + c + "^2 = " + d * d) + ", donc " + M("d = " + d) + " cm.", { fig: FIG.box(a + " cm", b + " cm", c + " cm") }); },
] },
{ id: "eqverif", theme: "fa", label: "Vérifier une solution d'équation", ex: "x = 3 \\text{ dans } 2x + 1 = 7", CH: [10], codes: "10FA2\\.01",
hint: "Remplace x par le nombre dans chaque membre : si on obtient la même valeur des deux côtés, c'est une solution.",
lesson: ["Tester une solution", "Une solution rend l'égalité vraie.", "On remplace l'inconnue par le nombre et on calcule chaque membre séparément. Si les deux résultats sont égaux, le nombre est solution.", ["\\(x = 3\\) dans \\(2x + 1 = 7\\) : \\(2 \\cdot 3 + 1 = 7\\) ✓", "\\(x = 2\\) dans \\(3x - 1 = x + 5\\) : \\(5 \\ne 7\\) ✗"], "Calcule les deux membres séparément, sans transformer l'équation."],
g: [
() => { const a = R.int(2, 6), s = R.int(2, 9), b = R.int(1, 9), o = pickN([s - 2, s - 1, s + 1, s + 2, s + 3].filter((v) => v > 0), 2); return QV("Lequel de ces nombres est solution de l'équation " + M(a + "x + " + b + " = " + (a * s + b)) + " ? " + lst(shuffle([s, ...o])), s, M(a + " \\cdot " + s + " + " + b + " = " + (a * s + b)) + " : " + M(s) + " est solution.", { guide: [GS("Le membre de droite vaut " + (a * s + b) + ". Pour que " + M(a + "x + " + b) + " vaille " + (a * s + b) + ", combien doit valoir " + M(a + "x") + " ?", a * s, M((a * s + b) + " - " + b + " = " + a * s) + "."), GS("Donc x = ? (c'est le nombre de la liste qui convient)", s, M(a + " \\cdot " + s + " + " + b + " = " + (a * s + b)) + ".")], traps: [TRAP(o[0], "Remplace x par ce nombre : les deux membres ne sont pas égaux."), TRAP(o[1], "Remplace x par ce nombre : les deux membres ne sont pas égaux.")] }); },
() => { const a = R.int(3, 7), c = R.int(1, a - 1), s = R.int(-5, 6), b = R.int(-9, 9), e = (a - c) * s + b, o = pickN([s - 3, s - 2, s - 1, s + 1, s + 2, s + 3], 3); return QV("Lequel de ces nombres est solution de l'équation " + M(lin(a, b) + " = " + lin(c, e)) + " ? " + lst(shuffle([s, ...o]).map(String)), s, "Pour " + M("x = " + s) + " : les deux membres valent " + M(a * s + b) + ".", { guide: [GS("Pour chaque nombre de la liste, calcule les deux membres. Avec la solution, le membre de gauche " + M(lin(a, b)) + " vaut " + M(a * s + b) + ". Quel nombre donne cette valeur ?", s, "Pour " + M("x = " + s) + " : " + M(a + " \\cdot " + par(s) + (b < 0 ? " - " + -b : " + " + b) + " = " + (a * s + b)) + ", et le membre de droite aussi.")], traps: [TRAP(o[0], "Remplace x par ce nombre dans les deux membres : ils ne sont pas égaux."), TRAP(o[1], "Remplace x par ce nombre dans les deux membres : ils ne sont pas égaux.")] }); },
() => { const p = R.int(1, 5), q = p + R.int(1, 4), o = pickN([p - 1, p + q, q + 1, q + 2, -p, 0].filter((v) => v !== p && v !== q), 2), both = R.rand() < 0.6, ls = shuffle(both ? [p, q, ...o] : [p, ...o, q + 3]).filter((v, i, arr) => arr.indexOf(v) === i), ok = ls.filter((v) => v * v + p * q === (p + q) * v); return QV("Combien de ces nombres sont solutions de l'équation " + M("x^2 + " + p * q + " = " + (p + q) + "x") + " ? " + lst(ls.map(String)), ok.length, "Solution" + (ok.length > 1 ? "s" : "") + " : " + ok.join(" et ") + " (par exemple " + M(ok[0] + "^2 + " + p * q + " = " + (ok[0] * ok[0] + p * q) + " = " + (p + q) + " \\cdot " + ok[0]) + "), donc " + ok.length + " nombre" + (ok.length > 1 ? "s" : "") + " de la liste.", { traps: [ok.length === 2 ? TRAP(1, "Une équation du 2e degré peut avoir deux solutions : teste chacun des nombres.") : TRAP(2, "Teste chaque nombre en remplaçant x : un seul rend les deux membres égaux.")], guide: [GS("Teste chaque nombre : " + M("x^2 + " + p * q) + " doit être égal à " + M((p + q) + "x") + ". Pour " + M("x = " + p) + ", combien vaut " + M("x^2 + " + p * q) + " ?", p * p + p * q, M(p * p + p * q + " = " + (p + q) + " \\cdot " + p) + " : " + p + " est solution."), GS("Combien de nombres de la liste sont solutions ?", ok.length, "Solutions : " + ok.join(" et ") + ".")] }); },
] },
{ id: "pctvar", theme: "fa", label: "Augmentation et diminution en pourcentage", ex: "80 \\xrightarrow{+25\\,\\%} 100", CH: [10], again: [11], MP: [12, "S1"], codes: "10FA3\\.0[23]",
hint: "Augmenter de t % revient à multiplier par (1 + t/100) ; diminuer de t %, par (1 − t/100).",
lesson: ["Variations en pourcentage", "Un pourcentage de variation se calcule sur la valeur de départ.", "\\(+t\\,\\%\\) : multiplier par \\(1 + \\frac{t}{100}\\). \\(-t\\,\\%\\) : multiplier par \\(1 - \\frac{t}{100}\\). Pourcentage de variation : \\(\\frac{\\text{arrivée} - \\text{départ}}{\\text{départ}}\\).", ["\\(80\\) CHF \\(+25\\,\\%\\) : \\(80 \\cdot 1{,}25 = 100\\) CHF", "De 80 à 100 : \\(\\frac{20}{80} = 25\\,\\%\\)"], "Après \\(+25\\,\\%\\) puis \\(-25\\,\\%\\), on ne retrouve pas le prix de départ."],
g: [
() => { const t = R.pick([10, 20, 25, 30, 50, 5, 15]), p = 20 * R.int(2, 15); return QV("Un article coûte " + M(p) + " CHF. Son prix augmente de " + M(t + "\\,\\%") + ". Quel est le nouveau prix (en CHF) ?", fx(p * (1 + t / 100)), "Augmentation : " + M(dec(fx(p * t / 100))) + " CHF. Nouveau prix : " + M(p + " \\cdot " + dec(1 + t / 100) + " = " + dec(fx(p * (1 + t / 100)))) + " CHF."); },
() => { const t = R.pick([10, 15, 20, 25, 30, 40, 35]), p = 20 * R.int(2, 15); return QV("Un article à " + M(p) + " CHF est soldé avec une réduction de " + M(t + "\\,\\%") + ". Combien le paie-t-on (en CHF) ?", fx(p * (1 - t / 100)), "Réduction : " + M(dec(fx(p * t / 100))) + " CHF. Prix soldé : " + M(p + " \\cdot " + dec(1 - t / 100) + " = " + dec(fx(p * (1 - t / 100)))) + " CHF."); },
() => { const t = R.pick([10, 20, 25, 50, 60]), p = 20 * R.int(2, 12), np = fx(p * (1 + t / 100)); if (R.rand() < 0.5) return QV("Après une augmentation de " + M(t + "\\,\\%") + ", un article coûte " + M(dec(np)) + " CHF. Quel était son prix avant l'augmentation (en CHF) ?", p, "Le prix a été multiplié par " + M(dec(1 + t / 100)) + " : " + M(dec(np) + " : " + dec(1 + t / 100) + " = " + p) + " CHF."); return QV("Le prix d'un article passe de " + M(p) + " CHF à " + M(dec(np)) + " CHF. De quel pourcentage a-t-il augmenté (donne seulement le nombre) ?", t, M("\\frac{" + dec(np) + " - " + p + "}{" + p + "} = " + dec(t / 100) + " = " + t + "\\,\\%") + "."); },
] },
{ id: "pente", theme: "fa", label: "Pente en pourcentage", ex: "\\text{pente} = \\frac{\\text{dénivelé}}{\\text{distance horizontale}}", CH: [10], codes: "10FA3\\.04",
hint: "Pente = dénivelé ÷ distance horizontale. Une pente de 8 % : on monte de 8 m pour 100 m à l'horizontale.",
lesson: ["La pente", "La pente mesure l'inclinaison d'une route.", "Pente \\(= \\frac{\\text{dénivelé}}{\\text{distance horizontale}}\\), souvent en pourcentage. \\(8\\,\\%\\) : 8 m de montée pour 100 m à l'horizontale.", ["12 m de dénivelé sur 200 m : \\(\\frac{12}{200} = 6\\,\\%\\)", "Pente de \\(8\\,\\%\\) sur 250 m : \\(0{,}08 \\cdot 250 = 20\\) m"], "Les deux longueurs doivent être dans la même unité."],
g: [
() => { const t = R.int(3, 15), d = 100 * R.int(2, 8); return QV("Une route monte de " + M(t * d / 100) + " m pour une distance horizontale de " + M(d) + " m. Quelle est sa pente, en pour cent (donne seulement le nombre) ?", t, M("\\frac{" + t * d / 100 + "}{" + d + "} = " + dec(t / 100) + " = " + t + "\\,\\%") + ".", { guide: [GS("Rapport montée : distance horizontale " + M(t * d / 100 + " : " + d) + " = ? (nombre décimal)", t / 100, M(dec(t / 100)) + "."), GS("En pour cent (· 100) ?", t, M(t + "\\,\\%") + ".")], traps: [TRAP(t / 100, "Une pente en pour cent : on multiplie le rapport par 100."), TRAP(Math.round((t * d) / 100), "C'est la montée ; la pente = montée ÷ distance horizontale.")] }); },
() => { const t = R.int(4, 18), d = 50 * R.int(3, 12); return QV("Une route a une pente de " + M(t + "\\,\\%") + ". De combien de mètres monte-t-on pour une distance horizontale de " + M(d) + " m ?", t * d / 100, M(dec(t / 100) + " \\cdot " + d + " = " + dec(t * d / 100)) + " m.", { guide: [GS("Pente " + t + " % en nombre décimal ?", t / 100, M(dec(t / 100)) + "."), GS("Montée = pente · distance : " + M(dec(t / 100) + " \\cdot " + d) + " = ?", t * d / 100, M(dec(t * d / 100)) + " m.")], traps: [TRAP(t * d, "La pente " + t + " % = " + dec(t / 100) + " : on multiplie par " + dec(t / 100) + ", pas par " + t + "."), TRAP(d / t, "Montée = pente · distance horizontale.")] }); },
() => { const t = R.pick([4, 5, 6, 8, 10, 12]), h = R.pick([0.3, 0.6, 0.9, 1.2, 1.5, 2.4, 3]); return QV("Une rampe d'accès doit avoir une pente de " + M(t + "\\,\\%") + ". Elle doit permettre de monter de " + M(dec(h)) + " m. Quelle doit être sa longueur horizontale (en m) ?", fx(h / (t / 100)), M("\\frac{" + dec(h) + "}{d} = " + dec(t / 100)) + ", donc " + M("d = " + dec(h) + " : " + dec(t / 100) + " = " + dec(fx(h / (t / 100)))) + " m.", { guide: [GS("Pente " + t + " % en nombre décimal ?", t / 100, M(dec(t / 100)) + "."), GS("Distance = montée ÷ pente : " + M(dec(h) + " : " + dec(t / 100)) + " = ?", fx(h / (t / 100)), M(dec(fx(h / (t / 100)))) + " m.")], traps: [TRAP(fx(h * (t / 100)), "Distance = montée ÷ pente."), TRAP(fx(h / t), "La pente " + t + " % = " + dec(t / 100) + ".")] }); },
] },
{ id: "repere", theme: "fa", label: "Se repérer dans le plan", ex: "A(-3 \\, ; 2)", CH: [10], again: [11], codes: "9NO5\\.01|10FA4\\.01|11FA5\\.01",
hint: "Coordonnées (x ; y) : d'abord l'abscisse (horizontale), puis l'ordonnée (verticale).",
lesson: ["Coordonnées d'un point", "Un point du plan est repéré par deux nombres.", "\\(A(x \\, ; y)\\) : \\(x\\) est l'abscisse (on se déplace horizontalement), \\(y\\) l'ordonnée (verticalement). L'origine est \\(O(0 \\, ; 0)\\).", ["\\(A(-3 \\, ; 2)\\) : 3 à gauche, 2 en haut", "Un point de l'axe des abscisses a pour ordonnée 0"], "\\((2 \\, ; 5)\\) et \\((5 \\, ; 2)\\) ne sont pas le même point."],
g: [
() => { const x = R.nz(-5, 5), y = R.nz(-4, 4); return { q: "Lis les coordonnées du point " + M("A") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "Abscisse " + M(x) + ", ordonnée " + M(y) + " : " + M("A(" + x + " \\, ; " + y + ")") + ".", fig: FIG.plot([], [[x, y, "A"]], { numbers: true, yr: [-5, 5] }) }; },
() => { const x = R.nz(-9, 9), y = R.nz(-9, 9), ax = R.rand() < 0.5; if (Math.abs(x) === Math.abs(y)) return GEN.repere(2); return QV("À quelle distance de l'axe des " + (ax ? "abscisses" : "ordonnées") + " le point " + M("M(" + x + " \\, ; " + y + ")") + " se trouve-t-il ?", Math.abs(ax ? y : x), "La distance à l'axe des " + (ax ? "abscisses est la valeur absolue de l'ordonnée" : "ordonnées est la valeur absolue de l'abscisse") + " : " + M(Math.abs(ax ? y : x)) + "."); },
() => { const x1 = R.int(-6, 0), y1 = R.int(-5, 0), w = R.int(2, 7), h = R.int(2, 6); return { q: M("ABCD") + " est un rectangle dont les côtés sont parallèles aux axes, avec " + M("A(" + x1 + " \\, ; " + y1 + ")") + ", " + M("B(" + (x1 + w) + " \\, ; " + y1 + ")") + " et " + M("C(" + (x1 + w) + " \\, ; " + (y1 + h) + ")") + ". Quelles sont les coordonnées de " + M("D") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [x1, y1 + h] }, sol: M("D") + " a la même abscisse que " + M("A") + " et la même ordonnée que " + M("C") + " : " + M("D(" + x1 + " \\, ; " + (y1 + h) + ")") + "." }; },
] },
{ id: "tabval", theme: "fa", label: "Tableau de valeurs d'une fonction", ex: "f(x) = 2x^2 : \\; f(-3) = 18", CH: [10], again: [11], codesMATU: "1\\.FO\\.02b", codes: "10FA4\\.0[24]|11FA5\\.0[24]",
hint: "Remplace x par le nombre, entre parenthèses s'il est négatif : (−3)² = 9.",
lesson: ["Tableau de valeurs", "À chaque valeur de \\(x\\), la fonction associe une valeur.", "On remplace \\(x\\) par le nombre choisi, en mettant des parenthèses autour d'un nombre négatif, puis on calcule en respectant les priorités.", ["\\(f(x) = 3x - 2\\) : \\(f(4) = 10\\)", "\\(f(x) = 2x^2\\) : \\(f(-3) = 2 \\cdot 9 = 18\\)"], "\\(-3^2 = -9\\), mais \\((-3)^2 = 9\\)."],
g: [
() => { const a = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), b = R.nz(-9, 9), x = R.int(-4, 6); return QV("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule " + M("f(" + x + ")") + ".", a * x + b, M(a + " \\cdot " + par(x) + sg(b) + " = " + (a * x + b)) + "."); },
() => { const a = R.pick([-3, -2, -1, 2, 3, 4, 0.5]), x = R.int(-5, -2); return QV("Soit " + M("f(x) = " + (a === -1 ? "-" : dec(a)) + "x^2") + ". Calcule " + M("f(" + x + ")") + ".", a * x * x, M((a === -1 ? "-" : dec(a) + " \\cdot ") + "(" + x + ")^2 = " + (a === -1 ? "-" : dec(a) + " \\cdot ") + x * x + " = " + dec(a * x * x)) + "."); },
() => { const t = R.int(0, 2), x = R.int(-4, -2); if (t === 0) { const a = R.pick([12, 24, 36, 60]) ; const xx = R.pick([-6, -4, -3, -2]); return QV("Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Calcule " + M("f(" + xx + ")") + ".", a / xx, M("\\frac{" + a + "}{" + xx + "} = " + a / xx) + "."); } if (t === 1) { const k = R.pick([1, -1, 2]), m = R.nz(-5, 5), v = k * x ** 3 + m * x; return QV("Soit " + M("f(x) = " + poly([k, 0, m, 0])) + ". Calcule " + M("f(" + x + ")") + ".", v, M((k === 1 ? "" : k === -1 ? "-" : k + " \\cdot ") + "(" + x + ")^3" + (m < 0 ? " - " + -m : " + " + m) + " \\cdot (" + x + ") = " + (k * x ** 3) + (m * x < 0 ? " - " + -(m * x) : " + " + m * x) + " = " + v) + "."); } const a = R.int(1, 3), b = R.nz(-5, 5), c = R.nz(-6, 6); return QV("Soit " + M("f(x) = " + poly([a, b, c])) + ". Calcule " + M("f(" + x + ")") + ".", a * x * x + b * x + c, M((a === 1 ? "" : a + " \\cdot ") + "(" + x + ")^2 " + sg(b).trim() + " \\cdot (" + x + ")" + sg(c) + " = " + a * x * x + sg(b * x) + sg(c) + " = " + (a * x * x + b * x + c)) + "."); },
] },
{ id: "rotation", theme: "es", label: "Rotations", ex: "\\text{quart de tour} = 90°", CH: [10], codes: "10ES3\\.02",
hint: "Une rotation est définie par son centre, son angle et son sens. Un tour complet : 360°.",
lesson: ["Rotations", "Une rotation fait tourner une figure autour d'un point.", "Elle est définie par un centre, un angle et un sens. Les distances au centre sont conservées. Quart de tour : \\(90°\\) ; demi-tour : \\(180°\\) (symétrie centrale).", ["La grande aiguille passe du 12 au 4 : \\(4 \\cdot 30° = 120°\\)", "Hexagone régulier : rotation de \\(60°\\) d'un sommet au suivant"], "Sur une horloge, d'un nombre au suivant : \\(360° : 12 = 30°\\)."],
g: [
() => { const k = R.int(1, 11); return QV("La grande aiguille d'une horloge passe du 12 au " + k + ". De quel angle a-t-elle tourné (en degrés) ?", 30 * k, "D'un nombre au suivant : " + M("360° : 12 = 30°") + ". Donc " + M(k + " \\cdot 30° = " + 30 * k + "°") + ".", { guide: [GS("D'un nombre au suivant : " + M("360° : 12") + " = ?", 30, "30°."), GS("Du 12 au " + k + " : " + M(k + " \\cdot 30°") + " = ?", 30 * k, M(30 * k + "°") + ".")], traps: [TRAP(6 * k, "6° par minute ; d'un nombre au suivant (5 minutes), c'est 30°."), TRAP(360 / k, "D'un nombre au suivant : 360° : 12 = 30°.")], fig: GF.clock(k) }); },
() => { const n = R.pick([3, 4, 5, 6, 8, 9, 10, 12]); return QV("Un polygone régulier à " + M(n) + " côtés a pour centre " + M("O") + ". Quel est l'angle de la rotation de centre " + M("O") + " qui envoie chaque sommet sur le suivant (en degrés) ?", 360 / n, M("360° : " + n + " = " + 360 / n + "°") + ".", { guide: [GS("Après " + n + " rotations, on a fait un tour complet. Un tour = ? degrés", 360, "360°."), GS("Angle : " + M("360 : " + n) + " = ?", 360 / n, M(360 / n + "°") + ".")], traps: [TRAP(180 - 360 / n, "C'est l'angle intérieur ; la rotation fait 360° : " + n + "."), TRAP(180 / n, "Un tour complet mesure 360°.")], fig: FIG.regPoly(n, "") }); },
() => { const x = R.nz(-6, 6), y = R.nz(-6, 6), half = R.rand() < 0.35; if (x === y) return GEN.rotation(3); return { fig: FIG.plot([], [[0, 0, "O"], [x, y, "A"]], { numbers: true, xr: [-7, 7], yr: [-7, 7] }), guide: [GS(half ? "Un demi-tour change le signe de x : nouvelle abscisse ?" : "Un quart de tour envoie (x ; y) sur (−y ; x) : nouvelle abscisse −y ?", half ? -x : -y, M(half ? -x : -y) + "."), GS(half ? "Et le signe de y : nouvelle ordonnée ?" : "Nouvelle ordonnée x ?", half ? -y : x, M(half ? -y : x) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: half ? [-x, -y] : [-y, x] }, sol: M("A'(" + (half ? -x : -y) + " \\, ; " + (half ? -y : x) + ")") + "." }], q: "Par la rotation de centre " + M("O(0 \\, ; 0)") + " et d'angle " + M(half ? "180°" : "90°") + (half ? "" : " dans le sens inverse des aiguilles d'une montre") + ", quelle est l'image du point " + M("A(" + x + " \\, ; " + y + ")") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: half ? [-x, -y] : [-y, x] }, sol: half ? "Un demi-tour change les deux signes : " + M("A'(" + -x + " \\, ; " + -y + ")") + "." : "Un quart de tour envoie " + M("(x \\, ; y)") + " sur " + M("(-y \\, ; x)") + " : " + M("A'(" + -y + " \\, ; " + x + ")") + "." }; },
] },
);


FINE.push(
{ id: "pythrec", theme: "gm", label: "Réciproque de Pythagore", ex: "5^2 + 12^2 = 13^2", CH: [11], MP: [12, "S2"], codesMATU: "1\\.GE\\.03d", codes: "11GM1\\.0[34]",
hint: "Compare le carré du plus grand côté avec la somme des carrés des deux autres.",
lesson: ["Le triangle est-il rectangle ?", "Pythagore fonctionne aussi dans l'autre sens.", "Si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle (réciproque). Sinon, il ne l'est pas (contraposée).", ["5, 12, 13 : \\(25 + 144 = 169\\) ✓ rectangle", "5, 7, 9 : \\(25 + 49 = 74 \\ne 81\\) ✗"], "C'est toujours le plus grand côté qu'on teste comme hypoténuse."],
g: [
() => { const [a, b, c] = R.pick(TRIPLES), s = shuffle([a, b, c]); return QV("Un triangle a pour côtés " + M(s[0]) + " cm, " + M(s[1]) + " cm et " + M(s[2]) + " cm. Pour savoir s'il est rectangle, calcule la somme des carrés des deux plus petits côtés.", a * a + b * b, "Les deux plus petits côtés : " + M(a) + " et " + M(b) + " cm ; " + M(a + "^2 + " + b + "^2 = " + (a * a + b * b)) + ", égal à " + M(c + "^2") + " : le triangle est rectangle (" + M(a + "^2 + " + b + "^2 = " + c + "^2") + ")."); },
() => { const ts = pickN(TRIPLES, 4).map((t) => (R.rand() < 0.5 ? t : [t[0], t[1], t[2] + R.pick([-1, 1])])), ok = ts.filter((t) => t[0] ** 2 + t[1] ** 2 === t[2] ** 2); return QV("Combien de ces triangles sont rectangles ? Côtés (en cm) : " + ts.map((t) => "(" + t.join(" ; ") + ")").join(", "), ok.length, ok.length ? "Rectangles : " + ok.map((t) => "(" + t.join(" ; ") + ")").join(", ") + ". Pour les autres, " + M("a^2 + b^2 \\ne c^2") + "." : "Aucun : pour chacun, " + M("a^2 + b^2 \\ne c^2") + "."); },
() => { const [a, b, c] = R.pick(TRIPLES.slice(0, 6)), x = c + R.pick([1, 2]); return QV("Un triangle a pour côtés " + M(a) + " cm, " + M(b) + " cm et " + M(x) + " cm. De combien " + M(x + "^2") + " dépasse-t-il " + M(a + "^2 + " + b + "^2") + " ? (S'il le dépasse, le triangle n'est pas rectangle.)", x * x - a * a - b * b, M(x + "^2 = " + x * x) + " et " + M(a + "^2 + " + b + "^2 = " + (a * a + b * b)) + " : écart " + M(x * x - a * a - b * b) + ". Le triangle n'est pas rectangle (contraposée)."); },
] },
{ id: "airepyr", theme: "gm", label: "Aire d'une pyramide, apothème", ex: "A_{\\text{lat}} = 4 \\cdot \\frac{c \\cdot a}{2}", CH: [11], codes: "11GM2\\.03",
hint: "Les faces latérales sont des triangles de base c et de hauteur l'apothème a. L'apothème se calcule avec Pythagore.",
lesson: ["Aire d'une pyramide régulière", "Les faces latérales sont des triangles isocèles identiques.", "Base carrée de côté \\(c\\), apothème \\(a\\) : aire latérale \\(4 \\cdot \\frac{c \\cdot a}{2} = 2ca\\). Aire totale : \\(c^2 + 2ca\\). Apothème : \\(a^2 = h^2 + \\left(\\frac{c}{2}\\right)^2\\).", ["\\(c = 6\\), \\(a = 5\\) : aire latérale \\(60\\), totale \\(96\\)", "\\(c = 6\\), \\(h = 4\\) : \\(a = \\sqrt{16 + 9} = 5\\)"], "L'apothème n'est ni la hauteur de la pyramide, ni l'arête latérale."],
g: [
() => { const c = R.int(4, 12), a = R.int(5, 13); return QV("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et un apothème de " + M(a) + " cm. Calcule son aire latérale (en cm²).", 2 * c * a, "Quatre triangles : " + M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + 2 * c * a) + " cm².", { fig: FIG.pyramid(c + " cm", "") }); },
() => { const c = R.int(4, 12), a = R.int(5, 13); return QV("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et un apothème de " + M(a) + " cm. Calcule son aire totale (en cm²).", c * c + 2 * c * a, "Base : " + M(c * c) + " cm². Faces : " + M(2 * c * a) + " cm². Total : " + M(c * c + 2 * c * a) + " cm².", { fig: FIG.pyramid(c + " cm", "") }); },
() => { const [c, h, a] = R.pick([[6, 4, 5], [10, 12, 13], [16, 6, 10], [12, 8, 10], [18, 12, 15], [24, 5, 13], [8, 3, 5], [16, 15, 17]]); return QV("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et une hauteur de " + M(h) + " cm. Calcule son aire latérale (en cm²).", 2 * c * a, "Apothème : " + M("a = \\sqrt{" + h + "^2 + " + c / 2 + "^2} = " + a) + " cm. Aire latérale : " + M("2 \\cdot " + c + " \\cdot " + a + " = " + 2 * c * a) + " cm².", { fig: FIG.pyramid(c + " cm", "h = " + h) }); },
] },
{ id: "volcomp", theme: "gm", label: "Volume d'un solide composé", ex: "V = V_{\\text{cylindre}} + V_{\\text{cône}}", CH: [11], codes: "11GM2\\.06",
hint: "Calcule chaque volume séparément, garde π en facteur, puis additionne.",
lesson: ["Solides composés", "On additionne les volumes des solides simples.", "Cylindre : \\(\\pi r^2 h\\). Cône : \\(\\frac{1}{3}\\pi r^2 h\\). Boule : \\(\\frac{4}{3}\\pi r^3\\) (demi-boule : \\(\\frac{2}{3}\\pi r^3\\)). Pyramide : \\(\\frac{1}{3} A_{\\text{base}} \\cdot h\\).", ["Cylindre (\\(r = 3\\), \\(h = 5\\)) + cône (\\(h = 4\\)) : \\(45\\pi + 12\\pi = 57\\pi\\)", "Cube d'arête 6 + pyramide de hauteur 4 : \\(216 + 48 = 264\\)"], "Garde \\(\\pi\\) en facteur jusqu'au bout : on n'arrondit qu'à la fin."],
g: [
() => { const r = R.int(2, 6), h = R.int(3, 9), k = 3 * R.int(1, 3), v = r * r * h + r * r * k / 3; return { fig: GF.profile("cone", 2 * r, h, k, { r: "r = " + r, h1: h + " cm", h2: k + " cm" }), q: "Un solide est formé d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm, surmonté d'un cône de même base et de hauteur " + M(k) + " cm. Calcule son volume exact (avec π), en cm³.", spec: { kind: "value", value: v * Math.PI }, canon: v + "π", sol: "Cylindre : " + M(r * r * h + "\\pi") + ". Cône : " + M("\\frac{1}{3} \\cdot " + r * r * k + "\\pi = " + r * r * k / 3 + "\\pi") + ". Total : " + M(v + "\\pi") + " cm³." }; },
() => { const a = R.int(3, 9), h = 3 * R.int(1, 4), v = a ** 3 + a * a * h / 3; return QV("Un solide est formé d'un cube d'arête " + M(a) + " cm, surmonté d'une pyramide de même base et de hauteur " + M(h) + " cm. Calcule son volume (en cm³).", v, "Cube : " + M(a ** 3) + ". Pyramide : " + M("\\frac{1}{3} \\cdot " + a * a + " \\cdot " + h + " = " + a * a * h / 3) + ". Total : " + M(v) + " cm³.", { fig: GF.profile("pyr", a, a, h, { a: a + " cm", h1: a + " cm", h2: h + " cm" }) }); },
() => { const r = 3 * R.int(1, 3), h = R.int(4, 12), v = r * r * h + 2 * r ** 3 / 3; return { fig: GF.profile("dome", 2 * r, h, 0, { r: "r = " + r, h1: h + " m" }), q: "Un silo est formé d'un cylindre de rayon " + M(r) + " m et de hauteur " + M(h) + " m, surmonté d'une demi-boule de même rayon. Calcule son volume exact (avec π), en m³.", spec: { kind: "value", value: v * Math.PI }, canon: v + "π", sol: "Cylindre : " + M(r * r * h + "\\pi") + ". Demi-boule : " + M("\\frac{2}{3}\\pi \\cdot " + r + "^3 = " + 2 * r ** 3 / 3 + "\\pi") + ". Total : " + M(v + "\\pi") + " m³." }; },
] },
{ id: "volmanq", theme: "gm", label: "Retrouver une dimension d'un solide", ex: "h = \\frac{V}{\\pi r^2}", CH: [11], codes: "11GM2\\.07",
hint: "Écris la formule du volume, remplace les valeurs connues et isole la dimension cherchée.",
lesson: ["Isoler une dimension", "Une formule de volume est une équation.", "On remplace ce qu'on connaît, puis on isole l'inconnue. Cylindre : \\(h = \\frac{V}{\\pi r^2}\\). Cône : \\(h = \\frac{3V}{\\pi r^2}\\).", ["Pavé de volume 120 et de base 5 × 4 : \\(h = 6\\)", "Cylindre \\(V = 45\\pi\\), \\(r = 3\\) : \\(h = \\frac{45}{9} = 5\\)"], "Pour un cône ou une pyramide, n'oublie pas de multiplier d'abord par 3."],
g: [
() => { const a = R.int(3, 9), b = R.int(2, 8), h = R.int(2, 9); if (h === a || h === b || a === b) return GEN.volmanq(1); return QV("Un pavé droit a un volume de " + M(a * b * h) + " cm³ et une base de " + M(a) + " cm sur " + M(b) + " cm. Quelle est sa hauteur (en cm) ?", h, M(a * b * h + " : (" + a + " \\cdot " + b + ") = " + h) + " cm.", { fig: FIG.box(a + " cm", b + " cm", "?") }); },
() => { const r = R.int(2, 7), h = R.int(2, 12); return QV("Un cylindre de rayon " + M(r) + " cm a un volume de " + M(r * r * h + "\\pi") + " cm³. Quelle est sa hauteur (en cm) ?", h, M("\\pi \\cdot " + r + "^2 \\cdot h = " + r * r * h + "\\pi") + ", donc " + M("h = " + r * r * h + " : " + r * r + " = " + h) + " cm.", { fig: FIG.cylinder("r = " + r, "h = ?") }); },
() => { const r = R.int(2, 6), h = 3 * R.int(1, 4); return QV("Un cône de hauteur " + M(h) + " cm a un volume de " + M(r * r * h / 3 + "\\pi") + " cm³. Quel est le rayon de sa base (en cm) ?", r, M("\\frac{1}{3}\\pi r^2 \\cdot " + h + " = " + r * r * h / 3 + "\\pi") + ", donc " + M("r^2 = " + r * r) + " et " + M("r = " + r) + " cm.", { fig: FIG.cone("r = ?", "h = " + h) }); },
] },
{ id: "ucomp", theme: "fa", label: "Convertir des unités composées", ex: "72\\ \\text{km/h} = 20\\ \\text{m/s}", CH: [11], codes: "11FA1\\.01",
hint: "km/h → m/s : divise par 3,6. m/s → km/h : multiplie par 3,6. g/cm³ → kg/m³ : multiplie par 1000.",
lesson: ["Unités composées", "On convertit chaque unité séparément.", "\\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\) (car \\(3600\\ \\text{s} = 1\\ \\text{h}\\) et \\(1000\\ \\text{m} = 1\\ \\text{km}\\)). \\(1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3\\).", ["\\(72\\ \\text{km/h} = 72 : 3{,}6 = 20\\ \\text{m/s}\\)", "\\(2{,}7\\ \\text{g/cm}^3 = 2700\\ \\text{kg/m}^3\\)"], "Une vitesse en m/s est un nombre plus petit qu'en km/h."],
g: [
() => { const v = R.pick([5, 10, 15, 20, 25, 30, 35, 40]); return QV("Convertis " + M(fx(v * 3.6) + tu("km/h")) + " en m/s.", v, M(fx(v * 3.6) + " : 3{,}6 = " + v) + " m/s."); },
() => { const v = R.pick([2, 3, 4, 6, 7, 8, 12, 14, 16, 18, 22]); return QV("Convertis " + M(v + tu("m/s")) + " en km/h.", fx(v * 3.6), M(v + " \\cdot 3{,}6 = " + dec(fx(v * 3.6))) + " km/h."); },
() => { if (R.rand() < 0.5) { const v = R.pick([0.8, 0.92, 1.2, 2.7, 7.8, 8.9, 11.3, 19.3]); return QV("Convertis " + M(dec(v) + tu("g/cm^3")) + " en " + M("\\text{kg/m}^3") + ".", fx(v * 1000), M("1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3") + " : " + M(nb(fx(v * 1000))) + ".", { plain: true }); } const v = 50 * R.int(1, 12); return QV("Un robinet a un débit de " + M(v) + " L/min. Convertis ce débit en m³/h.", fx(v * 0.06), "En une heure : " + M(v + " \\cdot 60 = " + nb(v * 60)) + " L, soit " + M(dec(fx(v * 0.06))) + " m³."); },
] },
{ id: "parenth", theme: "fa", label: "Supprimer des parenthèses", ex: "x - (3 - 2x) = 3x - 3", CH: [11], MP: [12, "S1"], codesMATU: "1\\.AL\\.01b", codes: "11FA2\\.0[5678]",
hint: "Devant une parenthèse, un signe + ne change rien ; un signe − change tous les signes à l'intérieur.",
lesson: ["Supprimer des parenthèses", "Le signe devant la parenthèse décide.", "Précédée de \\(+\\) : on recopie. Précédée de \\(-\\) : on change le signe de chaque terme. Ensuite, on réduit.", ["\\(5 + (2x - 3) = 2x + 2\\)", "\\(x - (3 - 2x) = x - 3 + 2x = 3x - 3\\)"], "\\(-(3 - 2x) = -3 + 2x\\) : le signe de chaque terme change, pas seulement le premier."],
g: [
() => { const a = R.int(2, 9), b = R.nz(-9, 9), c = R.int(1, 8), e = R.nz(-9, 9); return QX("Supprime les parenthèses et réduis : " + M("(" + lin(a, b) + ") - (" + lin(c, e) + ")"), pex([a - c, b - e]), M(lin(a, b) + " " + sg(-c).trim() + "x" + sg(-e) + " = " + poly([a - c, b - e])), { form: "expanded" }); },
() => { const a = R.int(2, 9), b = R.int(1, 8), c = R.int(1, 9), e = R.int(2, 6), f = R.int(1, 9); return QX("Supprime les parenthèses et réduis : " + M(a + "x - (" + b + "x - " + c + ") + (-" + e + "x + " + f + ")"), pex([a - b - e, c + f]), M(a + "x - " + b + "x + " + c + " - " + e + "x + " + f + " = " + poly([a - b - e, c + f])), { form: "expanded" }); },
() => { const a = R.int(2, 5), b = R.int(1, 9), c = R.int(1, 4), e = R.int(1, 9), f = R.int(1, 9); return QX("Supprime les parenthèses et réduis : " + M("(" + poly([a, -b, 0]) + ") - (" + poly([c, -e, f]) + ")"), pex([a - c, -b + e, -f]), M(poly([a, -b, 0]) + " - " + (c === 1 ? "" : c) + "x^2 + " + e + "x - " + f + " = " + poly([a - c, e - b, -f])), { form: "expanded" }); },
] },
{ id: "eqfrac", theme: "fa", label: "Équations avec parenthèses ou fractions", ex: "\\frac{x}{2} + \\frac{x}{3} = 5", CH: [10], again: [11], MP: [12, "S1"], codesMATU: "1\\.AL\\.04b", codes: "10FA2\\.04|11FA3\\.02",
hint: "Développe les parenthèses ; pour des fractions, multiplie les deux membres par le dénominateur commun.",
lesson: ["Parenthèses et fractions", "On se ramène à une équation simple.", "Parenthèses : on développe (ou on divise si c'est possible). Fractions : on multiplie les deux membres par un dénominateur commun pour les faire disparaître.", ["\\(3(x + 2) = 21 \\iff x + 2 = 7 \\iff x = 5\\)", "\\(\\frac{x}{2} + \\frac{x}{3} = 5 \\iff 3x + 2x = 30 \\iff x = 6\\)"], "Quand on multiplie par le dénominateur commun, on multiplie tous les termes, y compris ceux sans fraction."],
g: [
() => { const a = R.int(2, 7), b = R.nz(-8, 8), s = R.int(-6, 9); return QV("Résous : " + M(a + "(x" + sg(b) + ") = " + a * (s + b)), s, M("x" + sg(b) + " = " + (s + b)) + ", donc " + M("x = " + s) + "."); },
() => { const a = R.int(2, 7), b = R.int(1, 9), s = a * R.nz(-4, 6); if (R.rand() < 0.5) return QV("Résous : " + M("\\frac{x}{" + a + "} + " + b + " = " + (s / a + b)), s, M("\\frac{x}{" + a + "} = " + s / a) + ", donc " + M("x = " + s) + "."); const c = R.int(1, 6), t = a * c - b; return QV("Résous : " + M("\\frac{x + " + b + "}{" + a + "} = " + c), t, M("x + " + b + " = " + a * c) + ", donc " + M("x = " + t) + "."); },
() => { if (R.rand() < 0.5) { const [a, b] = R.pick([[2, 3], [2, 5], [3, 4], [4, 6], [3, 6], [2, 4]]), l = a * b / gcd(a, b), s = l * R.int(1, 4); return QV("Résous : " + M("\\frac{x}{" + a + "} + \\frac{x}{" + b + "} = " + (s / a + s / b)), s, "On multiplie par " + M(l) + " : " + M(l / a + "x + " + l / b + "x = " + l * (s / a + s / b)) + ", donc " + M("x = " + s) + "."); } const a = R.int(4, 7), b = R.int(1, 5), c = R.int(2, a - 1), e = R.int(1, 5), s = R.int(-5, 7); return QV("Résous : " + M(a + "(x - " + b + ") - " + c + "(x + " + e + ") = " + (a * (s - b) - c * (s + e))), s, "On développe : " + M(poly([a - c, -a * b - c * e]) + " = " + (a * (s - b) - c * (s + e))) + ", donc " + M("x = " + s) + "."); },
] },
{ id: "eq2fact", theme: "fa", label: "Équations du 2e degré par factorisation", ex: "x^2 - 5x = 0 \\iff x(x - 5) = 0", CH: [11], MP: [12, "S1"], codesMATU: "1\\.AL\\.05a", codes: "11FA3\\.06",
hint: "Ramène tout à gauche, factorise, puis utilise le produit nul : chaque facteur peut valoir 0.",
lesson: ["Résoudre en factorisant", "Un produit est nul si l'un de ses facteurs est nul.", "On écrit l'équation sous la forme « … = 0 », on factorise (mise en évidence, identité remarquable), puis on annule chaque facteur.", ["\\(x^2 - 5x = 0 \\iff x(x - 5) = 0\\) : \\(x = 0\\) ou \\(x = 5\\)", "\\(x^2 = 49 \\iff (x - 7)(x + 7) = 0\\) : \\(x = \\pm 7\\)"], "Ne divise jamais par \\(x\\) : tu perdrais la solution \\(x = 0\\)."],
g: [
() => { const k = R.int(2, 12); return { q: "Résous : " + M("x^2 = " + k * k) + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-k, k] }, sol: M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ") = 0") + " : " + M("x = -" + k) + " ou " + M("x = " + k) + "." }; },
() => { const a = R.nz(-9, 9); return { q: "Résous : " + M("x^2 " + sg(-a).trim() + "x = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [0, a].sort((x, y) => x - y) }, sol: M("x(x" + sg(-a) + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + a) + "." }; },
() => { if (R.rand() < 0.5) { const a = R.int(2, 5), b = R.pick([1, 3, 5, 7].filter((v) => gcd(v, a) === 1)); return { q: "Résous : " + M(a * a + "x^2 - " + b * b + " = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-b / a, b / a] }, canon: "-" + b + "/" + a + " ; " + b + "/" + a, sol: M("(" + a + "x - " + b + ")(" + a + "x + " + b + ") = 0") + " : " + M("x = " + fr(b, a)) + " ou " + M("x = " + fr(-b, a)) + "." }; } const a = R.int(2, 6), b = a * R.nz(-5, 5); return { q: "Résous : " + M(a + "x^2 = " + b + "x") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [0, b / a].sort((x, y) => x - y) }, sol: M(a + "x^2 " + sg(-b).trim() + "x = " + a + "x(x" + sg(-b / a) + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + b / a) + "." }; },
] },
{ id: "probeq2", theme: "fa", label: "Problèmes du 2e degré", ex: "n(n + 1) = 72", CH: [11], codesMATU: "1\\.AL\\.05e", codes: "11FA3\\.08",
hint: "Choisis l'inconnue, écris l'équation, ramène à « … = 0 », résous et garde la solution qui a un sens.",
lesson: ["Problèmes du 2e degré", "Certains problèmes mènent à une équation avec \\(x^2\\).", "On pose l'inconnue, on écrit l'équation, on la ramène à \\(ax^2 + bx + c = 0\\), on résout, puis on écarte les solutions impossibles (longueur négative…).", ["Deux entiers consécutifs de produit 72 : \\(n^2 + n - 72 = 0\\), \\(n = 8\\)", "Rectangle : \\(x(x + 3) = 40\\), \\(x = 5\\)"], "L'équation a souvent deux solutions, mais le problème n'en garde parfois qu'une."],
g: [
() => { const n = R.int(4, 14); return QV("Le produit de deux entiers positifs consécutifs vaut " + M(n * (n + 1)) + ". Quel est le plus petit des deux ?", n, M("n(n + 1) = " + n * (n + 1)) + ", soit " + M("n^2 + n - " + n * (n + 1) + " = (n - " + n + ")(n + " + (n + 1) + ") = 0") + ". Solution positive : " + M(n) + "."); },
() => { const l = R.int(3, 10), d = R.int(2, 6); return QV("La longueur d'un rectangle dépasse sa largeur de " + M(d) + " cm. Son aire vaut " + M(l * (l + d)) + " cm². Quelle est sa largeur (en cm) ?", l, M("x(x + " + d + ") = " + l * (l + d)) + ", soit " + M("x^2 + " + d + "x - " + l * (l + d) + " = (x - " + l + ")(x + " + (l + d) + ") = 0") + ". Solution positive : " + M(l) + " cm."); },
() => { const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [20, 21, 29]]); return QV("Dans un triangle rectangle, l'hypoténuse mesure " + M(c) + " cm et l'un des côtés de l'angle droit dépasse l'autre de " + M(b - a) + " cm. Combien mesure le plus petit côté (en cm) ?", a, M("x^2 + (x + " + (b - a) + ")^2 = " + c + "^2") + ", soit " + M("2x^2 + " + 2 * (b - a) + "x - " + (c * c - (b - a) ** 2) + " = 0") + ". Solution positive : " + M("x = " + a) + " cm."); },
] },
{ id: "cercthales", theme: "es", label: "Cercle de Thalès et tangente", ex: "\\widehat{ACB} = 90°", CH: [11], again: [12], MP: [12, "S2"], codesMATU: "1\\.GE\\.01d", codes: "11ES2\\.0[45]",
hint: "Un triangle inscrit dans un demi-cercle est rectangle. Une tangente est perpendiculaire au rayon au point de contact.",
lesson: ["Cercle de Thalès, tangente", "Deux angles droits à repérer dans un cercle.", "Si \\([AB]\\) est un diamètre et \\(C\\) un point du cercle, le triangle \\(ABC\\) est rectangle en \\(C\\). La tangente en \\(T\\) est perpendiculaire au rayon \\([OT]\\).", ["\\([AB]\\) diamètre, \\(\\widehat{A} = 35°\\) : \\(\\widehat{B} = 55°\\)", "\\(OT = 5\\), \\(OP = 13\\) : \\(PT = 12\\)"], "L'angle droit est au point du cercle, pas au centre."],
g: [
() => { const a = R.int(15, 75); return QV(M("[AB]") + " est un diamètre d'un cercle et " + M("C") + " un point du cercle. L'angle " + M("\\widehat{BAC}") + " mesure " + M(a + "°") + ". Combien mesure l'angle " + M("\\widehat{ABC}") + " (en degrés) ?", 90 - a, "Le triangle est rectangle en " + M("C") + " : " + M("90° - " + a + "° = " + (90 - a) + "°") + ".", { fig: GF.diam(2 * a, { lA: a + "°", lB: "?" }) }); },
() => { const [r, t, d] = R.pick(TRIPLES); return QV("D'un point " + M("P") + " situé à " + M(d) + " cm du centre " + M("O") + " d'un cercle de rayon " + M(r) + " cm, on trace une tangente qui touche le cercle en " + M("T") + ". Calcule " + M("PT") + " (en cm).", t, "La tangente est perpendiculaire au rayon : " + M("PT^2 = " + d + "^2 - " + r + "^2 = " + t * t) + ", donc " + M("PT = " + t) + " cm.", { fig: GF.tangent(r, d, { lr: r + " cm", ld: d + " cm", lt: "?" }) }); },
() => { const [a, b, c] = R.pick(TRIPLES); return QV(M("[AB]") + " est un diamètre d'un cercle de rayon " + M(dec(c / 2)) + " cm et " + M("C") + " un point du cercle tel que " + M("AC = " + a) + " cm. Calcule " + M("BC") + " (en cm).", b, "Diamètre : " + M("AB = " + c) + " cm. Le triangle est rectangle en " + M("C") + " : " + M("BC^2 = " + c + "^2 - " + a + "^2 = " + b * b) + ", donc " + M("BC = " + b) + " cm.", { fig: GF.diam((2 * Math.acos(a / c) * 180) / Math.PI, { lAC: a + " cm", lBC: "?", center: true }) }); },
] },
{ id: "thalesrec", theme: "gm", label: "Réciproque de Thalès", ex: "\\frac{AD}{AB} = \\frac{AE}{AC} \\Rightarrow (DE) \\parallel (BC)", CH: [11], codes: "11GM3\\.0[1245]",
hint: "Compare les deux rapports AD/AB et AE/AC : s'ils sont égaux, les droites sont parallèles.",
lesson: ["Les droites sont-elles parallèles ?", "Thalès fonctionne aussi dans l'autre sens.", "Si les points sont alignés dans le même ordre et si \\(\\frac{AD}{AB} = \\frac{AE}{AC}\\), alors \\((DE) \\parallel (BC)\\). Si les rapports sont différents, les droites ne sont pas parallèles.", ["\\(\\frac{4}{10} = \\frac{6}{15}\\) : parallèles", "\\(\\frac{4}{10} \\ne \\frac{6}{14}\\) : pas parallèles"], "Compare des rapports formés de la même façon : petit sur grand des deux côtés."],
g: [
() => { const k = R.pick([2, 3, 4, 1.5, 2.5]), ad = 2 * R.int(1, 5), ae = 2 * R.int(1, 5); if (ad === ae) return GEN.thalesrec(1); return QV("Sur deux demi-droites d'origine " + M("A") + " : " + M("AD = " + ad) + ", " + M("AB = " + fx(ad * k)) + " et " + M("AE = " + ae) + ". Pour quelle longueur " + M("AC") + " les droites " + M("(DE)") + " et " + M("(BC)") + " sont-elles parallèles ?", fx(ae * k), "Il faut " + M("\\frac{AD}{AB} = \\frac{AE}{AC}") + " : le rapport est " + M(dec(k)) + ", donc " + M("AC = " + ae + " \\cdot " + dec(k) + " = " + dec(fx(ae * k))) + ".", { fig: GF.thales(1 / k, { AD: String(ad), AB: decTxt(fx(ad * k)), AE: String(ae), AC: "?" }) }); },
() => { const d = R.pick([3, 4, 5, 6]), n = R.int(1, d - 1), m = R.int(2, 4), ab = d * m, ad = n * m, ac = d * R.int(2, 5); if (gcd(n, d) !== 1 || ac === ab) return GEN.thalesrec(2); return QV("Dans un triangle " + M("ABC") + ", " + M("D") + " est sur " + M("[AB]") + " et " + M("E") + " sur " + M("[AC]") + ". On sait que " + M("AB = " + ab) + ", " + M("AD = " + ad) + " et " + M("AC = " + ac) + ". Pour quelle longueur " + M("AE") + " a-t-on " + M("(DE) \\parallel (BC)") + " ?", ac * n / d, M("\\frac{AD}{AB} = \\frac{" + ad + "}{" + ab + "} = " + fr(n, d)) + ", donc " + M("AE = " + fr(n, d) + " \\cdot " + ac + " = " + ac * n / d) + ".", { fig: GF.thales(n / d, { AD: String(ad), AB: String(ab), AC: String(ac), AE: "?" }) }); },
() => { const cs = [0, 0, 0].map(() => { const k = R.pick([2, 3, 1.5, 2.5]), a = 2 * R.int(1, 5), b = 2 * R.int(1, 5), ok = R.rand() < 0.5; return [a, fx(a * k), b, fx(b * k) + (ok ? 0 : R.pick([-1, 1])), ok]; }), n = cs.filter((c) => c[4]).length; return QV("Dans chacun des cas, " + M("D \\in [AB]") + " et " + M("E \\in [AC]") + ". Dans combien de cas les droites " + M("(DE)") + " et " + M("(BC)") + " sont-elles parallèles ? " + cs.map((c, i) => "Cas " + (i + 1) + " : " + M("AD = " + c[0] + ",\\ AB = " + dec(c[1]) + ",\\ AE = " + c[2] + ",\\ AC = " + dec(c[3]))).join(" ; "), n, "On compare " + M("\\frac{AD}{AB}") + " et " + M("\\frac{AE}{AC}") + " dans chaque cas : " + cs.map((c, i) => "cas " + (i + 1) + " " + (c[4] ? "égaux" : "différents")).join(", ") + "."); },
] },
{ id: "sysprob", theme: "fa", label: "Problèmes à deux inconnues", ex: "\\begin{cases} x + y = 20 \\\\ x - y = 4 \\end{cases}", CH: [11], again: [12], MP: [12, "S1"], codesMATU: "1\\.AL\\.07e", codes: "11FA4\\.0[14]",
hint: "Nomme les deux inconnues, écris une équation par information, puis résous le système.",
lesson: ["Deux inconnues, deux équations", "Chaque information de l'énoncé donne une équation.", "On choisit \\(x\\) et \\(y\\), on traduit l'énoncé en deux équations, on résout par substitution ou par combinaison, puis on vérifie.", ["Somme 20, différence 4 : \\(x = 12\\), \\(y = 8\\)", "Poules et lapins : têtes \\(x + y\\), pattes \\(2x + 4y\\)"], "Réponds à la question posée : on ne demande pas toujours les deux inconnues."],
g: [
() => { const y = R.int(2, 15), d = R.int(1, 12), x = y + d; return QV("La somme de deux nombres vaut " + M(x + y) + " et leur différence " + M(d) + ". Quel est le plus grand des deux ?", x, "En additionnant les deux équations : " + M("2x = " + (x + y + d)) + ", donc " + M("x = " + x) + " (et " + M("y = " + y) + ")."); },
() => { const c = R.int(3, 8) / 2, k = R.int(4, 9) / 2, a = R.int(2, 4), b = R.int(1, 2), a2 = a + R.int(1, 2), b2 = b + R.int(1, 2); if (a * b2 === a2 * b) return GEN.sysprob(2); return QV(M(a) + " croissants et " + M(b) + " café" + (b > 1 ? "s" : "") + " coûtent " + M(dec(a * c + b * k)) + " CHF. " + M(a2) + " croissants et " + M(b2) + " cafés coûtent " + M(dec(a2 * c + b2 * k)) + " CHF. Combien coûte un croissant (en CHF) ?", c, "Système : " + M(a + "x + " + b + "y = " + dec(a * c + b * k)) + " et " + M(a2 + "x + " + b2 + "y = " + dec(a2 * c + b2 * k)) + ". On trouve " + M("x = " + dec(c)) + " (croissant) et " + M("y = " + dec(k)) + " (café)."); },
() => { const p = R.int(4, 15), l = R.int(3, 12); return QV("Dans une ferme, il y a des poules et des lapins : " + M(p + l) + " têtes et " + M(2 * p + 4 * l) + " pattes. Combien y a-t-il de lapins ?", l, M("x + y = " + (p + l)) + " et " + M("2x + 4y = " + (2 * p + 4 * l)) + ". En soustrayant deux fois la première : " + M("2y = " + 2 * l) + ", donc " + M(l) + " lapins."); },
] },
{ id: "denombr", theme: "no", label: "Dénombrer", ex: "3 \\cdot 4 \\cdot 2 = 24 \\text{ menus}", CH: [11], codes: "11DO1\\.0[123]",
hint: "Fais un arbre : on multiplie le nombre de choix à chaque étape.",
lesson: ["Dénombrer", "Compter sans tout écrire.", "Si on fait un choix parmi \\(a\\), puis un choix parmi \\(b\\), il y a \\(a \\cdot b\\) possibilités (arbre). Sans répétition, le nombre de choix diminue à chaque étape.", ["3 entrées, 4 plats, 2 desserts : \\(3 \\cdot 4 \\cdot 2 = 24\\) menus", "Codes de 3 chiffres différents parmi 5 : \\(5 \\cdot 4 \\cdot 3 = 60\\)"], "Poignées de main entre 5 personnes : \\(\\frac{5 \\cdot 4}{2} = 10\\), car chaque poignée est comptée deux fois."],
g: [
() => { const a = R.int(2, 5), b = R.int(2, 6), c = R.int(2, 4); return QV("Un restaurant propose " + M(a) + " entrées, " + M(b) + " plats et " + M(c) + " desserts. Combien de menus différents (entrée, plat, dessert) peut-on composer ?", a * b * c, M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " menus."); },
() => { const n = R.int(4, 9), k = R.pick([2, 3]); return QV("Avec " + M(n) + " chiffres différents, combien de codes de " + M(k) + " chiffres peut-on former si chaque chiffre ne sert qu'une fois ?", k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), M(k === 2 ? n + " \\cdot " + (n - 1) + " = " + n * (n - 1) : n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2) + " = " + n * (n - 1) * (n - 2)) + " codes."); },
() => { const n = R.int(5, 12); if (R.rand() < 0.5) return QV(M(n) + " personnes se serrent toutes la main une fois. Combien de poignées de main sont échangées ?", n * (n - 1) / 2, "Chacun serre " + M(n - 1) + " mains, et chaque poignée est comptée deux fois : " + M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + n * (n - 1) / 2) + "."); return QV("Dans un tournoi, " + M(n) + " équipes se rencontrent toutes en match aller et retour. Combien de matchs sont joués ?", n * (n - 1), "Chaque équipe reçoit les " + M(n - 1) + " autres : " + M(n + " \\cdot " + (n - 1) + " = " + n * (n - 1)) + " matchs."); },
] },
);


FINE.push(
{ id: "ensembles", theme: "no", label: "Intervalles et ensembles de nombres", ex: "[-3 \\, ; 5[", CH: [12], MP: [12, "S1"], codesMP: "S1\\.CN\\.0[13]",
hint: "Crochet tourné vers le nombre : il est compris. Crochet tourné vers l'extérieur : il est exclu.",
lesson: ["Intervalles", "Un intervalle contient tous les nombres réels entre deux bornes.", "\\([a \\, ; b]\\) : bornes comprises. \\(]a \\, ; b[\\) : bornes exclues. \\([a \\, ; b[\\) : \\(a\\) compris, \\(b\\) exclu. \\(\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}\\).", ["\\([-3 \\, ; 5]\\) contient 9 entiers", "\\(]-3 \\, ; 5[\\) en contient 7"], "\\(]2 \\, ; 5]\\) ne contient pas 2, mais contient \\(2{,}001\\)."],
g: [
() => { const a = R.int(-9, -1), b = R.int(1, 9); return QV("Combien de nombres entiers l'intervalle " + M("[" + a + " \\, ; " + b + "]") + " contient-il ?", b - a + 1, "De " + M(a) + " à " + M(b) + ", bornes comprises : " + M(b + " - (" + a + ") + 1 = " + (b - a + 1)) + "."); },
() => { const a = R.int(-9, -1), b = R.int(1, 9), t = R.int(0, 2), I = [["]", "]", b - a], ["[", "[", b - a], ["]", "[", b - a - 1]][t]; return QV("Combien de nombres entiers l'intervalle " + M(I[0] + a + " \\, ; " + b + I[1]) + " contient-il ?", I[2], (t === 0 ? "La borne " + M(a) + " est exclue" : t === 1 ? "La borne " + M(b) + " est exclue" : "Les deux bornes sont exclues") + " : " + M(I[2]) + " entiers."); },
() => { const a = R.int(-9, -3), c = a + R.int(2, 4), b = c + R.int(2, 6), d = b + R.int(2, 5); return QV("Combien de nombres entiers appartiennent à la fois à " + M("[" + a + " \\, ; " + b + "]") + " et à " + M("]" + c + " \\, ; " + d + "[") + " ?", b - c, "L'intersection est " + M("]" + c + " \\, ; " + b + "]") + " : de " + M(c + 1) + " à " + M(b) + ", soit " + M(b - c) + " entiers."); },
] },
{ id: "vabs", theme: "no", label: "Valeur absolue d'un nombre", ex: "|-7| = 7", CH: null, MP: [12, "S1"], codesMP: "S1\\.CN\\.02",
hint: "La valeur absolue est la distance à zéro : elle n'est jamais négative. Calcule d'abord l'intérieur des barres.",
lesson: ["Valeur absolue", "\\(|a|\\) est la distance de \\(a\\) à zéro.", "\\(|a| = a\\) si \\(a \\ge 0\\) et \\(|a| = -a\\) si \\(a < 0\\). \\(|a - b|\\) est la distance entre \\(a\\) et \\(b\\). Les barres jouent le rôle de parenthèses.", ["\\(|-7| = 7\\)", "\\(|3 - 8| = |-5| = 5\\)"], "\\(|3 - 8| \\ne |3| - |8|\\) : on calcule d'abord l'intérieur."],
g: [
() => { const a = R.int(2, 12), b = R.int(1, 12); return QV("Calcule : " + M("|-" + a + "| + |" + b + "|"), a + b, M(a + " + " + b + " = " + (a + b))); },
() => { const a = R.int(1, 9), b = a + R.int(2, 9), c = R.int(1, 9); return QV("Calcule : " + M("|" + a + " - " + b + "| - |-" + c + "|"), b - a - c, M("|" + (a - b) + "| - " + c + " = " + (b - a) + " - " + c + " = " + (b - a - c))); },
() => { const a = R.int(1, 6), b = a + R.int(1, 6), c = R.int(2, 5), e = R.int(2, 4); return QV("Calcule : " + M("|" + a + " - " + b + "| \\cdot |-" + c + "| - |-" + e + "|^2"), (b - a) * c - e * e, M((b - a) + " \\cdot " + c + " - " + e * e + " = " + ((b - a) * c - e * e))); },
] },
{ id: "ratden", theme: "no", label: "Rendre rationnel un dénominateur", ex: "\\frac{6}{\\sqrt{3}} = 2\\sqrt{3}", CH: [12],  MP: [12, "S1"], codesMP: "S1\\.CN\\.15",
hint: "Multiplie numérateur et dénominateur par la racine (ou par l'expression conjuguée) : √b · √b = b.",
lesson: ["Dénominateur rationnel", "On évite de laisser une racine au dénominateur.", "\\(\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b}\\). Avec une somme : on multiplie par l'expression conjuguée, \\((\\sqrt{b} - c)(\\sqrt{b} + c) = b - c^2\\).", ["\\(\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\)", "\\(\\frac{2}{\\sqrt{5} - 2} = 2(\\sqrt{5} + 2)\\)"], "On multiplie le numérateur ET le dénominateur : la valeur ne change pas."],
g: [
() => { const b = R.pick([2, 3, 5, 6, 7]), k = R.int(1, 6); return QV("On écrit " + M("\\frac{" + k * b + "}{\\sqrt{" + b + "}}") + " sous la forme " + M("k\\sqrt{" + b + "}") + ". Que vaut " + M("k") + " ?", k, M("\\frac{" + k * b + "\\sqrt{" + b + "}}{" + b + "} = " + (k === 1 ? "" : k) + "\\sqrt{" + b + "}") + "."); },
() => { const b = R.pick([2, 3, 5]), c = R.int(2, 4), k = R.int(1, 5); return QV("On écrit " + M("\\frac{" + k * b * c + "}{" + c + "\\sqrt{" + b + "}}") + " sous la forme " + M("k\\sqrt{" + b + "}") + ". Que vaut " + M("k") + " ?", k, M("\\frac{" + k * b * c + "\\sqrt{" + b + "}}{" + c + " \\cdot " + b + "} = " + (k === 1 ? "" : k) + "\\sqrt{" + b + "}") + "."); },
() => { const [b, c, m] = R.pick([[5, 2, 1], [7, 2, 3], [6, 2, 2], [3, 1, 2], [5, 1, 4], [2, 1, 1], [10, 3, 1], [11, 3, 2]]), p = R.int(1, 4); return QV("On écrit " + M("\\frac{" + p * m + "}{\\sqrt{" + b + "} - " + c + "}") + " sous la forme " + M("p\\,(\\sqrt{" + b + "} + " + c + ")") + ". Que vaut " + M("p") + " ?", p, "On multiplie par l'expression conjuguée : dénominateur " + M(b + " - " + c * c + " = " + m) + ", donc " + M("p = " + p * m + " : " + m + " = " + p) + "."); },
] },
{ id: "valint", theme: "fa", label: "Valeurs interdites d'une fraction rationnelle", ex: "\\frac{x + 1}{x^2 - 9} : \\; x \\ne \\pm 3", CH: [13], MP: [12, "S1"], codesMATU: "2\\.AL\\.02a", codesMP: "S1\\.CA\\.10",
hint: "Une fraction n'existe pas quand son dénominateur vaut 0 : résous « dénominateur = 0 ».",
lesson: ["Valeurs interdites", "On ne divise jamais par zéro.", "Les valeurs interdites sont les solutions de « dénominateur \\(= 0\\) ». On factorise le dénominateur si nécessaire.", ["\\(\\frac{5}{x - 4}\\) : \\(x \\ne 4\\)", "\\(\\frac{x + 1}{x^2 - 9}\\) : \\(x \\ne 3\\) et \\(x \\ne -3\\)"], "Les zéros du numérateur ne sont pas des valeurs interdites."],
g: [
() => { const a = R.nz(-9, 9), n = R.int(2, 9); return { q: "Quelle est la valeur interdite de " + M("\\frac{" + n + "}{x" + sg(-a) + "}") + " ?", spec: { kind: "set", values: [a] }, sol: M("x" + sg(-a) + " = 0") + " pour " + M("x = " + a) + "." }; },
() => { const a = R.int(1, 8), b = R.int(1, 8), n = R.int(1, 9); return { q: "Quelles sont les valeurs interdites de " + M("\\frac{x - " + n + "}{(x - " + a + ")(x + " + b + ")}") + " ? Sépare-les par « ; ».", spec: { kind: "set", values: [-b, a] }, sol: "Chaque facteur du dénominateur s'annule : " + M("x = " + a) + " et " + M("x = -" + b) + "." }; },
() => { if (R.rand() < 0.5) { const k = R.int(2, 9); return { q: "Quelles sont les valeurs interdites de " + M("\\frac{x + 1}{x^2 - " + k * k + "}") + " ? Sépare-les par « ; ».", spec: { kind: "set", values: [-k, k] }, sol: M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : " + M("x = " + k) + " et " + M("x = -" + k) + "." }; } const p = R.int(1, 6), q = p + R.int(1, 5); return { q: "Quelles sont les valeurs interdites de " + M("\\frac{2x}{" + poly([1, -(p + q), p * q]) + "}") + " ? Sépare-les par « ; ».", spec: { kind: "set", values: [p, q] }, sol: M(poly([1, -(p + q), p * q]) + " = (x - " + p + ")(x - " + q + ")") + " : " + M("x = " + p) + " et " + M("x = " + q) + "." }; },
] },
{ id: "eqparam", theme: "fa", label: "Équations avec un paramètre", ex: "(m - 2)x = 5", CH: null, MP: [12, "S1"], codesMP: "S1\\.EQ\\.0[26]",
hint: "1er degré : pas de solution unique quand le coefficient de x vaut 0. 2e degré : solution double quand Δ = 0.",
lesson: ["Discuter selon un paramètre", "Le nombre de solutions dépend de la valeur du paramètre.", "\\(ax = b\\) : une solution si \\(a \\ne 0\\) ; aucune si \\(a = 0\\) et \\(b \\ne 0\\) ; une infinité (tous les nombres) si \\(a = 0\\) et \\(b = 0\\). 2e degré : deux solutions si \\(\\Delta > 0\\), une (double) si \\(\\Delta = 0\\), aucune si \\(\\Delta < 0\\).", ["\\((m - 2)x = 5\\) : aucune solution pour \\(m = 2\\)", "\\(x^2 + 6x + m = 0\\) : solution double pour \\(m = 9\\)"], "Avant de diviser par une expression contenant le paramètre, vérifie qu'elle n'est pas nulle."],
g: [
() => { const a = R.nz(-6, 6), b = R.nz(-9, 9), k = R.int(2, 4); return QV("Pour quelle valeur de " + M("m") + " l'équation " + M("(" + k + "m" + sg(-k * a) + ")x = " + b) + " n'a-t-elle aucune solution ?", a, "Il faut " + M(k + "m" + sg(-k * a) + " = 0") + ", donc " + M("m = " + a) + " ; l'équation devient " + M("0x = " + b) + " : impossible."); },
() => { const b = R.int(2, 9), d = R.nz(-4, 4), a = R.int(1, 9), c = a + R.nz(-5, 5); if (b + d === 0 || b + d === 1 || c === 0 || [a, b, c, Math.abs(d)].includes(b + d)) return GEN.eqparam(2);  return QV("Pour quelle valeur de " + M("m") + " l'équation " + M("mx + " + a + " = " + b + "x" + sg(c) + sg(d) + "x") + " n'a-t-elle aucune solution ?", b + d, "À droite : " + M((b + d) + "x" + sg(c)) + ". " + M("(m" + sg(-(b + d)) + ")x = " + (c - a)) + " : aucune solution si " + M("m = " + (b + d)) + "."); },
() => { const k = R.int(1, 7); if (R.rand() < 0.5) return QV("Pour quelle valeur de " + M("m") + " l'équation " + M("x^2 + " + 2 * k + "x + m = 0") + " a-t-elle une solution double ?", k * k, M("\\Delta = " + 4 * k * k + " - 4m = 0") + ", donc " + M("m = " + k * k) + "."); return QV("Pour quelle valeur positive de " + M("m") + " l'équation " + M("x^2 + mx + " + k * k + " = 0") + " a-t-elle une solution double ?", 2 * k, M("\\Delta = m^2 - " + 4 * k * k + " = 0") + ", donc " + M("m = " + 2 * k) + " (valeur positive)."); },
] },
{ id: "trinfact", theme: "fa", label: "Factoriser un trinôme par ses zéros", ex: "2x^2 - 2x - 12 = 2(x - 3)(x + 2)", CH: [12], MP: [12, "S1"], codesMATU: "1\\.AL\\.05d", codesMP: "S1\\.EQ\\.07",
hint: "Cherche les zéros x₁ et x₂ (formule ou somme-produit) : ax² + bx + c = a(x − x₁)(x − x₂).",
lesson: ["Factoriser avec les zéros", "Les zéros d'un trinôme donnent sa forme factorisée.", "Si \\(x_1\\) et \\(x_2\\) sont les solutions de \\(ax^2 + bx + c = 0\\), alors \\(ax^2 + bx + c = a(x - x_1)(x - x_2)\\).", ["\\(x^2 - 5x + 6 = (x - 2)(x - 3)\\)", "\\(2x^2 - 2x - 12 = 2(x - 3)(x + 2)\\)"], "N'oublie pas le coefficient \\(a\\) devant les parenthèses."],
g: [
() => { const p = R.nz(-7, 7), q = R.nz(-7, 7), cs = [1, -(p + q), p * q], e = "(x" + sg(-p).replace(/ /g, "") + ")*(x" + sg(-q).replace(/ /g, "") + ")"; return { q: "Factorise : " + M(poly(cs)) + ".", spec: { kind: "expr", expr: e, form: "product" }, canon: e, sol: "Zéros : " + M(p) + " et " + M(q) + ". " + M(poly(cs) + " = (x" + sg(-p) + ")(x" + sg(-q) + ")") + "." }; },
() => { const a = R.pick([2, 3, -1, -2]), p = R.nz(-6, 6), q = R.nz(-6, 6), cs = [a, -a * (p + q), a * p * q], e = a + "*(x" + sg(-p).replace(/ /g, "") + ")*(x" + sg(-q).replace(/ /g, "") + ")"; return { q: "Factorise : " + M(poly(cs)) + ".", spec: { kind: "expr", expr: e, form: "product" }, canon: e, sol: "Zéros : " + M(p) + " et " + M(q) + ". " + M(poly(cs) + " = " + (a === -1 ? "-" : a) + "(x" + sg(-p) + ")(x" + sg(-q) + ")") + "." }; },
() => { const a = R.pick([2, 3]), n = R.pick([1, -1, a === 2 ? 3 : 2, a === 2 ? -3 : -2]), q = R.nz(-6, 6), cs = [a, -n - a * q, n * q], e = "(" + a + "x" + sg(-n).replace(/ /g, "") + ")*(x" + sg(-q).replace(/ /g, "") + ")"; return { q: "Factorise : " + M(poly(cs)) + ".", spec: { kind: "expr", expr: e, form: "product" }, canon: e, sol: "Zéros : " + M(fr(n, a)) + " et " + M(q) + ". " + M(poly(cs) + " = " + a + "\\left(x - " + (n < 0 ? "\\left(" + fr(n, a) + "\\right)" : fr(n, a)) + "\\right)(x" + sg(-q) + ") = (" + a + "x" + sg(-n) + ")(x" + sg(-q) + ")") + "." }; },
] },
{ id: "exactes", theme: "gm", label: "Longueurs et aires en valeurs exactes", ex: "d = a\\sqrt{2}", CH: [12], MP: [12, "S2"], codesMP: "S2\\.GE\\.0[139]",
hint: "Garde les racines : diagonale d'un carré de côté a : a√2 ; hauteur d'un triangle équilatéral de côté a : a√3/2.",
lesson: ["Valeurs exactes", "On garde \\(\\sqrt{2}\\), \\(\\sqrt{3}\\), \\(\\pi\\) au lieu d'arrondir.", "Carré de côté \\(a\\) : diagonale \\(a\\sqrt{2}\\). Triangle équilatéral de côté \\(a\\) : hauteur \\(\\frac{a\\sqrt{3}}{2}\\), aire \\(\\frac{a^2\\sqrt{3}}{4}\\).", ["Carré de côté 5 : diagonale \\(5\\sqrt{2}\\)", "Triangle équilatéral de côté 6 : hauteur \\(3\\sqrt{3}\\), aire \\(9\\sqrt{3}\\)"], "\\(5\\sqrt{2} \\approx 7{,}07\\) n'est qu'une valeur approchée : la valeur exacte est \\(5\\sqrt{2}\\)."],
g: [
() => { const a = R.int(2, 12); return { q: "Calcule la longueur exacte de la diagonale d'un carré de côté " + M(a) + " cm (en cm).", spec: { kind: "value", value: a * Math.SQRT2 }, canon: a + "*sqrt(2)", sol: M("d = \\sqrt{" + a + "^2 + " + a + "^2} = " + a + "\\sqrt{2}") + " cm.", fig: FIG.square("") }; },
() => { const a = R.int(1, 9); return { fig: GF.isoH(2 * a, 2 * a, { lb: 2 * a + " cm", ls: 2 * a + " cm", lh: "h = ?" }), q: "Calcule la hauteur exacte d'un triangle équilatéral de côté " + M(2 * a) + " cm (en cm).", spec: { kind: "value", value: a * Math.sqrt(3) }, canon: a + "*sqrt(3)", sol: M("h = \\sqrt{" + 2 * a + "^2 - " + a + "^2} = \\sqrt{" + 3 * a * a + "} = " + (a === 1 ? "" : a) + "\\sqrt{3}") + " cm." }; },
() => { const a = R.int(1, 6), hex = R.rand() < 0.5; return { fig: hex ? FIG.regPoly(6, "") : GF.isoH(2 * a, 2 * a, { lb: 2 * a + " cm", ls: 2 * a + " cm" }), q: "Calcule l'aire exacte d'un " + (hex ? "hexagone régulier" : "triangle équilatéral") + " de côté " + M(2 * a) + " cm (en cm²).", spec: { kind: "value", value: (hex ? 6 : 1) * a * a * Math.sqrt(3) }, canon: (hex ? 6 : 1) * a * a + "*sqrt(3)", sol: "Triangle équilatéral de côté " + M(2 * a) + " : hauteur " + M((a === 1 ? "" : a) + "\\sqrt{3}") + ", aire " + M("\\frac{" + 2 * a + " \\cdot " + (a === 1 ? "" : a) + "\\sqrt{3}}{2} = " + (a * a === 1 ? "" : a * a) + "\\sqrt{3}") + " cm²." + (hex ? " L'hexagone est formé de 6 de ces triangles : " + M(6 * a * a + "\\sqrt{3}") + " cm²." : "") }; },
] },
{ id: "sysgraph", theme: "fa", label: "Systèmes : nombre de solutions", ex: "\\text{droites parallèles} \\Rightarrow \\text{aucune solution}", CH: [12], MP: [12, "S2"], codesMATU: "1\\.AL\\.07c", codesMP: "S2\\.SY\\.04",
hint: "Deux droites sécantes : une solution. Parallèles : aucune. Confondues : une infinité.",
lesson: ["Système et droites", "Chaque équation d'un système 2 × 2 est une droite.", "Droites sécantes : une solution. Droites parallèles distinctes (même pente, ordonnées à l'origine différentes) : aucune. Droites confondues (équations proportionnelles) : infinité de solutions.", ["\\(y = 2x + 1\\) et \\(y = 2x - 3\\) : aucune solution", "\\(2x + 3y = 5\\) et \\(4x + 6y = 10\\) : infinité de solutions"], "Mêmes coefficients de \\(x\\) et \\(y\\) mais second membre différent : aucune solution."],
g: [
() => { const a = R.nz(-5, 5), b = R.int(-6, 6), c = b + R.nz(-5, 5); return QV("Pour quelle valeur de " + M("m") + " le système " + M("\\begin{cases} y = " + lin(a, b) + " \\\\ 2y = mx" + sg(2 * c) + " \\end{cases}") + " n'a-t-il aucune solution ?", 2 * a, "La seconde équation s'écrit " + M("y = \\frac{m}{2}x" + sg(c)) + ". Les droites doivent être parallèles : même pente, " + M("\\frac{m}{2} = " + a) + ", donc " + M("m = " + 2 * a) + "."); },
() => { const a = R.int(2, 5), b = R.int(2, 6), k = R.int(2, 4), c = R.int(1, 9), d = k * c + R.nz(-4, 4); return QV("Pour quelle valeur de " + M("m") + " le système " + M("\\begin{cases} " + a + "x + " + b + "y = " + c + " \\\\ " + k * a + "x + my = " + d + " \\end{cases}") + " n'a-t-il aucune solution ?", k * b, "Les membres de gauche doivent être proportionnels (facteur " + M(k) + ") : " + M("m = " + k + " \\cdot " + b + " = " + k * b) + "."); },
() => { const a = R.int(2, 5), b = R.int(2, 6), k = R.int(2, 4), c = R.int(1, 9); return QV("Pour quelle valeur de " + M("m") + " le système " + M("\\begin{cases} " + a + "x + " + b + "y = " + c + " \\\\ " + k * a + "x + " + k * b + "y = m \\end{cases}") + " a-t-il une infinité de solutions ?", k * c, "Les deux équations doivent être proportionnelles (facteur " + M(k) + ") : " + M("m = " + k + " \\cdot " + c + " = " + k * c) + "."); },
] },
{ id: "optim", theme: "fa", label: "Problèmes d'optimisation (2e degré)", ex: "h(t) = -5t^2 + 20t", CH: [12], MP: [13, "S1"], codesMATU: "1\\.FO\\.12[bc]", codesMP: "S3\\.FQ\\.0[78]",
hint: "Le maximum (ou minimum) d'une fonction du 2e degré est atteint au sommet : x = −b / 2a.",
lesson: ["Optimiser", "Le sommet de la parabole donne la valeur maximale ou minimale.", "Pour \\(f(x) = ax^2 + bx + c\\) : sommet en \\(x = -\\frac{b}{2a}\\). Si \\(a < 0\\), c'est un maximum ; si \\(a > 0\\), un minimum.", ["\\(h(t) = -5t^2 + 20t\\) : maximum en \\(t = 2\\), \\(h(2) = 20\\)", "Rectangle de périmètre 20 : aire maximale pour le carré de côté 5"], "On demande parfois la valeur de \\(x\\), parfois la valeur maximale \\(f(x)\\) : lis bien."],
g: [

() => { const v = R.int(0, 2), a = R.pick([1, 2, 0.5, 3]), h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), k = R.int(2, 9);
if (v === 0) return Object.assign(QV("Pour quelle valeur de " + M("x") + " la fonction " + M("f(x) = " + poly([-a, 2 * a * h, k])) + " atteint-elle son maximum ?", h, M("x = -\\frac{b}{2a} = -\\frac{" + 2 * a * h + "}{" + -2 * a + "} = " + h) + ".", { traps: [TRAP(-h, "Attention au signe : le sommet est en " + M("x = -\\frac{b}{2a}") + ".")] }), { guide: [
GS("Dans " + M("ax^2 + bx + c") + ", que vaut " + M("b") + " ?", 2 * a * h, M("b = " + 2 * a * h) + " (et " + M("a = " + -a) + ")."), GS("Sommet : " + M("x = -\\frac{b}{2a}") + " = ?", h, M("-\\frac{" + 2 * a * h + "}{" + -2 * a + "} = " + h) + ".")] });
if (v === 1) return Object.assign(QV("Pour quelle valeur de " + M("x") + " la fonction " + M("f(x) = " + poly([a, -2 * a * h, k])) + " atteint-elle son minimum ?", h, M("a > 0") + " : minimum en " + M("x = -\\frac{b}{2a} = \\frac{" + 2 * a * h + "}{" + 2 * a + "} = " + h) + ".", { traps: [TRAP(-h, "Attention au signe : le sommet est en " + M("x = -\\frac{b}{2a}") + ".")] }), { guide: [
GS("Dans " + M("ax^2 + bx + c") + ", que vaut " + M("b") + " ?", -2 * a * h, M("b = " + -2 * a * h) + " (et " + M("a = " + a) + " : la parabole est tournée vers le haut, c'est un minimum)."), GS("Sommet : " + M("x = -\\frac{b}{2a}") + " = ?", h, M("\\frac{" + 2 * a * h + "}{" + 2 * a + "} = " + h) + ".")] });
return Object.assign(QV("Quelle est la valeur maximale de " + M("f(x) = " + poly([-1, 2 * h, k - h * h])) + " ?", k, "Sommet en " + M("x = " + h) + " : " + M("f(" + h + ") = " + k) + ".", { traps: [TRAP(h, "C'est l'abscisse du sommet. La valeur maximale est son image " + M("f(" + h + ")") + ".")] }), { guide: [
GS("D'abord l'abscisse du sommet : " + M("x = -\\frac{b}{2a}") + " = ?", h, M("-\\frac{" + 2 * h + "}{-2} = " + h) + "."), GS("La valeur maximale est " + M("f(" + h + ")") + " = ?", k, M("f(" + h + ") = " + -h * h + " + " + par(2 * h * h) + " + " + par(k - h * h) + " = " + k) + ".")] }); },

() => { const v = R.int(0, 4);
if (v === 0) {

const [obj, h0, ks] = R.pick([["d'une balle lancée vers le haut", R.int(1, 2), [1, 2]], ["d'un ballon de volley frappé vers le haut", 2, [1]], ["d'une fusée de feu d'artifice", 0, [4, 5, 6]], ["d'une pierre lancée vers le haut du bord d'une falaise de 20 m", 20, [1, 2]], ["d'une balle de tennis lobée", 1, [1]]]), k = R.pick(ks), askT = R.rand() < 0.4, H = 5 * k * k + h0;
return Object.assign(QV("La hauteur (en m) " + obj + " est " + M("h(t) = " + poly([-5, 10 * k, h0], "t")) + ", où " + M("t") + " est le temps en secondes. " + (askT ? "Après combien de secondes atteint-" + (/^d'un /.test(obj) ? "il" : "elle") + " sa hauteur maximale ?" : "Quelle hauteur maximale atteint-" + (/^d'un /.test(obj) ? "il" : "elle") + " (en m) ?"), askT ? k : H, "Sommet en " + M("t = \\frac{" + 10 * k + "}{10} = " + k) + " s" + (askT ? "." : " : " + M("h(" + k + ") = " + H) + " m."), { traps: askT ? [TRAP(H, "C'est la hauteur maximale. On demande l'instant où elle est atteinte (l'abscisse du sommet).")] : [TRAP(k, "C'est l'instant du maximum, en secondes. La hauteur maximale est " + M("h(" + k + ")") + ".")] }), { ctx: "vertical", guide: [GS("Le sommet est atteint pour " + M("t = -\\frac{b}{2a} = \\frac{" + 10 * k + "}{10}") + " = ?", k, M("t = " + k) + " s."), ...(askT ? [] : [GS(M("h(" + k + ")") + " = ?", H, M("-5 \\cdot " + k * k + " + " + 10 * k * k + (h0 ? " + " + h0 : "") + " = " + H) + " m.")])] }); }
if (v === 1) { const a = R.pick([1, 0.5, 0.5]), h = a === 1 ? R.int(2, 3) : 2 * R.int(1, 2), H = a * h * h;
return Object.assign(QV("Le jet d'une fontaine suit la courbe " + M("y = " + poly([-a, 2 * a * h, 0])) + " (en m), où " + M("x") + " est la distance horizontale depuis la buse. Quelle est la hauteur maximale du jet (en m) ?", H, "Sommet en " + M("x = " + h) + " : " + M("y = " + H) + " m.", { traps: [TRAP(h, "C'est la distance horizontale du sommet. La hauteur maximale est " + M("y(" + h + ")") + ".")] }), { ctx: "jet", guide: [GS("Distance du point le plus haut : " + M("x = -\\frac{b}{2a}") + " = ?", h, M("\\frac{" + 2 * a * h + "}{" + 2 * a + "} = " + h) + " m."), GS("Hauteur à cette distance : " + M("y(" + h + ")") + " = ?", H, M(-a * h * h + " + " + 2 * a * h * h + " = " + H) + " m.")] }); }
if (v === 2) { const pr = R.int(8, 25), c = 10 * R.int(5, Math.floor(2 * pr * pr / 10) - 1);
const [qui, quoi] = R.pick([["Un artisan", "des bols"], ["Une élève", "des bracelets sur un marché"], ["Un club de sport", "des t-shirts à son logo"], ["Une petite marque", "des coques de téléphone"]]);
return Object.assign(QV(qui + " vend " + quoi + ". Le bénéfice (en CHF) dépend du prix de vente " + M("x") + " (en CHF) : " + M("B(x) = " + poly([-2, 4 * pr, -c])) + ". Quel prix rend le bénéfice maximal (en CHF) ?", pr, M("x = -\\frac{" + 4 * pr + "}{-4} = " + pr) + " CHF.", { traps: [TRAP(2 * pr, "Le sommet est en " + M("x = -\\frac{b}{2a}") + " : n'oublie pas le 2 au dénominateur."), TRAP(-pr, "Attention au signe : le sommet est en " + M("x = -\\frac{b}{2a}") + ".")] }), { ctx: "benefice", guide: [GS("Le maximum est au sommet : " + M("x = -\\frac{b}{2a}") + ". Que vaut " + M("2a") + " ?", -4, M("2a = 2 \\cdot (-2) = -4") + "."), GS(M("x = -\\frac{" + 4 * pr + "}{-4}") + " = ?", pr, M("x = " + pr) + " CHF.")] }); }
if (v === 3) { const kk = R.pick([10, 20, 50]), ps = R.int(15, 40), N = 2 * kk * ps;
const ev = R.pick(["un concert", "un match de hockey", "une soirée de gaming en salle", "un spectacle d'humour"]);
return Object.assign(QV("Pour " + ev + ", la recette (en CHF) selon le prix du billet " + M("p") + " (en CHF) est " + M("R(p) = " + poly([-kk, N, 0], "p")) + ". Quel prix du billet rend la recette maximale (en CHF) ?", ps, M("p = \\frac{" + N + "}{" + 2 * kk + "} = " + ps) + " CHF.", { traps: [TRAP(2 * ps, "Le sommet est en " + M("x = -\\frac{b}{2a}") + " : n'oublie pas le 2 au dénominateur.")] }), { ctx: "recette", guide: [GS("Sommet : " + M("p = -\\frac{b}{2a} = \\frac{" + N + "}{" + 2 * kk + "}") + " = ?", ps, M("p = " + ps) + " CHF (un billet plus cher fait venir moins de monde).")] }); }
const m = R.int(2, 9), a = R.pick([2, 3]), c = a * m * m + 10 * R.int(2, 9);
return Object.assign(QV("Le coût de production (en CHF) de " + M("x") + " centaines de pièces est " + M("C(x) = " + poly([a, -2 * a * m, c])) + ". Pour combien de centaines de pièces le coût est-il minimal ?", m, M("a > 0") + " : minimum en " + M("x = \\frac{" + 2 * a * m + "}{" + 2 * a + "} = " + m) + ".", { traps: [TRAP(2 * m, "Le sommet est en " + M("x = -\\frac{b}{2a}") + " : n'oublie pas le 2 au dénominateur."), TRAP(-m, "Attention au signe : le sommet est en " + M("x = -\\frac{b}{2a}") + ".")] }), { ctx: "cout", guide: [GS(M("a = " + a) + " est positif : la parabole a un minimum. Il est en " + M("x = -\\frac{b}{2a}") + ". Que vaut " + M("b") + " ?", -2 * a * m, M("b = " + -2 * a * m) + "."), GS(M("x = \\frac{" + 2 * a * m + "}{" + 2 * a + "}") + " = ?", m, M("x = " + m) + " centaines de pièces.")] }); },

() => { const v = R.pick(["rect", "prix", "prix", "verger", "verger", "nombres"]);
if (v === "rect") { const w = R.int(0, 3);
if (w === 0) { const L = 4 * R.int(3, 15);
return Object.assign(QV("Avec " + M(L) + " m de clôture, on délimite un enclos rectangulaire. Quelle est l'aire maximale possible (en m²) ?", (L / 4) ** 2, "Côtés " + M("x") + " et " + M(L / 2 + " - x") + " : aire " + M("x(" + L / 2 + " - x)") + ", maximale pour " + M("x = " + L / 4) + " (carré) : " + M((L / 4) ** 2) + " m².", { traps: [TRAP(L / 4, "C'est la longueur du côté (l'enclos optimal est un carré). On demande l'aire maximale.")] }), { ctx: "rect", guide: [
GS("Si un côté mesure " + M("x") + ", l'autre mesure " + M("\\frac{" + L + "}{2} - x") + ". Pour " + M("x = 1") + ", quelle est l'aire ?", L / 2 - 1, M("1 \\cdot " + (L / 2 - 1) + " = " + (L / 2 - 1)) + " m² : " + M("A(x) = x(" + L / 2 + " - x) = " + poly([-1, L / 2, 0])) + "."), GS("Sommet : " + M("x = \\frac{" + L / 2 + "}{2}") + " = ?", L / 4, M("x = " + L / 4) + " m : c'est un carré."), GS("Aire maximale ?", (L / 4) ** 2, M(L / 4 + " \\cdot " + L / 4 + " = " + (L / 4) ** 2) + " m².")] }); }
if (w === 1) { const L = 4 * R.int(3, 15);
return Object.assign(QV("Avec " + M(L) + " m de barrière, on installe une terrasse rectangulaire contre la façade d'un café (pas de barrière le long de la façade). Quelle est l'aire maximale de la terrasse (en m²) ?", L * L / 8, "Largeur " + M("x") + ", longueur " + M(L + " - 2x") + " : aire " + M("x(" + L + " - 2x)") + ", maximale pour " + M("x = " + L / 4) + " : " + M(L / 4 + " \\cdot " + L / 2 + " = " + L * L / 8) + " m².", { traps: [TRAP(L / 4, "C'est la largeur optimale. On demande l'aire maximale."), TRAP((L / 4) ** 2, "Contre la façade, il n'y a que trois côtés de barrière : la terrasse optimale n'est pas un carré.")] }), { ctx: "rect", guide: [
GS("Deux largeurs " + M("x") + " et une longueur " + M(L + " - 2x") + ". Pour " + M("x = 1") + ", quelle est l'aire ?", L - 2, M("1 \\cdot " + (L - 2) + " = " + (L - 2)) + " m² : " + M("A(x) = x(" + L + " - 2x) = " + poly([-2, L, 0])) + "."), GS("Sommet : " + M("x = -\\frac{" + L + "}{-4}") + " = ?", L / 4, M("x = " + L / 4) + " m (longueur " + M(L / 2) + " m)."), GS("Aire maximale ?", L * L / 8, M(L / 4 + " \\cdot " + L / 2 + " = " + L * L / 8) + " m².")] }); }
if (w === 2) { const W = 4 * R.int(4, 10);
return Object.assign(QV("On plie une bande de tôle de " + M(W) + " cm de large pour faire une gouttière : on relève deux bords de " + M("x") + " cm à angle droit. Quelle est l'aire maximale de la section de la gouttière (en cm²) ?", W * W / 8, "Section " + M("x(" + W + " - 2x)") + ", maximale pour " + M("x = " + W / 4) + " : " + M(W / 4 + " \\cdot " + W / 2 + " = " + W * W / 8) + " cm².", { traps: [TRAP(W / 4, "C'est la hauteur des bords. On demande l'aire maximale de la section.")] }), { ctx: "rect", guide: [
GS("Le fond mesure " + M(W + " - 2x") + " cm. Pour " + M("x = 2") + ", quelle est l'aire de la section ?", 2 * (W - 4), M("2 \\cdot " + (W - 4) + " = " + 2 * (W - 4)) + " cm² : " + M("A(x) = x(" + W + " - 2x)") + "."), GS("Sommet : " + M("x = \\frac{" + W + "}{4}") + " = ?", W / 4, M("x = " + W / 4) + " cm."), GS("Aire maximale ?", W * W / 8, M(W / 4 + " \\cdot " + W / 2 + " = " + W * W / 8) + " cm².")] }); }
const q = R.int(2, 6), L = 12 * q;
return Object.assign(QV("Avec " + M(L) + " m de clôture, un éleveur délimite un champ rectangulaire coupé en deux enclos par une clôture parallèle à la largeur (3 largeurs et 2 longueurs en tout). Quelle est l'aire totale maximale (en m²) ?", L * L / 24, "Largeur " + M("x") + ", longueur " + M("\\frac{" + L + " - 3x}{2}") + " : aire maximale pour " + M("x = " + L / 6) + " : " + M(L / 6 + " \\cdot " + L / 4 + " = " + L * L / 24) + " m².", { traps: [TRAP(L / 6, "C'est la largeur optimale. On demande l'aire totale maximale.")] }), { ctx: "rect", guide: [
GS("Trois largeurs " + M("x") + " : il reste " + M(L + " - 3x") + " m pour deux longueurs. Pour " + M("x = 2") + ", quelle est la longueur ?", (L - 6) / 2, M("\\frac{" + L + " - 6}{2} = " + (L - 6) / 2) + " m : " + M("A(x) = x \\cdot \\frac{" + L + " - 3x}{2} = -\\frac{3}{2}x^2 + " + L / 2 + "x") + "."),
GS("Sommet : " + M("x = -\\frac{b}{2a} = \\frac{" + L / 2 + "}{3}") + " = ?", L / 6, M("x = " + L / 6) + " m."), GS("Longueur " + M("\\frac{" + L + " - " + L / 2 + "}{2} = " + L / 4) + " m. Aire maximale ?", L * L / 24, M(L / 6 + " \\cdot " + L / 4 + " = " + L * L / 24) + " m².")] }); }
if (v === "prix") { const kk = R.pick([10, 20, 25]), xs = R.int(1, 4), P0 = R.int(12, 20), N0 = P0 * kk - 2 * kk * xs; if (N0 < 40) return GEN.optim(3);
const [lieu, unite, gens] = R.pick([["Au cinéma, avec des billets à", "billet", "spectateurs"], ["Un food truck vend ses burgers à", "burger", "clients par soir"], ["Une salle d'escalade fait payer l'entrée", "entrée", "grimpeurs par semaine"], ["Un festival vend ses pass journée à", "pass", "festivaliers"], ["Un escape game fait payer la partie", "partie", "joueurs par semaine"]]);
return Object.assign(QV(lieu + " " + M(P0) + " CHF : il y a " + M(N0) + " " + gens + ". Chaque baisse de 1 CHF en attire " + M(kk) + " de plus. Quel prix rend la recette maximale (en CHF) ?", P0 - xs, "Baisse " + M("x") + " : recette " + M("R(x) = (" + P0 + " - x)(" + N0 + " + " + kk + "x)") + ", maximale pour " + M("x = " + xs) + " : prix " + M(P0 - xs) + " CHF.", { traps: [TRAP(xs, "C'est la baisse de prix optimale. On demande le nouveau prix.")] }), { ctx: "prix", guide: [
GS("Avec une baisse de " + M("x") + " CHF, la recette est " + M("R(x) = (" + P0 + " - x)(" + N0 + " + " + kk + "x)") + ". Pour " + M("x = 1") + ", combien vaut-elle (en CHF) ?", (P0 - 1) * (N0 + kk), M((P0 - 1) + " \\cdot " + (N0 + kk) + " = " + (P0 - 1) * (N0 + kk)) + " CHF."),
GS("Développée : " + M("R(x) = " + poly([-kk, P0 * kk - N0, P0 * N0])) + ". Baisse optimale : " + M("x = -\\frac{b}{2a}") + " = ?", xs, M("x = \\frac{" + (P0 * kk - N0) + "}{" + 2 * kk + "} = " + xs) + " CHF."), GS("Prix par " + unite + " ?", P0 - xs, M(P0 + " - " + xs + " = " + (P0 - xs)) + " CHF.")] }); }
if (v === "verger") {
const ci = R.int(0, 2), k = [R.pick([2, 4, 5]), 1, 2][ci], xs = R.int(2, 8), N0 = ci === 1 ? R.int(10, 20) : R.int(20, 40), Y = k * N0 + 2 * k * xs;
const [cadre, unite, prod, chaque, ajoute] = [["Dans un verger, " + N0 + " pommiers donnent chacun " + Y + " kg de pommes.", "pommier", "kg", "chaque pommier donne " + k + " kg de moins", "ajouté"], ["Un apiculteur a " + N0 + " ruches ; chacune produit " + Y + " kg de miel.", "ruche", "kg", "chaque ruche produit " + k + " kg de moins (les fleurs sont partagées)", "ajoutée"], ["Dans une serre, " + N0 + " plants de tomates donnent chacun " + Y + " tomates.", "plant", "tomates", "chaque plant donne " + k + " tomates de moins", "ajouté"]][ci];
const tot = (N0 + xs) * (Y - k * xs);
return Object.assign(QV(cadre + " Pour chaque " + unite + " " + ajoute + ", " + chaque + ". Combien en faut-il en tout pour que la production totale soit maximale ?", N0 + xs, "Avec " + M("x") + " de plus : " + M("P(x) = (" + N0 + " + x)(" + Y + " - " + k + "x)") + ", maximale pour " + M("x = " + xs) + " : " + M(N0 + xs) + " en tout (" + M(tot) + " " + prod + ").", { traps: [TRAP(xs, "C'est le nombre ajouté. On demande le nombre total (il y en avait déjà " + N0 + ").")] }), { ctx: "verger", guide: [
GS("Avec " + M("x") + " " + unite + "s de plus, la production totale est " + M("P(x) = (" + N0 + " + x)(" + Y + " - " + k + "x)") + ". Pour " + M("x = 1") + ", combien vaut-elle ?", (N0 + 1) * (Y - k), M((N0 + 1) + " \\cdot " + (Y - k) + " = " + (N0 + 1) * (Y - k)) + " " + prod + "."),
GS("Développée : " + M("P(x) = " + poly([-k, Y - k * N0, N0 * Y])) + ". Le maximum est pour " + M("x = -\\frac{b}{2a}") + " = ?", xs, M("x = \\frac{" + (Y - k * N0) + "}{" + 2 * k + "} = " + xs) + "."), GS("Nombre total ?", N0 + xs, M(N0 + " + " + xs + " = " + (N0 + xs)) + ".")] }); }
if (R.rand() < 0.5) { const S = 2 * R.int(6, 25);
return Object.assign(QV("La somme de deux nombres vaut " + M(S) + ". Quel est le plus grand produit possible de ces deux nombres ?", S * S / 4, "Nombres " + M("x") + " et " + M(S + " - x") + " : produit " + M("x(" + S + " - x)") + ", maximal pour " + M("x = " + S / 2) + " : " + M(S * S / 4) + ".", { traps: [TRAP(S / 2, "C'est la valeur de chacun des deux nombres. On demande leur produit.")] }), { ctx: "nombres", guide: [
GS("Si le premier nombre est " + M("x") + ", le second est " + M(S + " - x") + ". Le produit " + M("P(x) = x(" + S + " - x)") + " est maximal au sommet : " + M("x") + " = ?", S / 2, M("x = \\frac{" + S + "}{2} = " + S / 2) + " : les deux nombres sont égaux."), GS("Produit maximal ?", S * S / 4, M(S / 2 + " \\cdot " + S / 2 + " = " + S * S / 4) + ".")] }); }
const dd = 2 * R.int(3, 12);
return Object.assign(QV("Deux nombres ont une différence de " + M(dd) + ". Quel est le plus petit produit possible de ces deux nombres ?", -(dd * dd) / 4, "Nombres " + M("x") + " et " + M("x + " + dd) + " : produit " + M("x^2 + " + dd + "x") + ", minimal pour " + M("x = " + -dd / 2) + " : " + M(par(-dd / 2) + " \\cdot " + dd / 2 + " = " + -(dd * dd) / 4) + ".", { traps: [TRAP(dd * dd / 4, "Le produit minimal est négatif : les deux nombres sont de signes contraires."), TRAP(-dd / 2, "C'est l'un des deux nombres. On demande leur produit.")] }), { ctx: "nombres", guide: [
GS("Nombres " + M("x") + " et " + M("x + " + dd) + " : produit " + M("P(x) = x^2 + " + dd + "x") + ". Minimum en " + M("x = -\\frac{b}{2a}") + " = ?", -dd / 2, M("x = -\\frac{" + dd + "}{2} = " + -dd / 2) + " : les nombres sont " + M(-dd / 2) + " et " + M(dd / 2) + "."), GS("Produit minimal ?", -(dd * dd) / 4, M(par(-dd / 2) + " \\cdot " + dd / 2 + " = " + -(dd * dd) / 4) + ".")] }); },
] },
{ id: "statfreq", theme: "no", label: "Effectifs, fréquences, diagramme circulaire", ex: "f = \\frac{\\text{effectif}}{\\text{effectif total}}", CH: null, MP: [13, "S2"], codesMP: "S4\\.AD\\.0[1234]",
hint: "Fréquence = effectif ÷ effectif total. Angle d'un secteur = fréquence × 360°.",
lesson: ["Effectifs et fréquences", "La fréquence est la part d'une valeur dans l'ensemble.", "Fréquence \\(= \\frac{\\text{effectif}}{\\text{effectif total}}\\) (souvent en \\(\\%\\)). Effectif cumulé : somme des effectifs jusqu'à la valeur. Diagramme circulaire : angle \\(= \\text{fréquence} \\cdot 360°\\).", ["8 élèves sur 25 : \\(32\\,\\%\\)", "6 sur 24 : angle \\(\\frac{6}{24} \\cdot 360° = 90°\\)"], "La somme des fréquences vaut toujours \\(100\\,\\%\\)."],
g: [
() => { const N = R.pick([20, 25, 40, 50]), k = R.int(2, N / 2); return QV((N > 28 ? "Sur " + M(N) + " apprentis interrogés, " : "Dans une classe de " + M(N) + " apprentis, ") + M(k) + " viennent en train. Quelle est la fréquence de cette modalité, en pour cent (donne seulement le nombre) ?", fx(100 * k / N), M("\\frac{" + k + "}{" + N + "} = " + dec(k / N) + " = " + dec(fx(100 * k / N)) + "\\,\\%") + "."); },
() => { const es = [0, 0, 0, 0, 0].map(() => R.int(1, 9)), v = R.int(1, 3), s = es.slice(0, v + 1).reduce((x, y) => x + y, 0); return QV("Nombre de retards relevés dans une classe : " + es.map((e, i) => M(i) + " retard" + (i > 1 ? "s" : "") + " : " + M(e) + " apprentis").join(" ; ") + ". Combien d'apprentis ont eu au plus " + M(v) + " retard" + (v > 1 ? "s" : "") + " (effectif cumulé) ?", s, M(es.slice(0, v + 1).join(" + ") + " = " + s) + ".", { }); },
() => { const N = R.pick([24, 30, 36, 40, 60, 72]), u = 360 / N, k = R.int(2, N / 3); return QV("Sur " + M(N) + " personnes interrogées, " + M(k) + " ont choisi la réponse A. Dans un diagramme circulaire, quel est l'angle du secteur A (en degrés) ?", k * u, M("\\frac{" + k + "}{" + N + "} \\cdot 360° = " + dec(k * u) + "°") + "."); },
] },
{ id: "quartiles", theme: "no", label: "Étendue, médiane, quartiles", ex: "Q_3 - Q_1", CH: null , MP: [13, "S2"], codesMP: "S4\\.AD\\.0[68]",
hint: "Trie d'abord la série. Étendue : max − min. Q1 et Q3 sont les médianes de chaque moitié.",
lesson: ["Étendue et quartiles", "Ces indicateurs décrivent la dispersion d'une série.", "Série triée. Étendue : \\(\\max - \\min\\). Médiane : valeur du milieu (moyenne des deux valeurs centrales si l'effectif est pair). \\(Q_1\\) et \\(Q_3\\) : médianes de la moitié inférieure et de la moitié supérieure (effectif impair : on laisse la médiane de côté). Écart interquartile : \\(Q_3 - Q_1\\).", ["2, 3, 5, 8, 9 : étendue 7, médiane 5", "2, 3, 5, 8, 9, 11, 12 : médiane 8 ; moitiés 2, 3, 5 et 9, 11, 12 : \\(Q_1 = 3\\), \\(Q_3 = 11\\)", "Boîte à moustaches : min, \\(Q_1\\), médiane, \\(Q_3\\), max"], "Il faut toujours trier la série avant de chercher la médiane ou les quartiles."],
g: [
() => { const xs = [0, 0, 0, 0, 0, 0, 0].map(() => R.int(2, 40)), mn = Math.min(...xs), mx = Math.max(...xs); if (mn === mx) return GEN.quartiles(1); return QV("Quelle est l'étendue de la série " + xs.join(" ; ") + " ?", mx - mn, M(mx + " - " + mn + " = " + (mx - mn)) + "."); },
() => { const xs = [0, 0, 0, 0, 0, 0, 0, 0].map(() => R.int(2, 30)), s = xs.slice().sort((x, y) => x - y); return QV("Quelle est la médiane de la série " + xs.join(" ; ") + " ?", (s[3] + s[4]) / 2, "Série triée : " + s.join(" ; ") + ". Effectif pair : " + M("\\frac{" + s[3] + " + " + s[4] + "}{2} = " + dec((s[3] + s[4]) / 2)) + "."); },
() => { const s = pickN(Array.from({ length: 38 }, (_, i) => i + 2), 11).sort((x, y) => x - y); return QV("Série triée de 11 valeurs : " + s.join(" ; ") + ". Calcule l'écart interquartile " + M("Q_3 - Q_1") + ".", s[8] - s[2], "Médiane : 6e valeur (" + M(s[5]) + "). " + M("Q_1") + " : médiane des 5 premières, " + M(s[2]) + ". " + M("Q_3") + " : médiane des 5 dernières, " + M(s[8]) + ". Écart : " + M(s[8] + " - " + s[2] + " = " + (s[8] - s[2])) + "."); },
] },
{ id: "modexp", theme: "fa", label: "Croissance exponentielle", ex: "C_n = C_0 \\cdot (1 + t)^n", CH: [13], MP: null, codesMATU: "2\\.FO\\.12a",
hint: "Augmenter de t % chaque année, c'est multiplier chaque année par (1 + t/100) : après n ans, par (1 + t/100)ⁿ.",
lesson: ["Modèle exponentiel", "Une grandeur multipliée par le même facteur à chaque étape croît exponentiellement.", "\\(N(t) = N_0 \\cdot a^t\\). Intérêts composés : \\(C_n = C_0 (1 + \\frac{t}{100})^n\\). Doublement tous les \\(T\\) : \\(N = N_0 \\cdot 2^{t/T}\\). Pour trouver un temps, on utilise un logarithme.", ["1000 CHF à \\(10\\,\\%\\) pendant 2 ans : \\(1000 \\cdot 1{,}1^2 = 1210\\) CHF", "Doublement toutes les 3 h : en 12 h, \\(\\cdot\\,2^4 = 16\\)"], "\\(+10\\,\\%\\) pendant 2 ans ne fait pas \\(+20\\,\\%\\), mais \\(+21\\,\\%\\)."],
g: [
() => { const C = 1000 * R.int(1, 9), t = R.pick([2, 4, 5, 10, 20]); return QV("On place " + M(nb(C)) + " CHF à " + M(t + "\\,\\%") + " par an (intérêts composés). Quel est le capital après 2 ans (en CHF) ?", fx(C * (1 + t / 100) ** 2, 2), M(nb(C) + " \\cdot " + dec(1 + t / 100) + "^2 = " + nb(fx(C * (1 + t / 100) ** 2, 2))) + " CHF.", { traps: [TRAP(C * (1 + 2 * t / 100), "Intérêts composés : la 2e année, les intérêts de la 1re rapportent aussi. On multiplie deux fois par " + M(dec(1 + t / 100)) + "."), TRAP(C * (1 + t / 100), "C'est le capital après un an. Il reste encore une année.")], guide: [GS("Coefficient multiplicateur par an ?", 1 + t / 100, M(dec(1 + t / 100)) + "."), GS("Après 1 an ?", fx(C * (1 + t / 100), 2), M(nb(fx(C * (1 + t / 100), 2))) + " CHF."), GS("Après 2 ans ?", fx(C * (1 + t / 100) ** 2, 2), M(nb(fx(C * (1 + t / 100) ** 2, 2))) + " CHF.")] }); },
() => { const N = 100 * R.int(1, 9), T = R.int(2, 6), n = R.int(3, 6); return QV("Une population de " + M(N) + " bactéries double toutes les " + M(T) + " heures. Combien y en a-t-il après " + M(T * n) + " heures ?", N * 2 ** n, M(T * n + " : " + T + " = " + n) + " doublements : " + M(N + " \\cdot 2^{" + n + "} = " + nb(N * 2 ** n)) + ".", { traps: [TRAP(N * 2 * n, "Doubler " + n + " fois, c'est multiplier par " + M("2^{" + n + "}") + ", pas par " + M("2 \\cdot " + n) + "."), TRAP(N * 2 ** (T * n), "Il n'y a pas " + (T * n) + " doublements : un doublement dure " + T + " heures.")], guide: [GS("Nombre de doublements : " + M(T * n + " : " + T) + " = ?", n, M(n) + "."), GS(M("2^{" + n + "}") + " = ?", 2 ** n, M(2 ** n) + "."), GS("Population : " + M(N + " \\cdot " + 2 ** n) + " = ?", N * 2 ** n, M(nb(N * 2 ** n)) + ".")] }); },
() => { const T = R.int(2, 9), n = R.int(3, 6); return QV("Une grandeur double tous les " + M(T) + " ans : " + M("N(t) = N_0 \\cdot 2^{t/" + T + "}") + ". Au bout de combien d'années aura-t-elle été multipliée par " + M(2 ** n) + " ?", T * n, M("2^{t/" + T + "} = " + 2 ** n + " = 2^{" + n + "}") + ", donc " + M("\\frac{t}{" + T + "} = " + n) + " et " + M("t = " + T * n) + " ans.", { traps: [TRAP(n, "C'est le nombre de doublements. Chaque doublement dure " + M(T) + " ans.")], guide: [GS(M(2 ** n) + " = " + M("2^{?}") + " : nombre de doublements ?", n, M(n) + "."), GS("Durée : " + M(n + " \\cdot " + T) + " = ?", T * n, M(T * n) + " ans.")] }); },
] },
{ id: "compo", theme: "fa", label: "Composer des fonctions", ex: "(f \\circ g)(x) = f(g(x))", CH: [13], MP: null, codesMATU: "2\\.FO\\.01[ab]",
hint: "(f ∘ g)(x) = f(g(x)) : on applique d'abord g, puis f au résultat.",
lesson: ["Composition", "Composer, c'est enchaîner deux fonctions.", "\\((f \\circ g)(x) = f(g(x))\\) : on calcule d'abord \\(g(x)\\), puis on lui applique \\(f\\). En général \\(f \\circ g \\ne g \\circ f\\).", ["\\(f(x) = 2x + 1\\), \\(g(x) = x^2\\) : \\((f \\circ g)(3) = f(9) = 19\\)", "\\((g \\circ f)(3) = g(7) = 49\\)"], "Dans \\(f \\circ g\\), c'est \\(g\\) qui agit en premier."],
g: [
() => { const a = R.int(2, 5), b = R.nz(-5, 5), c = R.nz(-4, 4), k = R.int(-3, 3); return QV("Soit " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = x^2" + sg(c)) + ". Calcule " + M("(f \\circ g)(" + k + ")") + ".", a * (k * k + c) + b, M("g(" + k + ") = " + (k * k + c)) + ", puis " + M("f(" + (k * k + c) + ") = " + (a * (k * k + c) + b)) + ".", { traps: [TRAP((a * k + b) ** 2 + c, "Ça, c'est " + M("(g \\circ f)(" + k + ")") + ". Pour " + M("f \\circ g") + ", on applique d'abord " + M("g") + ", puis " + M("f") + ".")], guide: [GS("D'abord " + M("g(" + k + ")") + " = ?", k * k + c, M(k + "^2" + sg(c) + " = " + (k * k + c)) + "."), GS("Puis " + M("f(" + (k * k + c) + ")") + " = ?", a * (k * k + c) + b, M(a * (k * k + c) + b) + ".")] }); },
() => { const a = R.int(2, 4), b = R.nz(-4, 4), c = R.nz(-5, 5), cs = [a * a, 2 * a * b, b * b + c]; return { guide: [GS(M("(g \\circ f)(x) = (" + lin(a, b) + ")^2" + sg(c)) + ". Coefficient de " + M("x^2") + " ?", a * a, M(a * a) + "."), GS("Coefficient de x (double produit) ?", 2 * a * b, M(2 * a * b) + "."), GS("Terme constant ?", b * b + c, M(b * b + c) + "."), { ask: "Expression développée ?", spec: { kind: "expr", expr: pex(cs), form: "expanded" }, sol: M(poly(cs)) + "." }], q: "Soit " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = x^2" + sg(c)) + ". Donne l'expression développée de " + M("(g \\circ f)(x)") + ".", spec: { kind: "expr", expr: pex(cs), form: "expanded" }, sol: M("(" + lin(a, b) + ")^2" + sg(c) + " = " + poly(cs)) + "." }; },
() => { const a = R.int(2, 4), b = R.nz(-4, 4), c = R.nz(-4, 4), k = R.int(-3, 3), fg = a * (k * k + c) + b, gf = (a * k + b) ** 2 + c; return QV("Soit " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = x^2" + sg(c)) + ". Calcule " + M("(f \\circ g)(" + k + ") - (g \\circ f)(" + k + ")") + ".", fg - gf, M("(f \\circ g)(" + k + ") = f(" + (k * k + c) + ") = " + fg) + " et " + M("(g \\circ f)(" + k + ") = g(" + (a * k + b) + ") = " + gf) + ". Différence : " + M(fg - gf) + ".", { traps: [TRAP(gf - fg, "Attention à l'ordre de la soustraction : " + M("(f \\circ g)") + " moins " + M("(g \\circ f)") + ".")], guide: [GS(M("(f \\circ g)(" + k + ")") + " = ?", fg, M("f(" + (k * k + c) + ") = " + fg) + "."), GS(M("(g \\circ f)(" + k + ")") + " = ?", gf, M("g(" + (a * k + b) + ") = " + gf) + "."), GS("Différence ?", fg - gf, M(fg - gf) + ".")] }); },
] },
);



const assocAngle = (t) => (/180° - /.test(t) ? [140, "180° − α"] : /180° \+/.test(t) ? [220, "180° + α"] : /90° - /.test(t) ? [50, "90° − α"] : /90° \+/.test(t) ? [130, "90° + α"] : [-40, "−α"]);
const cubicF = (m, s, c) => (x) => s * ((x - m) ** 3 - 3 * (x - m)) + c;
const degT = (v) => v + "°";
FINE.push(
{ id: "eqspec", theme: "fa", label: "Équations impossibles ou indéterminées", ex: "2x + 3 = 2x + 5", CH: [12], MP: [12, "S1"], codesMATU: "1\\.AL\\.04c",
hint: "Si les x disparaissent : une égalité fausse (0 = 2) signifie aucune solution ; une égalité vraie (0 = 0), tous les nombres sont solutions.",
lesson: ["Cas particuliers", "Une équation du premier degré n'a pas toujours une solution unique.", "Quand les termes en \\(x\\) s'éliminent : si l'on obtient une égalité fausse, l'équation est impossible (aucune solution) ; si l'on obtient une égalité vraie, elle est indéterminée (tout nombre est solution).", ["\\(2x + 3 = 2x + 5 \\iff 3 = 5\\) : aucune solution", "\\(2(x + 3) = 2x + 6 \\iff 6 = 6\\) : tous les réels"], "« Aucune solution » et « \\(x = 0\\) » ne sont pas la même chose."],
g: [
() => { const a = R.int(2, 9), b = R.int(1, 9); if (R.rand() < 0.5) { const c = b + R.nz(-5, 5); return { q: "Résous : " + M(a + "x + " + b + " = " + a + "x + " + c) + ". Écris « aucune » si l'équation n'a pas de solution.", spec: { kind: "set", values: [] }, sol: "Les termes en " + M("x") + " s'éliminent : " + M(b + " = " + c) + " est faux. Aucune solution." }; } const c = a + R.int(1, 4), s = R.int(-5, 6), e = b - (c - a) * s; return { q: "Résous : " + M(a + "x + " + b + " = " + lin(c, e)) + ". Écris « aucune » si l'équation n'a pas de solution.", spec: { kind: "set", values: [s] }, sol: M(b - e + " = " + (c - a) + "x") + ", donc " + M("x = " + s) + "." }; },
() => { const a = R.int(2, 6), b = R.int(1, 7); if (R.rand() < 0.5) { const c = a * b + R.nz(-6, 6); if (c <= 0) return GEN.eqspec(2); return { q: "Résous : " + M(a + "(x + " + b + ") = " + a + "x + " + c) + ". Écris « aucune » si l'équation n'a pas de solution.", spec: { kind: "set", values: [] }, sol: M(a + "x + " + a * b + " = " + a + "x + " + c) + " donne " + M(a * b + " = " + c) + " : faux. Aucune solution." }; } const s = R.int(-5, 6), c = a * b - s; return { q: "Résous : " + M(a + "(x + " + b + ") = " + lin(a + 1, c)) + ". Écris « aucune » si l'équation n'a pas de solution.", spec: { kind: "set", values: [s] }, sol: M(a + "x + " + a * b + " = " + lin(a + 1, c)) + ", donc " + M("x = " + s) + "." }; },
() => { const a = R.int(2, 7), b = R.int(1, 8); return QV("Pour quelle valeur de " + M("k") + " l'équation " + M(a + "(x + " + b + ") - x = " + (a - 1 === 1 ? "" : a - 1) + "x + k") + " est-elle vérifiée par tous les nombres ?", a * b, M((a - 1 === 1 ? "" : a - 1) + "x + " + a * b + " = " + (a - 1 === 1 ? "" : a - 1) + "x + k") + " : il faut " + M("k = " + a * b) + "."); },
] },
{ id: "bicarre", theme: "fa", label: "Équations bicarrées", ex: "x^4 - 5x^2 + 4 = 0", CH: [12], MP: null, codesMATU: "1\\.AL\\.06c",
hint: "Pose X = x² : l'équation devient du 2e degré en X. Reviens ensuite à x : x² = X n'a de solutions que si X ≥ 0.",
lesson: ["Équations bicarrées", "Une équation en \\(x^4\\) et \\(x^2\\) est du 2e degré « déguisée ».", "On pose \\(X = x^2\\), on résout \\(aX^2 + bX + c = 0\\), puis on revient à \\(x\\) : \\(x^2 = X\\) donne \\(x = \\pm\\sqrt{X}\\) si \\(X \\ge 0\\), et rien si \\(X < 0\\).", ["\\(x^4 - 5x^2 + 4 = 0\\) : \\(X = 1\\) ou \\(X = 4\\), donc \\(x = \\pm 1\\) ou \\(x = \\pm 2\\)", "\\(x^4 + 3x^2 - 4 = 0\\) : \\(X = 1\\) ou \\(X = -4\\), donc \\(x = \\pm 1\\)"], "N'oublie pas de revenir à \\(x\\) : les solutions ne sont pas les valeurs de \\(X\\)."],
g: [
() => { const p = R.int(1, 4), q = p + R.int(1, 3); return { q: "Résous : " + M(poly([1, 0, -(p * p + q * q), 0, p * p * q * q]) + " = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-q, -p, p, q] }, sol: "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ", donc " + M("x = \\pm " + p) + " ou " + M("x = \\pm " + q) + "." }; },
() => { const p = R.int(1, 5), n = R.int(1, 6); return { q: "Résous : " + M(poly([1, 0, n - p * p, 0, -n * p * p]) + " = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-p, p] }, sol: "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + -n) + " (impossible). Donc " + M("x = \\pm " + p) + "." }; },
() => { if (R.rand() < 0.5) { const p = R.int(2, 7); return { q: "Résous : " + M("x^4 - " + p * p + "x^2 = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-p, 0, p] }, sol: M("x^2(x^2 - " + p * p + ") = 0") + " : " + M("x = 0") + " ou " + M("x = \\pm " + p) + "." }; } const a = R.pick([2, 3]), q = R.int(1, 3); return { q: "Résous : " + M(poly([a * a, 0, -(a * a * q * q + 1), 0, q * q]) + " = 0") + ". Donne toutes les solutions, séparées par « ; ».", spec: { kind: "set", values: [-q, -1 / a, 1 / a, q] }, canon: -q + " ; -1/" + a + " ; 1/" + a + " ; " + q, sol: "Avec " + M("X = x^2") + " : " + M("X = \\frac{1}{" + a * a + "}") + " ou " + M("X = " + q * q) + ", donc " + M("x = \\pm \\frac{1}{" + a + "}") + " ou " + M("x = \\pm " + q) + "." }; },
] },
{ id: "lectgraph", theme: "fa", label: "Lire un graphique : zéros, variations, équations", ex: "f(x) = k", CH: [12], MP: [12, "S2"], codesMATU: "1\\.FO\\.04[bcd]",
hint: "Zéros : là où la courbe coupe l'axe des x. Variations : la courbe monte ou descend. f(x) = k : points de la courbe à la hauteur k.",
lesson: ["Lire un graphique", "Le graphe contient toutes les informations sur la fonction.", "Zéros : abscisses des points sur l'axe des \\(x\\). La fonction est croissante là où la courbe monte (de gauche à droite). Les solutions de \\(f(x) = k\\) sont les abscisses des points d'intersection avec la droite horizontale \\(y = k\\).", ["La courbe coupe l'axe en \\(-1\\) et \\(3\\) : zéros \\(-1\\) et \\(3\\)", "La droite \\(y = 2\\) coupe la courbe 3 fois : 3 solutions"], "Un maximum se lit sur l'axe des \\(y\\) ; la valeur de \\(x\\) où il est atteint se lit sur l'axe des \\(x\\)."],
g: [
() => { const a = R.pick([0.5, -0.5, 1, -1]), p = R.int(-4, 1), q = p + (Math.abs(a) === 1 ? R.pick([2, 3, 4]) : R.pick([2, 3, 4, 5, 6])); if (q > 5) return GEN.lectgraph(1); const big = R.rand() < 0.5; return { q: "La courbe représente une fonction " + M("f") + ". Quel est son plus " + (big ? "grand" : "petit") + " zéro ?", spec: { kind: "value", value: big ? q : p }, sol: "La courbe coupe l'axe des " + M("x") + " en " + M(p) + " et en " + M(q) + ".", fig: FIG.plot([{ f: (x) => a * (x - p) * (x - q) }], [], { numbers: true, yr: [-6, 6] }) }; },
() => { const m = R.int(-2, 2), s = R.pick([1, 1.5]), c = R.int(-1, 1), mx = R.rand() < 0.5; return { q: "La courbe représente une fonction " + M("f") + ". " + (mx ? "Pour quelle valeur de " + M("x") + " atteint-elle son maximum local (le sommet de la « bosse ») ?" : "Elle est décroissante entre deux valeurs de " + M("x") + ". Quelle est la plus grande des deux ?"), spec: { kind: "value", value: mx ? m - 1 : m + 1 }, sol: "La courbe monte jusqu'en " + M("x = " + (m - 1)) + ", descend jusqu'en " + M("x = " + (m + 1)) + ", puis remonte.", fig: FIG.plot([{ f: cubicF(m, s, c) }], [], { numbers: true, yr: [-6, 6] }) }; },
() => { const m = R.int(-2, 2), s = R.pick([1, 1.5]), c = R.int(-1, 1), hi = 2 * s + c, lo = -2 * s + c; let k; do k = R.int(-5, 5); while (k === hi || k === lo); const n = k < hi && k > lo ? 3 : 1; return { q: "La courbe représente une fonction " + M("f") + " (elle continue de monter à droite et de descendre à gauche). Combien de solutions l'équation " + M("f(x) = " + k) + " a-t-elle ? La droite " + M("y = " + k) + " est tracée en pointillé.", spec: { kind: "value", value: n }, sol: "La droite horizontale " + M("y = " + k) + " coupe la courbe en " + M(n) + " point" + (n > 1 ? "s" : "") + ".", fig: FIG.plot([{ f: cubicF(m, s, c) }], [], { numbers: true, yr: [-6, 6], hlines: [k] }) }; },
] },
{ id: "affzero", theme: "fa", label: "Zéro et signe d'une fonction du premier degré", ex: "f(x) = 2x - 6 > 0 \\iff x > 3", CH: [12], MP: [13, "S1"], codesMATU: "1\\.FO\\.05d",
hint: "Zéro : résous ax + b = 0. Si a > 0, f est négative avant le zéro et positive après ; si a < 0, c'est le contraire.",
lesson: ["Zéro et signe", "Une fonction du premier degré change de signe une seule fois, en son zéro.", "Zéro : \\(x = -\\frac{b}{a}\\). Si \\(a > 0\\), la fonction est croissante : négative avant le zéro, positive après. Si \\(a < 0\\), elle est positive avant, négative après.", ["\\(f(x) = 2x - 6\\) : zéro \\(3\\), \\(f(x) > 0\\) pour \\(x > 3\\)", "\\(f(x) = -2x + 6\\) : zéro \\(3\\), \\(f(x) > 0\\) pour \\(x < 3\\)"], "En divisant par un nombre négatif, le sens de l'inégalité change."],
g: [
() => { const a = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = R.nz(-12, 12); return QV("Détermine le zéro de " + M("f(x) = " + lin(a, b)) + ".", -b / a, M(lin(a, b) + " = 0") + " donne " + M("x = " + frac(-b, a)) + "."); },
() => { const a = R.int(2, 6), z = R.int(-6, 6); return { q: "Soit " + M("f(x) = " + lin(a, -a * z)) + ". Pour quelles valeurs de " + M("x") + " a-t-on " + M("f(x) > 0") + " ? Réponds par exemple « x > 4 » ou « x < -3 ».", spec: { kind: "ineq", op: ">", value: z }, sol: "Zéro : " + M(z) + ". La pente est positive : " + M("f(x) > 0") + " pour " + M("x > " + z) + "." }; },
() => { const a = -R.int(2, 6), z = R.int(-6, 6); return { q: "Soit " + M("f(x) = " + lin(a, -a * z)) + ". Pour quelles valeurs de " + M("x") + " a-t-on " + M("f(x) > 0") + " ? Réponds par exemple « x > 4 » ou « x < -3 ».", spec: { kind: "ineq", op: "<", value: z }, sol: "Zéro : " + M(z) + ". La pente est négative : " + M("f(x) > 0") + " pour " + M("x < " + z) + "." }; },
] },
{ id: "f2formes", theme: "fa", label: "Formes d'une fonction du 2e degré", ex: "x^2 - 6x + 5 = (x - 3)^2 - 4", CH: [12], MP: [13, "S1"], codesMATU: "1\\.FO\\.07c",
hint: "Forme canonique a(x − h)² + k : (h ; k) est le sommet. Pour l'obtenir, h = −b/(2a) et k = f(h).",
lesson: ["Trois formes", "Une même fonction du 2e degré s'écrit de trois façons.", "Développée : \\(ax^2 + bx + c\\) (ordonnée à l'origine \\(c\\)). Factorisée : \\(a(x - x_1)(x - x_2)\\) (zéros). Canonique : \\(a(x - h)^2 + k\\) (sommet \\((h \\, ; k)\\), avec \\(h = -\\frac{b}{2a}\\) et \\(k = f(h)\\)).", ["\\((x - 3)^2 - 4 = x^2 - 6x + 5\\)", "\\(x^2 - 6x + 5 = (x - 1)(x - 5)\\) : sommet en \\(h = 3\\), \\(k = -4\\)"], "Dans \\(a(x - h)^2 + k\\), attention au signe : \\((x + 2)^2\\) correspond à \\(h = -2\\)."],
g: [
() => { const a = R.pick([1, 2, -1, -2, 3, 0.5, -0.5]), h = R.nz(-4, 4), k = R.nz(-6, 6); return QX("Développe et réduis : " + M((a === 1 ? "" : a === -1 ? "-" : ratT(a)) + "(x" + sg(-h) + ")^2" + sg(k)), pex([a, -2 * a * h, a * h * h + k]), M(poly([a, -2 * a * h, a * h * h + k])), { form: "expanded" }); },
() => { const h = R.nz(-5, 5), k = R.nz(-8, 8); return QV("On écrit " + M(poly([1, -2 * h, h * h + k])) + " sous la forme " + M("(x - h)^2 + k") + ". Que vaut " + M("k") + " ?", k, M("h = " + h) + " et " + M("(x" + sg(-h) + ")^2 = " + poly([1, -2 * h, h * h])) + ", donc " + M("k = " + (h * h + k) + " - " + h * h + " = " + k) + "."); },
() => { const a = R.pick([1, 2, -1, -2, 0.5, -0.5, 3]), p = R.int(-5, 3), q = p + 2 * R.int(1, 3), h = (p + q) / 2, k = -a * ((q - p) / 2) ** 2; if (p === 0 || q === 0) return GEN.f2formes(3); return QV("Soit " + M("f(x) = " + (a === 1 ? "" : a === -1 ? "-" : ratT(a)) + "(x" + sg(-p) + ")(x" + sg(-q) + ")") + ". Dans la forme canonique " + M("a(x - h)^2 + k") + ", que vaut " + M("k") + " ?", k, "Le sommet est au milieu des zéros : " + M("h = " + h) + ". " + M("k = f(" + h + ") = " + k) + "."); },
] },
{ id: "f2trois", theme: "fa", label: "Parabole passant par trois points", ex: "f(0) = 1, \; f(1) = 2, \; f(-1) = 6", CH: [12], MP: [13, "S1"], codesMATU: "1\\.FO\\.08c",
hint: "Écris f(x) = ax² + bx + c et remplace les coordonnées de chaque point : tu obtiens un système.",
lesson: ["Trois points, une parabole", "Trois points non alignés déterminent une fonction du 2e degré.", "On pose \\(f(x) = ax^2 + bx + c\\). Chaque point donne une équation ; le point d'abscisse 0 donne directement \\(c\\). On résout ensuite le système pour \\(a\\) et \\(b\\).", ["\\((0 \\, ; 1)\\) : \\(c = 1\\)", "\\((1 \\, ; 2)\\) et \\((-1 \\, ; 6)\\) : \\(a + b = 1\\) et \\(a - b = 5\\), donc \\(a = 3\\), \\(b = -2\\)"], "Vérifie le résultat en recalculant l'image de chacun des trois points."],
g: [0, 1, 2].map((t) => () => { const a = R.pick([1, 2, 3, -1, -2, 0.5, -0.5]), b = R.nz(-4, 4), c = R.nz(-5, 5), xs = [[0, 1, -1], [0, 1, 2], [-1, 1, 2]][t], f = (x) => a * x * x + b * x + c; return QX("Une parabole passe par les points " + xs.map((x, i) => M("ABC"[i] + "(" + x + " \\, ; " + ratT(f(x)) + ")")).join(", ") + ". Détermine l'expression développée de la fonction " + M("f(x)") + ".", pex([a, b, c]), "Avec " + M("f(x) = ax^2 + bx + c") + ", les trois points donnent un système dont la solution est " + M("a = " + ratT(a) + ",\\ b = " + b + ",\\ c = " + c) + " : " + M("f(x) = " + poly([a, b, c])) + ".", { form: "expanded" }); }) },
{ id: "interpar", theme: "fa", label: "Intersections de courbes", ex: "x^2 - 1 = -x^2 + 2x + 3", CH: [12], MP: null, codesMATU: "1\\.FO\\.09c|1\\.FO\\.11c",
hint: "Égale les deux expressions, ramène tout d'un côté et résous. Le nombre de solutions est le nombre de points d'intersection.",
lesson: ["Intersections", "Deux courbes se coupent là où les deux fonctions ont la même image.", "On résout \\(f(x) = g(x)\\). Pour deux paraboles, on obtient une équation de degré 2 au plus. Le discriminant indique le nombre de points d'intersection : 2, 1 ou 0.", ["\\(x^2 - 1 = -x^2 + 2x + 3 \\iff 2x^2 - 2x - 4 = 0\\) : \\(x = -1\\) ou \\(x = 2\\)", "\\(\\frac{1}{x} = -x + 2 \\iff x^2 - 2x + 1 = 0\\) : un seul point"], "Les solutions sont les abscisses ; pour les ordonnées, il faut encore calculer les images."],
g: [
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - 2 * (p + q), c1 = c2 + 2 * p * q; return { q: "Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + poly([1, b1, c1])) + " et " + M("g(x) = " + poly([-1, b2, c2])) + ". Sépare-les par « ; ».", spec: { kind: "set", values: [p, q] }, sol: M("f(x) = g(x) \\iff " + poly([2, -2 * (p + q), 2 * p * q]) + " = 0 \\iff 2(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." }; },
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - (p + q), c1 = c2 + p * q; return { q: "Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + poly([2, b1, c1])) + " et " + M("g(x) = " + poly([1, b2, c2])) + ". Sépare-les par « ; ».", spec: { kind: "set", values: [p, q] }, sol: M("f(x) = g(x) \\iff " + poly([1, -(p + q), p * q]) + " = 0 \\iff (" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + "." }; },
() => { const m = R.nz(-5, 5), n = Math.abs(m) < 2 ? 0 : Math.abs(m) === 2 ? 1 : 2; return QV("Combien de points d'intersection l'hyperbole " + M("y = \\frac{1}{x}") + " et la droite " + M("y = -x" + sg(m)) + " ont-elles ?", n, M("\\frac{1}{x} = -x" + sg(m) + " \\iff x^2" + sg(-m).replace(/(\d+)$/, "$1x") + " + 1 = 0") + ", " + M("\\Delta = " + (m * m - 4)) + " : " + (n === 0 ? "aucun point." : n === 1 ? "un seul point (la droite est tangente)." : "deux points.")); },
] },
{ id: "modaff", theme: "fa", label: "Modéliser avec une fonction du premier degré", ex: "C(n) = 40 + 6n", CH: [12], MP: [13, "S1"], codesMATU: "1\\.FO\\.12[ad]",
hint: "Prix fixe + prix par unité × nombre d'unités : c'est une fonction f(x) = ax + b. Pour comparer deux offres, égale-les.",
lesson: ["Modéliser avec une droite", "Un tarif « fixe + par unité » est une fonction du premier degré.", "\\(C(n) = b + a \\cdot n\\) : \\(b\\) est la part fixe, \\(a\\) le prix par unité. Pour comparer deux offres, on résout \\(C_1(n) = C_2(n)\\) : c'est le point d'intersection des deux droites.", ["Abonnement 40 CHF + 6 CHF par entrée : \\(C(10) = 100\\) CHF", "\\(10n = 40 + 6n \\iff n = 10\\) : l'abonnement est avantageux dès la 11e entrée"], "Vérifie que la réponse a un sens : un nombre d'entrées est un entier."],
g: [
() => { const F = 5 * R.int(4, 16), p = R.int(3, 9), n = R.int(5, 20); return QV("Une piscine propose un abonnement à " + M(F) + " CHF, puis " + M(p) + " CHF par entrée. Combien paie-t-on en tout pour " + M(n) + " entrées (en CHF) ?", F + p * n, M("C(n) = " + F + " + " + p + "n") + " : " + M("C(" + n + ") = " + (F + p * n)) + " CHF."); },
() => { const p1 = R.int(8, 14), p2 = p1 - R.int(2, 5), F = R.int(25, 90), n = Math.floor(F / (p1 - p2)) + 1; return QV("Sans abonnement, l'entrée coûte " + M(p1) + " CHF. Avec un abonnement à " + M(F) + " CHF, elle coûte " + M(p2) + " CHF. À partir de combien d'entrées l'abonnement est-il strictement plus avantageux ?", n, M(F + " + " + p2 + "n < " + p1 + "n \\iff n > " + frac(F, p1 - p2)) + " : à partir de " + M(n) + " entrées."); },
() => { const x = 50 * R.int(1, 8), fa = 10 * R.int(3, 9), fb = fa + x / 5; return QV("Location d'une voiture pour un jour. Offre A : " + M(fa) + " CHF plus " + M("0{,}50") + " CHF par km. Offre B : " + M(fb) + " CHF plus " + M("0{,}30") + " CHF par km. Pour quelle distance (en km) les deux offres coûtent-elles le même prix ?", x, M(fa + " + 0{,}5x = " + fb + " + 0{,}3x \\iff 0{,}2x = " + (fb - fa)) + ", donc " + M("x = " + x) + " km. Au-delà, l'offre B est plus avantageuse."); },
] },
{ id: "trigexact", theme: "es", label: "Valeurs exactes, pente et angle", ex: "\\sin 30° = \\frac{1}{2}", CH: [12], MP: [12, "S2"], codesMATU: "1\\.GE\\.05e|1\\.GE\\.06b",
hint: "sin 30° = cos 60° = 1/2 ; sin 60° = cos 30° = √3/2 ; sin 45° = cos 45° = √2/2 ; tan 45° = 1. Pente = tan de l'angle.",
lesson: ["Valeurs exactes ; pente", "Trois angles ont des rapports trigonométriques à connaître.", "\\(\\sin 30° = \\frac{1}{2}\\), \\(\\cos 30° = \\frac{\\sqrt{3}}{2}\\), \\(\\sin 45° = \\cos 45° = \\frac{\\sqrt{2}}{2}\\), \\(\\tan 45° = 1\\), \\(\\sin 60° = \\frac{\\sqrt{3}}{2}\\), \\(\\cos 60° = \\frac{1}{2}\\). La pente d'une route est la tangente de son angle d'inclinaison.", ["Hypoténuse 10, angle 30° : côté opposé 5", "Angle de 45° : pente de \\(100\\,\\%\\)"], "Une pente de \\(100\\,\\%\\) n'est pas verticale : c'est un angle de \\(45°\\)."],
g: [
() => { const a = R.int(2, 12); if (R.rand() < 0.5) return QV("Dans un triangle rectangle, l'hypoténuse mesure " + M(2 * a) + " cm et un angle aigu " + M("30°") + ". Combien mesure le côté opposé à cet angle (valeur exacte, en cm) ?", a, M(2 * a + " \\cdot \\sin 30° = " + 2 * a + " \\cdot \\frac{1}{2} = " + a) + " cm.", { fig: GF.rightTri(1, Math.sqrt(3), { lc: 2 * a + " cm", la: "?", angA: "30°" }) }); return QV("Dans un triangle rectangle, l'hypoténuse mesure " + M(2 * a) + " cm et un angle aigu " + M("60°") + ". Combien mesure le côté adjacent à cet angle (valeur exacte, en cm) ?", a, M(2 * a + " \\cdot \\cos 60° = " + 2 * a + " \\cdot \\frac{1}{2} = " + a) + " cm.", { fig: GF.rightTri(Math.sqrt(3), 1, { lc: 2 * a + " cm", lb: "?", angA: "60°" }) }); },
() => { const a = R.int(2, 9); if (R.rand() < 0.5) return { fig: GF.rightTri(1, Math.sqrt(3), { lc: 2 * a + " cm", lb: "?", angA: "30°" }), q: "Dans un triangle rectangle, l'hypoténuse mesure " + M(2 * a) + " cm et un angle aigu " + M("30°") + ". Combien mesure le côté adjacent à cet angle (valeur exacte, en cm) ?", spec: { kind: "value", value: a * Math.sqrt(3) }, canon: a + "*sqrt(3)", sol: M(2 * a + " \\cdot \\cos 30° = " + 2 * a + " \\cdot \\frac{\\sqrt{3}}{2} = " + a + "\\sqrt{3}") + " cm." }; return { fig: GF.rightTri(1, 1, { la: a + " cm", lb: a + " cm", lc: "?" }), q: "Un triangle rectangle isocèle a des côtés de l'angle droit de " + M(a) + " cm. Combien mesure son hypoténuse (valeur exacte, en cm) ?", spec: { kind: "value", value: a * Math.SQRT2 }, canon: a + "*sqrt(2)", sol: "Les angles aigus mesurent " + M("45°") + " : " + M("\\frac{" + a + "}{\\cos 45°} = " + a + "\\sqrt{2}") + " cm." }; },
() => { if (R.rand() < 0.5) { const al = R.int(3, 25); return QV("Une route fait un angle de " + M(degT(al)) + " avec l'horizontale. Quelle est sa pente, en pour cent ? Arrondis au dixième.", 100 * Math.tan(al * Math.PI / 180), M("\\tan " + degT(al) + " \\approx " + dec(Math.tan(al * Math.PI / 180).toFixed(4))) + ", soit " + M(dec((100 * Math.tan(al * Math.PI / 180)).toFixed(1)) + "\\,\\%") + ".", { fig: GF.slope(al, { a: al + "°", h: "100 m", v: "?" }), round: 0.1 }); } const p = R.int(4, 40); return QV("Une route a une pente de " + M(p + "\\,\\%") + ". Quel angle fait-elle avec l'horizontale, en degrés ? Arrondis au dixième.", Math.atan(p / 100) * 180 / Math.PI, M("\\tan \\alpha = " + dec(p / 100)) + ", donc " + M("\\alpha \\approx " + dec((Math.atan(p / 100) * 180 / Math.PI).toFixed(1)) + "°") + ".", { fig: GF.slope((Math.atan(p / 100) * 180) / Math.PI, { a: "α = ?", h: "100 m", v: p + " m" }), round: 0.1 }); },
] },
{ id: "geocomb", theme: "es", label: "Problèmes combinant plusieurs théorèmes", ex: "h = \\frac{a \\cdot b}{c}", CH: [12], MP: [12, "S2"], codesMATU: "1\\.GE\\.03f|1\\.GE\\.06c",
hint: "Fais un croquis, repère les triangles rectangles, et enchaîne : Pythagore pour une longueur, puis l'aire ou la trigonométrie.",
lesson: ["Enchaîner les théorèmes", "Un problème demande souvent deux étapes.", "On repère les triangles rectangles de la figure. Pythagore donne une longueur manquante ; l'aire calculée de deux façons donne une hauteur (\\(a \\cdot b = c \\cdot h\\)) ; la trigonométrie donne un angle.", ["Triangle 3, 4, 5 : aire 6, hauteur sur l'hypoténuse \\(\\frac{3 \\cdot 4}{5} = 2{,}4\\)", "Pavé : la diagonale de la base, puis l'angle avec \\(\\tan\\)"], "Dans l'espace, dessine à part le triangle rectangle que tu utilises."],
g: [
() => { const [a, b, c] = R.pick(TRIPLES); return QV("Un triangle rectangle a une hypoténuse de " + M(c) + " cm et un côté de l'angle droit de " + M(a) + " cm. Calcule son aire (en cm²).", a * b / 2, "Autre côté : " + M("\\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " cm. Aire : " + M("\\frac{" + a + " \\cdot " + b + "}{2} = " + a * b / 2) + " cm².", { fig: GF.rightTri(a, b, { la: a + " cm", lc: c + " cm" }) }); },
() => { const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [7, 24, 25]]); return QV("Un triangle rectangle a des côtés de l'angle droit de " + M(a) + " cm et " + M(b) + " cm. Calcule la hauteur relative à l'hypoténuse (en cm). Donne la valeur exacte.", a * b / c, "Hypoténuse : " + M(c) + " cm. L'aire s'écrit de deux façons : " + M("\\frac{" + a + " \\cdot " + b + "}{2} = \\frac{" + c + " \\cdot h}{2}") + ", donc " + M("h = " + frac(a * b, c)) + " cm.", { fig: GF.altitude((a * a) / c, (b * b) / c, { lp: "", lq: "", lh: "h = ?", la: a + " cm", lb: b + " cm" }) }); },
() => { const [a, b, d] = R.pick(TRIPLES.slice(0, 6)), c = R.int(2, 12), ang = Math.atan(c / d) * 180 / Math.PI; return QV("Un pavé droit a une base de " + M(a) + " cm sur " + M(b) + " cm et une hauteur de " + M(c) + " cm. Quel angle sa grande diagonale fait-elle avec la base, en degrés ? Arrondis au dixième.", ang, "Diagonale de la base : " + M("\\sqrt{" + a + "^2 + " + b + "^2} = " + d) + " cm. " + M("\\tan \\alpha = \\frac{" + c + "}{" + d + "}") + ", donc " + M("\\alpha \\approx " + dec(ang.toFixed(1)) + "°") + ".", { round: 0.1, fig: FIG.box(a + " cm", b + " cm", c + " cm") }); },
] },
{ id: "fracetage", theme: "fa", label: "Fractions à étages", ex: "\\frac{1 + \\frac{2}{x}}{1 - \\frac{2}{x}} = \\frac{x + 2}{x - 2}", CH: [13], MP: null, codesMATU: "2\\.AL\\.02e",
hint: "Multiplie le numérateur et le dénominateur de la grande fraction par le dénominateur commun des petites.",
lesson: ["Fractions à étages", "Une fraction dont les termes contiennent eux-mêmes des fractions.", "On multiplie le numérateur et le dénominateur de la grande fraction par un dénominateur commun des petites fractions ; ou bien on écrit chaque étage comme une seule fraction, puis on multiplie par l'inverse.", ["\\(\\frac{1 + \\frac{2}{x}}{1 - \\frac{2}{x}} = \\frac{x + 2}{x - 2}\\) (on multiplie par \\(x\\))", "\\(\\frac{\\frac{6}{x}}{\\frac{2}{x^2}} = \\frac{6}{x} \\cdot \\frac{x^2}{2} = 3x\\)"], "On multiplie tous les termes des deux étages, pas seulement les fractions."],

g: [
() => { const b = R.int(2, 5), k = R.int(2, 6); return R.pick([
() => QX("Simplifie : " + M("\\dfrac{\\frac{" + k * b + "}{x}}{\\frac{" + b + "}{x^2}}"), k + "x", M("\\frac{" + k * b + "}{x} \\cdot \\frac{x^2}{" + b + "} = " + k + "x"), { guide: [GS("Diviser, c'est multiplier par l'inverse. " + M(k * b + " : " + b) + " = ?", k, M(k) + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: k + "x" }, sol: M(k + "x") }] }),
() => QX("Simplifie : " + M("\\dfrac{\\frac{" + k * b + "}{x^2}}{\\frac{" + b + "}{x}}"), k + "/x", M("\\frac{" + k * b + "}{x^2} \\cdot \\frac{x}{" + b + "} = \\frac{" + k + "}{x}"), { guide: [GS("Diviser, c'est multiplier par l'inverse. " + M(k * b + " : " + b) + " = ?", k, M(k) + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: k + "/x" }, sol: M("\\frac{" + k + "}{x}") }] }),
() => QX("Simplifie : " + M("\\dfrac{" + k * b + "}{\\frac{" + b + "}{x}}"), k + "x", "Diviser par " + M("\\frac{" + b + "}{x}") + ", c'est multiplier par " + M("\\frac{x}{" + b + "}") + " : " + M(k * b + " \\cdot \\frac{x}{" + b + "} = " + k + "x") + ".", { guide: [GS("Multiplier par " + M("\\frac{x}{" + b + "}") + " : " + M(k * b + " : " + b) + " = ?", k, M(k) + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: k + "x" }, sol: M(k + "x") }] }),
])(); },
() => { const a = R.int(2, 9); return R.pick([
() => ({ guide: [GS("On multiplie les deux étages par x. Le numérateur devient " + M("x + ?") + " :", a, M("x + " + a) + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "(x+" + a + ")/(x-" + a + ")", form: "onefrac" }, sol: M("\\frac{x + " + a + "}{x - " + a + "}") }], q: "Écris comme une seule fraction : " + M("\\dfrac{1 + \\frac{" + a + "}{x}}{1 - \\frac{" + a + "}{x}}"), spec: { kind: "expr", expr: "(x+" + a + ")/(x-" + a + ")", form: "onefrac" }, canon: "(x+" + a + ")/(x-" + a + ")", sol: "On multiplie les deux étages par " + M("x") + " : " + M("\\frac{x + " + a + "}{x - " + a + "}") + "." }),
() => ({ guide: [GS(M("x^2 - " + a * a + " = (x - ?)(x + ?)") + " : quel nombre ?", a, M("(x - " + a + ")(x + " + a + ")") + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "(x-" + a + ")/x", form: "onefrac" }, sol: M("\\frac{x - " + a + "}{x}") }], q: "Écris comme une seule fraction simplifiée : " + M("\\dfrac{x - \\frac{" + a * a + "}{x}}{x + " + a + "}"), spec: { kind: "expr", expr: "(x-" + a + ")/x", form: "onefrac" }, canon: "(x-" + a + ")/x", sol: "Numérateur : " + M("\\frac{x^2 - " + a * a + "}{x} = \\frac{(x - " + a + ")(x + " + a + ")}{x}") + ". On divise par " + M("x + " + a) + " : " + M("\\frac{x - " + a + "}{x}") + "." }),
() => ({ guide: [GS("On multiplie les deux étages par x. Dénominateur obtenu ?", a, M(a) + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "(x+" + a + ")/" + a, form: "onefrac" }, sol: M("\\frac{x + " + a + "}{" + a + "}") }], q: "Écris comme une seule fraction : " + M("\\dfrac{\\frac{" + a + "}{x} + 1}{\\frac{" + a + "}{x}}"), spec: { kind: "expr", expr: "(x+" + a + ")/" + a, form: "onefrac" }, canon: "(x+" + a + ")/" + a, sol: "On multiplie les deux étages par " + M("x") + " : " + M("\\frac{" + a + " + x}{" + a + "}") + "." }),
])(); },
() => { const a = R.int(2, 9); return R.pick([
() => ({ guide: [GS("Numérateur : " + M("\\frac{1}{x} - \\frac{1}{" + a + "} = \\frac{" + a + " - x}{?\\,x}") + " : quel nombre ?", a, M("\\frac{-(x - " + a + ")}{" + a + "x}") + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "-1/(" + a + "x)", form: "onefrac" }, sol: M("-\\frac{1}{" + a + "x}") }], q: "Écris comme une seule fraction simplifiée : " + M("\\dfrac{\\frac{1}{x} - \\frac{1}{" + a + "}}{x - " + a + "}"), spec: { kind: "expr", expr: "-1/(" + a + "x)", form: "onefrac" }, canon: "-1/(" + a + "x)", sol: "Numérateur : " + M("\\frac{" + a + " - x}{" + a + "x} = \\frac{-(x - " + a + ")}{" + a + "x}") + ". On divise par " + M("x - " + a) + " : " + M("-\\frac{1}{" + a + "x}") + "." }),
() => ({ guide: [GS("Différence de carrés : il reste " + M("\\frac{1}{x} + \\frac{1}{" + a + "} = \\frac{x + " + a + "}{?\\,x}") + " : quel nombre ?", a, M("\\frac{x + " + a + "}{" + a + "x}") + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "(x+" + a + ")/(" + a + "x)", form: "onefrac" }, sol: M("\\frac{x + " + a + "}{" + a + "x}") }], q: "Écris comme une seule fraction simplifiée : " + M("\\dfrac{\\frac{1}{x^2} - \\frac{1}{" + a * a + "}}{\\frac{1}{x} - \\frac{1}{" + a + "}}"), spec: { kind: "expr", expr: "(x+" + a + ")/(" + a + "x)", form: "onefrac" }, canon: "(x+" + a + ")/(" + a + "x)", sol: "Le numérateur est une différence de carrés : " + M("\\left(\\frac{1}{x} - \\frac{1}{" + a + "}\\right)\\left(\\frac{1}{x} + \\frac{1}{" + a + "}\\right)") + ". Il reste " + M("\\frac{1}{x} + \\frac{1}{" + a + "} = \\frac{x + " + a + "}{" + a + "x}") + "." }),
() => ({ guide: [GS("Numérateur : " + M("\\frac{x^2 - " + a * a + "}{?\\,x}") + " : quel nombre ?", a, M("\\frac{(x - " + a + ")(x + " + a + ")}{" + a + "x}") + "."), { ask: "Résultat (une seule fraction) ?", spec: { kind: "expr", expr: "(x+" + a + ")/(" + a + "x)", form: "onefrac" }, sol: M("\\frac{x + " + a + "}{" + a + "x}") }], q: "Écris comme une seule fraction simplifiée : " + M("\\dfrac{\\frac{x}{" + a + "} - \\frac{" + a + "}{x}}{x - " + a + "}"), spec: { kind: "expr", expr: "(x+" + a + ")/(" + a + "x)", form: "onefrac" }, canon: "(x+" + a + ")/(" + a + "x)", sol: "Numérateur : " + M("\\frac{x^2 - " + a * a + "}{" + a + "x} = \\frac{(x - " + a + ")(x + " + a + ")}{" + a + "x}") + ". On divise par " + M("x - " + a) + " : " + M("\\frac{x + " + a + "}{" + a + "x}") + "." }),
])(); },
] },
{ id: "probrat", theme: "fa", label: "Problèmes menant à une équation rationnelle", ex: "\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{t}", CH: [13], MP: null, codesMATU: "2\\.AL\\.03c",
hint: "Travail en commun : additionne les parts faites en une heure (1/a + 1/b = 1/t). Vitesse : temps = distance / vitesse.",
lesson: ["Problèmes rationnels", "L'inconnue apparaît au dénominateur.", "Travail en commun : en une heure, on fait \\(\\frac{1}{a} + \\frac{1}{b}\\) du travail, donc \\(\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{t}\\). Mouvement : \\(t = \\frac{d}{v}\\).", ["Robinets de 3 h et 6 h : \\(\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}\\), donc 2 h ensemble", "\\(\\frac{60}{v} - \\frac{60}{v + 5} = 1\\) mène à \\(v^2 + 5v - 300 = 0\\)"], "Ensemble, on va plus vite que le plus rapide des deux : vérifie que la réponse est plausible."],
g: [
() => { const [a, b, t] = R.pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 3, 2], [15, 10, 6]]); return QV("Un robinet remplit un bassin en " + M(a) + " heures, un autre en " + M(b) + " heures. En combien d'heures le remplissent-ils ensemble ?", t, M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = \\frac{1}{" + t + "}") + " : " + M(t) + " heures.", { traps: [TRAP(a + b, "Ensemble, ils vont plus vite que chacun seul : le temps est plus court que " + M(Math.min(a, b)) + " heures."), TRAP((a + b) / 2, "Ce n'est pas la moyenne des temps : on additionne les débits " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "}") + ".")], guide: [GS("En 1 heure, le premier remplit " + M("\\frac{1}{" + a + "}") + " du bassin et le second " + M("\\frac{1}{" + b + "}") + ". Ensemble, en 1 heure : " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = \\frac{1}{?}") + "", t, M("\\frac{1}{" + t + "}") + "."), GS("Temps ensemble ?", t, M(t) + " heures.")] }); },
() => { const [a, b, t] = R.pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12]]); return QV("Deux peintres mettent ensemble " + M(t) + " heures pour repeindre une salle. Le premier, seul, mettrait " + M(a) + " heures. Combien d'heures mettrait le second, seul ?", b, M("\\frac{1}{" + a + "} + \\frac{1}{x} = \\frac{1}{" + t + "}") + ", donc " + M("\\frac{1}{x} = \\frac{1}{" + t + "} - \\frac{1}{" + a + "} = \\frac{1}{" + b + "}") + " : " + M(b) + " heures.", { traps: [TRAP(a - t, "On ne soustrait pas les durées, mais les débits : " + M("\\frac{1}{" + t + "} - \\frac{1}{" + a + "}") + "."), TRAP(a * t / (a + t), "Tu as additionné les débits. Celui du second est la différence " + M("\\frac{1}{" + t + "} - \\frac{1}{" + a + "}") + ".")], guide: [GS("Part du second en 1 heure : " + M("\\frac{1}{" + t + "} - \\frac{1}{" + a + "} = \\frac{1}{?}"), b, M("\\frac{1}{" + b + "}") + "."), GS("Temps du second, seul ?", b, M(b) + " heures.")] }); },
() => { const [v, d] = R.pick([[10, 30], [15, 60], [20, 100], [25, 150], [30, 210]]); return QV("Un cycliste parcourt " + M(d) + " km. En roulant " + M(5) + " km/h plus vite, il mettrait une heure de moins. Quelle est sa vitesse (en km/h) ?", v, M("\\frac{" + d + "}{v} - \\frac{" + d + "}{v + 5} = 1") + " mène à " + M("v^2 + 5v - " + 5 * d + " = 0") + ", dont la solution positive est " + M("v = " + v) + " km/h.", { traps: [TRAP(v + 5, "C'est la vitesse s'il roulait plus vite. On demande sa vitesse réelle."), TRAP(-(v + 5), "C'est l'autre solution de l'équation, mais une vitesse est positive.")], guide: [GS("Temps à la vitesse v : " + M("\\frac{" + d + "}{v}") + " ; plus vite : " + M("\\frac{" + d + "}{v + 5}") + ". On obtient " + M("v^2 + 5v - " + 5 * d + " = 0") + ". Produit des deux racines ?", -5 * d, M(-5 * d) + "."), GS("Racine positive (la vitesse) ?", v, M(v) + " km/h (vérifie : " + M(v + " \\cdot " + (v + 5) + " = " + 5 * d) + ").")] }); },
] },
{ id: "bijection", theme: "fa", label: "Injection, bijection", ex: "f \\colon [h \\, ; +\\infty[ \\to [k \\, ; +\\infty[", CH: [13], MP: null, codesMATU: "2\\.FO\\.02",
hint: "Injective : deux nombres différents n'ont jamais la même image (toute horizontale coupe le graphe au plus une fois).",
lesson: ["Bijection", "Une bijection associe à chaque élément de l'arrivée exactement une préimage.", "Injective : toute droite horizontale coupe le graphe au plus une fois. Pour rendre bijective \\(f(x) = (x - h)^2 + k\\), on restreint le départ à \\([h \\, ; +\\infty[\\) (une seule branche) et l'arrivée à l'ensemble des images \\([k \\, ; +\\infty[\\).", ["\\(x^3\\) et \\(2x + 1\\) sont injectives sur \\(\\mathbb{R}\\) ; \\(x^2\\) ne l'est pas", "\\((x - 3)^2 + 1\\) : bijection de \\([3 \\, ; +\\infty[\\) vers \\([1 \\, ; +\\infty[\\)"], "\\(x^2\\) n'est pas injective sur \\(\\mathbb{R}\\) : \\((-2)^2 = 2^2\\)."],
g: [
() => { const h = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), askK  = R.rand() < 0.5; return QV("La fonction " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + " est une bijection de " + M("[a \\, ; +\\infty[") + " vers " + M("[b \\, ; +\\infty[") + ", avec " + M("a") + " le plus petit possible. Que vaut " + M(askK ? "b" : "a") + " ?", askK ? k : h, "Le sommet de la parabole est " + M("(" + h + " \\, ; " + k + ")") + " : on garde la branche de droite, " + M("a = " + h) + ", et les images forment " + M("[" + k + " \\, ; +\\infty[") + ".", { traps: askK ? [TRAP(h, "C'est a, l'abscisse du sommet. b est l'ordonnée du sommet.")] : [TRAP(-h, "Attention au signe : dans " + M("(x - h)^2") + ", le sommet est en " + M("x = h") + "."), TRAP(k, "C'est b, l'ordonnée du sommet. a est son abscisse.")], guide: [GS("Sommet de la parabole : abscisse ?", h, M(h) + " (forme " + M("(x - h)^2 + k") + ")."), GS("Ordonnée du sommet ?", k, M(k) + "."), GS(askK ? "b = ordonnée du sommet ?" : "a = abscisse du sommet ?", askK ? k : h, M(askK ? "b = " + k : "a = " + h) + ".")] }); },
() => { const h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), askK  = R.rand() < 0.5; return QV("La fonction " + M("f(x) = " + poly([1, -2 * h, h * h + k])) + " est une bijection de " + M("[a \\, ; +\\infty[") + " vers " + M("[b \\, ; +\\infty[") + ", avec " + M("a") + " le plus petit possible. Que vaut " + M(askK ? "b" : "a") + " ?", askK ? k : h, "Sommet : " + M("x = " + h) + ", " + M("f(" + h + ") = " + k) + ". Donc " + M("a = " + h) + " et " + M("b = " + k) + ".", { traps: askK ? [TRAP(h, "C'est a, l'abscisse du sommet. b est l'ordonnée du sommet."), TRAP(h * h + k, "C'est " + M("f(0)") + ". b est la valeur au sommet, " + M("f(" + h + ")") + ".")] : [TRAP(-h, "Attention au signe de l'abscisse du sommet " + M("-\\frac{b}{2a}") + "."), TRAP(k, "C'est b, l'ordonnée du sommet. a est son abscisse.")], guide: [GS("Abscisse du sommet " + M("x = -\\frac{b}{2a}") + " ?", h, M(h) + "."), GS("Ordonnée " + M("f(" + h + ")") + " ?", k, M(k) + "."), GS(askK ? "b = ?" : "a = ?", askK ? k : h, M(askK ? "b = " + k : "a = " + h) + ".")] }); },
() => { const L = [["x^2", 0], ["x^3", 1], ["2x + 1", 1], ["|x|", 0], ["\\frac{1}{x}", 1], ["x^2 + 1", 0], ["\\sqrt{x}", 1], ["-3x", 1], ["x^4", 0], ["(x - 1)^2", 0]], fs = pickN(L, 5), ok = fs.filter((f) => f[1]); return QV("Combien de ces fonctions sont injectives sur leur domaine de définition ? " + fs.map((f) => M(f[0])).join(" ; "), ok.length, ok.length ? "Injectives : " + ok.map((f) => M(f[0])).join(", ") + ", soit " + M(ok.length) + " fonction" + (ok.length > 1 ? "s" : "") + ". Les autres prennent deux fois la même valeur (par exemple en " + M("x") + " et en " + M("-x") + " ou de part et d'autre du sommet)." : "Aucune : chacune prend deux fois la même valeur.", { guide: [GS("Une fonction est injective si elle ne prend jamais deux fois la même valeur. Paires, paraboles, |x| ne le sont pas. Combien le sont dans la liste ?", ok.length, ok.length ? ok.map((f) => M(f[0])).join(", ") + "." : "Aucune.")] }); },
] },
{ id: "decomp", theme: "fa", label: "Décomposer une fonction", ex: "\\sqrt{3x + 1} = f(g(x))", CH: [13], MP: null, codesMATU: "2\\.FO\\.01c",
hint: "Demande-toi quelle opération on fait en dernier : c'est la fonction extérieure f ; ce qui est à l'intérieur est g.",
lesson: ["Décomposer", "Une fonction compliquée est souvent une composée de fonctions simples.", "Dans \\(h(x) = f(g(x))\\), \\(g\\) est « l'intérieur » (calculé en premier) et \\(f\\) « l'extérieur » (calculé en dernier).", ["\\(\\sqrt{3x + 1}\\) : \\(g(x) = 3x + 1\\), \\(f(x) = \\sqrt{x}\\)", "\\(\\frac{1}{x^2 + 4}\\) : \\(g(x) = x^2 + 4\\), \\(f(x) = \\frac{1}{x}\\)"], "L'ordre compte : \\(\\sqrt{x} + 1\\) et \\(\\sqrt{x + 1}\\) ne se décomposent pas de la même façon."],
g: [
() => { const a = R.int(2, 7), b = R.nz(-9, 9); return QX("On écrit " + M("h(x) = \\sqrt{" + lin(a, b) + "}") + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("f(x) = \\sqrt{x}") + ". Donne " + M("g(x)") + ".", pex([a, b]), M("g(x) = " + lin(a, b)) + " : c'est ce qui se trouve sous la racine.", { guide: [GS("Ce qui est sous la racine : coefficient de x ?", a, M(a) + "."), { ask: "Réponse (expression) ?", spec: { kind: "expr", expr: pex([a, b]) }, sol: M("g(x) = " + lin(a, b)) + "." }] }); },
() => { const c = R.int(1, 9), n = R.pick([3, 4, 5]); if (R.rand() < 0.5) return QX("On écrit " + M("h(x) = \\frac{1}{x^2 + " + c + "}") + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("f(x) = \\frac{1}{x}") + ". Donne " + M("g(x)") + ".", "x^2+" + c, M("g(x) = x^2 + " + c) + " : c'est le dénominateur.", { guide: [GS("Le dénominateur, c'est " + M("x^2 + ?") + " : terme constant ?", c, M(c) + "."), { ask: "Réponse (expression) ?", spec: { kind: "expr", expr: "x^2+" + c }, sol: M("g(x) = x^2 + " + c) + "." }] }); const a = R.int(2, 5), b = R.nz(-7, 7); return QX("On écrit " + M("h(x) = (" + lin(a, b) + ")^" + n) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("f(x) = x^" + n) + ". Donne " + M("g(x)") + ".", pex([a, b]), M("g(x) = " + lin(a, b)) + " : c'est le contenu de la parenthèse.", { guide: [GS("Contenu de la parenthèse : coefficient de x ?", a, M(a) + "."), { ask: "Réponse (expression) ?", spec: { kind: "expr", expr: pex([a, b]) }, sol: M("g(x) = " + lin(a, b)) + "." }] }); },
() => { const a = R.pick([2, 3, -1, -2]), b = R.nz(-6, 6), c = R.nz(-8, 8); return QX("On écrit " + M("h(x) = " + (a === -1 ? "-" : a) + "(x" + sg(b) + ")^2" + sg(c)) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = x" + sg(b)) + ". Donne " + M("f(x)") + ".", pex([a, 0, c]), "On remplace " + M("x" + sg(b)) + " par " + M("x") + " : " + M("f(x) = " + poly([a, 0, c])) + ".", { guide: [GS("On remplace " + M("x" + sg(b)) + " par x : coefficient de " + M("x^2") + " ?", a, M(a) + "."), GS("Terme constant ?", c, M(c) + "."), { ask: "Réponse (expression) ?", spec: { kind: "expr", expr: pex([a, 0, c]) }, sol: M("f(x) = " + poly([a, 0, c])) + "." }] }); },
] },
{ id: "polyexpr", theme: "fa", label: "Expression d'une fonction polynomiale", ex: "f(x) = a(x - x_1)(x - x_2)(x - x_3)", CH: [13], MP: null, codesMATU: "2\\.FO\\.04d|2\\.FO\\.12c",
hint: "Les zéros donnent les facteurs : f(x) = a(x − x₁)(x − x₂)(x − x₃). Un point de plus donne a.",
lesson: ["Retrouver un polynôme", "Les zéros déterminent un polynôme à un facteur près.", "Si \\(f\\) de degré 3 a pour zéros \\(x_1, x_2, x_3\\) : \\(f(x) = a(x - x_1)(x - x_2)(x - x_3)\\). Un zéro double donne un facteur au carré (la courbe touche l'axe sans le traverser). On trouve \\(a\\) avec un autre point.", ["Zéros \\(-1, 1, 2\\) et \\(f(0) = 4\\) : \\(a \\cdot 1 \\cdot (-1) \\cdot (-2) = 4\\), donc \\(a = 2\\)", "Boîte sans couvercle : \\(V(x) = x(L - 2x)^2\\)"], "Le signe de \\(a\\) se voit sur le graphe : si la courbe monte à droite, \\(a > 0\\)."],
g: [
() => { const rs = pickN([-3, -2, -1, 1, 2, 3], 3).sort((x, y) => x - y), a = R.pick([2, -2, 3, -3, 4]), y0 = a * -rs[0] * -rs[1] * -rs[2]; return QV("Une fonction polynomiale de degré 3 a pour zéros " + M(rs.join(" ;\\ ")) + " et vérifie " + M("f(0) = " + y0) + ". On écrit " + M("f(x) = a(x" + sg(-rs[0]) + ")(x" + sg(-rs[1]) + ")(x" + sg(-rs[2]) + ")") + ". Que vaut " + M("a") + " ?", a, M("f(0) = a \\cdot " + par(-rs[0]) + " \\cdot " + par(-rs[1]) + " \\cdot " + par(-rs[2]) + " = " + -rs[0] * -rs[1] * -rs[2] + "a = " + y0) + ", donc " + M("a = " + a) + ".", { traps: [TRAP(-a, "Attention aux signes : en " + M("x = 0") + ", chaque facteur " + M("(x - x_i)") + " vaut l'opposé du zéro."), TRAP(y0, "C'est " + M("f(0)") + ". Divise-le par le produit des facteurs en " + M("x = 0") + ".")], guide: [GS("Remplace x par 0 dans les trois parenthèses : produit " + M(par(-rs[0]) + " \\cdot " + par(-rs[1]) + " \\cdot " + par(-rs[2])) + " = ?", -rs[0] * -rs[1] * -rs[2], M(-rs[0] * -rs[1] * -rs[2]) + "."), GS("Alors " + M((-rs[0] * -rs[1] * -rs[2]) + "a = " + y0) + " : a = ?", a, M("a = " + a) + ".")] }); },
() => { const p = R.pick([-2, -1, 1, 2]), q = R.pick([-3, -1, 1, 3].filter((v) => v !== p)), a = R.pick([2, -2, 3, -3]), y0 = -a * p * p * q; return QV("Une fonction polynomiale de degré 3 a un zéro double en " + M(p) + ", un zéro simple en " + M(q) + ", et vérifie " + M("f(0) = " + y0) + ". On écrit " + M("f(x) = a(x" + sg(-p) + ")^2(x" + sg(-q) + ")") + ". Que vaut " + M("a") + " ?", a, M("f(0) = a \\cdot " + p * p + " \\cdot " + par(-q) + " = " + -p * p * q + "a = " + y0) + ", donc " + M("a = " + a) + ".", { traps: [TRAP(-a, "Attention aux signes : en " + M("x = 0") + ", chaque facteur " + M("(x - x_i)") + " vaut l'opposé du zéro."), TRAP(y0, "C'est " + M("f(0)") + ". Divise-le par le produit des facteurs en " + M("x = 0") + ".")], guide: [GS("Pour x = 0 : " + M(par(-p) + "^2 \\cdot " + par(-q)) + " = ?", -p * p * q, M(-p * p * q) + "."), GS("Alors " + M((-p * p * q) + "a = " + y0) + " : a = ?", a, M("a = " + a) + ".")] }); },
() => { const L = R.pick([10, 12, 20, 30]), x = R.int(1, L / 2 - 2); return QV("Aux quatre coins d'un carton carré de " + M(L) + " cm de côté, on découpe des carrés de côté " + M("x") + ", puis on relève les bords pour former une boîte sans couvercle. Quel est le volume de la boîte pour " + M("x = " + x) + " cm (en cm³) ?", x * (L - 2 * x) ** 2, M("V(x) = x(" + L + " - 2x)^2") + " : " + M("V(" + x + ") = " + x + " \\cdot " + (L - 2 * x) + "^2 = " + nb(x * (L - 2 * x) ** 2)) + " cm³.", { traps: [TRAP(x * (L - x) ** 2, "On découpe un carré à chaque coin : le fond mesure " + M(L + " - 2x") + " de côté, pas " + M(L + " - x") + "."), TRAP((L - 2 * x) ** 2, "C'est l'aire du fond. Multiplie-la par la hauteur " + M("x = " + x) + " cm.")], guide: [GS("Côté du fond de la boîte : " + M(L + " - 2 \\cdot " + x) + " = ?", L - 2 * x, M(L - 2 * x) + " cm."), GS("Aire du fond ?", (L - 2 * x) ** 2, M((L - 2 * x) + "^2 = " + (L - 2 * x) ** 2) + " cm²."), GS("Volume = aire du fond · hauteur x ?", x * (L - 2 * x) ** 2, M(nb(x * (L - 2 * x) ** 2)) + " cm³.")] }); },
] },
{ id: "homogrec", theme: "fa", label: "Réciproque d'une fonction homographique", ex: "f(x) = \\frac{2x + 1}{x - 3}", CH: [13], MP: null, codesMATU: "2\\.FO\\.06d",
hint: "Écris y = f(x), isole x en fonction de y, puis échange les lettres.",
lesson: ["Réciproque d'une homographique", "La réciproque d'une fonction homographique est encore homographique.", "On pose \\(y = \\frac{ax + b}{cx + d}\\), on multiplie par le dénominateur, on regroupe les termes en \\(x\\), on isole \\(x\\), puis on échange \\(x\\) et \\(y\\).", ["\\(y = \\frac{3}{x - 2} \\iff x = \\frac{3}{y} + 2\\) : \\(f^{-1}(x) = \\frac{3}{x} + 2\\)", "\\(y = \\frac{2x + 1}{x - 3} \\iff x = \\frac{3y + 1}{y - 2}\\)"], "L'asymptote horizontale de \\(f\\) devient l'asymptote verticale de \\(f^{-1}\\)."],
g: [
() => { const a = R.int(2, 9), b = R.nz(-7, 7); return QX("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-b) + "}") + ". Donne l'expression de " + M("f^{-1}(x)") + ".", a + "/x+(" + b + ")", M("y = \\frac{" + a + "}{x" + sg(-b) + "} \\iff x" + sg(-b) + " = \\frac{" + a + "}{y}") + ", donc " + M("f^{-1}(x) = \\frac{" + a + "}{x}" + sg(b)) + ".", { guide: [GS("On pose " + M("y = \\frac{" + a + "}{x" + sg(-b) + "}") + " : " + M("x" + sg(-b) + " = \\frac{" + a + "}{y}") + ". Puis x = " + M("\\frac{" + a + "}{y}") + " + ?", b, M("x = \\frac{" + a + "}{y}" + sg(b)) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " ?", spec: { kind: "expr", expr: a + "/x+(" + b + ")" }, sol: M("f^{-1}(x) = \\frac{" + a + "}{x}" + sg(b)) + "." }] }); },
() => { const a = R.int(2, 5), b = R.nz(-6, 6), d = R.nz(-6, 6); if (a * d === b) return GEN.homogrec(2); const ex = "((" + b + ")-(" + d + ")*x)/(x-" + a + ")"; return { guide: [GS("On pose y = f(x) et on regroupe : " + M("x(y - " + a + ") = " + b + sg(-d) + "y") + ". Coefficient de y à droite ?", -d, M(-d) + "."), GS("Terme sans y à droite ?", b, M(b) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " (une seule fraction) ?", spec: { kind: "expr", expr: ex, form: "onefrac" }, sol: M("f^{-1}(x) = \\frac{" + poly([-d, b]) + "}{x - " + a + "}") + "." }], q: "Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{x" + sg(d) + "}") + ". Donne l'expression de " + M("f^{-1}(x)") + " sous la forme d'une seule fraction.", spec: { kind: "expr", expr: ex, form: "onefrac" }, canon: ex, sol: M("y(x" + sg(d) + ") = " + lin(a, b) + " \\iff x(y - " + a + ") = " + b + sg(-d).replace(/(\d+)$/, "$1y")) + ", donc " + M("f^{-1}(x) = \\frac{" + poly([-d, b]) + "}{x - " + a + "}") + "." }; },
() => { const a = R.int(2, 5), b = R.nz(-6, 6), x0 = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), d = 1 - x0, k = a * x0 + b; if (a * d === b) return GEN.homogrec(3);  return QV("Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{x" + sg(d) + "}") + ". Calcule " + M("f^{-1}(" + k + ")") + ".", x0, "On cherche " + M("x") + " tel que " + M("f(x) = " + k) + " : " + M(lin(a, b) + " = " + k + "(x" + sg(d) + ")") + ", donc " + M("x = " + x0) + ".", { traps: [TRAP((a * k + b) / (k + d), "Tu as calculé " + M("f(" + k + ")") + ". " + M("f^{-1}(" + k + ")") + " est le nombre dont l'image est " + M(k) + ".")], guide: [GS("On résout " + M("f(x) = " + k) + " : " + M(lin(a, b) + " = " + k + "(x" + sg(d) + ")") + ". Regroupe les x : coefficient de x (" + M(a + " - " + par(k)) + ") ?", a - k, M(a - k) + "."), GS("Terme constant de l'autre côté (" + M(k + " \\cdot " + par(d) + " - " + par(b)) + ") ?", k * d - b, M(k * d - b) + "."), GS("x = ?", x0, M("x = " + x0) + ".")] }); },
] },
{ id: "trigassoc", theme: "es", label: "Angles associés, relations fondamentales", ex: "\\sin(180° - \\alpha) = \\sin \\alpha", CH: [13], MP: [13, "S2"], codesMATU: "2\\.FO\\.07[de]",
hint: "Place les angles sur le cercle trigonométrique : les symétries donnent les signes. Et sin² α + cos² α = 1.",
lesson: ["Angles associés", "Les symétries du cercle trigonométrique relient les sinus et cosinus.", "\\(\\sin(180° - \\alpha) = \\sin \\alpha\\), \\(\\cos(180° - \\alpha) = -\\cos \\alpha\\), \\(\\sin(-\\alpha) = -\\sin \\alpha\\), \\(\\cos(-\\alpha) = \\cos \\alpha\\), \\(\\sin(90° - \\alpha) = \\cos \\alpha\\), \\(\\sin(180° + \\alpha) = -\\sin \\alpha\\), \\(\\cos(180° + \\alpha) = -\\cos \\alpha\\), \\(\\cos(90° + \\alpha) = -\\sin \\alpha\\). Toujours : \\(\\sin^2 \\alpha + \\cos^2 \\alpha = 1\\) et \\(\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}\\).", ["\\(\\sin \\alpha = 0{,}6\\) : \\(\\sin(180° - \\alpha) = 0{,}6\\)", "\\(\\sin \\alpha = \\frac{3}{5}\\), \\(\\alpha\\) aigu : \\(\\cos \\alpha = \\frac{4}{5}\\)"], "Pour un angle obtus, le cosinus est négatif."],
g: [
() => { const v = R.pick([0.2, 0.3, 0.6, 0.8, 0.28, 0.96]), [t, fn, sgn] = R.pick([["\\sin(180° - \\alpha)", "sin", 1], ["\\cos(180° - \\alpha)", "cos", -1], ["\\sin(-\\alpha)", "sin", -1], ["\\cos(-\\alpha)", "cos", 1], ["\\sin(180° + \\alpha)", "sin", -1], ["\\cos(180° + \\alpha)", "cos", -1]]); return QV("On sait que " + M("\\" + fn + " \\alpha = " + dec(v)) + ". Que vaut " + M(t) + " ?", sgn * v, M(t + " = " + (sgn < 0 ? "-" : "") + "\\" + fn + " \\alpha = " + dec(sgn * v)) + ".", { fig: GF.assoc(40, assocAngle(t)[0], "α", assocAngle(t)[1]) }); },
() => { const v = R.pick([0.2, 0.3, 0.6, 0.8, 0.28, 0.96]), [t, fn, sgn] = R.pick([["\\sin(90° - \\alpha)", "cos", 1], ["\\cos(90° - \\alpha)", "sin", 1], ["\\cos(90° + \\alpha)", "sin", -1], ["\\sin(90° + \\alpha)", "cos", 1]]); return QV("On sait que " + M("\\" + fn + " \\alpha = " + dec(v)) + ". Que vaut " + M(t) + " ?", sgn * v, M(t + " = " + (sgn < 0 ? "-" : "") + "\\" + fn + " \\alpha = " + dec(sgn * v)) + ".", { fig: GF.assoc(40, assocAngle(t)[0], "α", assocAngle(t)[1]) }); },
() => { const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), obt = R.rand() < 0.5, tan = R.rand() < 0.4, s = obt ? -1 : 1; return QV("On sait que " + M("\\sin \\alpha = \\frac{" + a + "}{" + c + "}") + " et que " + M("\\alpha") + " est un angle " + (obt ? "obtus" : "aigu") + ". Que vaut " + M(tan ? "\\tan \\alpha" : "\\cos \\alpha") + " ? Donne la valeur exacte.", tan ? s * a / b : s * b / c, M("\\cos^2 \\alpha = 1 - \\frac{" + a * a + "}{" + c * c + "} = \\frac{" + b * b + "}{" + c * c + "}") + " ; " + (obt ? "l'angle est obtus, le cosinus est négatif" : "l'angle est aigu, le cosinus est positif") + " : " + M("\\cos \\alpha = " + fr(s * b, c)) + (tan ? ", donc " + M("\\tan \\alpha = " + fr(s * a, b)) : "") + "."); },
] },
{ id: "trigeq2", theme: "es", label: "Équations et modèles trigonométriques", ex: "\\sin(2x) = \\frac{1}{2}", CH: [13], MP: [13, "S2"], codesMATU: "2\\.FO\\.08c|2\\.FO\\.09c|2\\.FO\\.12b",
hint: "Pour sin(kx) = c : résous d'abord en posant u = kx, puis divise par k. Pour a·sin(bx) + d : maximum d + a, minimum d − a, période 360°/b.",
lesson: ["Sinusoïdes", "\\(f(x) = a \\sin(bx) + d\\) modélise un phénomène périodique.", "Valeur moyenne \\(d\\), amplitude \\(a\\) : maximum \\(d + a\\), minimum \\(d - a\\). Période : \\(\\frac{360°}{b}\\). Pour \\(\\sin(kx) = c\\), on résout en \\(u = kx\\), puis on divise par \\(k\\).", ["\\(\\sin(2x) = \\frac{1}{2}\\) : \\(2x = 30°\\) ou \\(150°\\), donc \\(x = 15°\\) ou \\(75°\\)", "Maximum 7, minimum 3 : \\(a = 2\\), \\(d = 5\\)"], "En divisant par \\(k\\), l'intervalle des solutions est lui aussi divisé par \\(k\\)."],
g: [
() => { const k = R.pick([2, 3]), [fn, ct, us] = R.pick([["\\sin", "\\frac{1}{2}", [30, 150]], ["\\sin", "\\frac{\\sqrt{3}}{2}", [60, 120]], ["\\sin", "1", [90]], ["\\cos", "\\frac{1}{2}", [60, 300]], ["\\cos", "0", [90, 270]]]); return { q: "Résous " + M(fn + "(" + k + "x) = " + ct) + " pour " + M("0° \\le x < " + 360 / k + "°") + ". Donne les solutions en degrés, séparées par « ; ».", spec: { kind: "set", values: us.map((u) => u / k) }, sol: "Avec " + M("u = " + k + "x") + " dans " + M("[0° \\, ; 360°[") + " : " + M("u = " + us.map(degT).join(" \\text{ ou } ")) + ", donc " + M("x = " + us.map((u) => degT(u / k)).join(" \\text{ ou } ")) + "." }; },
() => { const a = R.int(1, 6), d = R.int(-4, 8), askA = R.rand() < 0.5; return QV("Une sinusoïde d'équation " + M("f(x) = a \\sin(x) + d") + " (avec " + M("a > 0") + ") a pour maximum " + M(d + a) + " et pour minimum " + M(d - a) + ". Que vaut " + M(askA ? "a" : "d") + " ?", askA ? a : d, M("a = \\frac{" + (d + a) + " - " + par(d - a) + "}{2} = " + a) + " (amplitude) et " + M("d = \\frac{" + (d + a) + " + " + par(d - a) + "}{2} = " + d) + " (valeur moyenne)."); },
() => { const a = R.int(2, 4), d = a + R.int(2, 6), b = R.pick([15, 20, 30, 36, 45, 60]), ask = R.pick(["per", "max", "min", "t1"]);
const Q = { per: "Combien d'heures s'écoulent entre deux marées hautes ?", max: "Quelle est la hauteur d'eau maximale (en m) ?", min: "Quelle est la hauteur d'eau minimale (en m) ?", t1: "Au bout de combien d'heures a lieu la première marée haute ?" }[ask];
const V = { per: 360 / b, max: d + a, min: d - a, t1: 90 / b }[ask];
const S = { per: "Période : " + M("\\frac{360°}{" + b + "°} = " + dec(360 / b)) + " heures.", max: "Le sinus vaut au plus 1 : " + M(d + " + " + a + " = " + (d + a)) + " m.", min: "Le sinus vaut au moins −1 : " + M(d + " - " + a + " = " + (d - a)) + " m.", t1: "Marée haute quand " + M(b + "° \\cdot t = 90°") + ", soit " + M("t = \\frac{90}{" + b + "} = " + dec(90 / b)) + " h." }[ask];
return QV("Dans un port, la hauteur d'eau (en m) est modélisée par " + M("h(t) = " + d + " + " + a + "\\sin(" + b + "° \\cdot t)") + ", où " + M("t") + " est le temps en heures. " + Q, V, S); },
] },
{ id: "logbase", theme: "fa", label: "Logarithmes : changement de base", ex: "\\log_4 8 = \\frac{\\ln 8}{\\ln 4} = \\frac{3}{2}", CH: [13], MP: null, codesMATU: "2\\.FO\\.10e",
hint: "\\(\\log_a(b) = \\ln b / \\ln a\\) (ou log b / log a). Si a et b sont des puissances du même nombre, le résultat est une fraction.",
lesson: ["Changement de base", "La calculatrice ne connaît que \\(\\log\\) et \\(\\ln\\).", "\\(\\log_a b = \\frac{\\ln b}{\\ln a} = \\frac{\\log b}{\\log a}\\). En particulier \\(\\log_a b \\cdot \\log_b c = \\log_a c\\).", ["\\(\\log_4 8 = \\frac{\\ln 2^3}{\\ln 2^2} = \\frac{3}{2}\\)", "\\(\\log_3 20 = \\frac{\\ln 20}{\\ln 3} \\approx 2{,}73\\)"], "\\(\\frac{\\ln 8}{\\ln 4}\\) n'est pas \\(\\ln 2\\) : on ne simplifie pas « dans » un logarithme."],
g: [
() => { const a = R.pick([2, 3]), m = R.pick([2, 3]), n = R.int(1, 5); if (n % m === 0) return GEN.logbase(1); return QV("Calcule " + M("\\log_{" + a ** m + "} " + a ** n) + " (valeur exacte).", n / m, M("\\frac{\\ln " + a + "^" + n + "}{\\ln " + a + "^" + m + "} = \\frac{" + n + "}{" + m + "}") + ".", { traps: [TRAP(m / n, "Tu as inversé : " + M("\\log_{" + a ** m + "} " + a ** n + " = \\frac{\\ln " + a ** n + "}{\\ln " + a ** m + "}") + ".")], guide: [GS(M(a ** m) + " = " + M(a + "^{?}") + " : exposant ?", m, M(a + "^" + m) + "."), GS(M(a ** n) + " = " + M(a + "^{?}") + " : exposant ?", n, M(a + "^" + n) + "."), GS("Le log vaut le quotient des exposants ?", n / m, M("\\frac{" + n + "}{" + m + "}") + ".")] }); },
() => { const a = R.pick([2, 3, 5, 7]), x = R.int(10, 200), v = Math.log(x) / Math.log(a); return QV("Calcule " + M("\\log_{" + a + "} " + x) + " à la calculatrice. Arrondis au centième.", v, M("\\frac{\\ln " + x + "}{\\ln " + a + "} \\approx " + dec(v.toFixed(2))) + ".", { round: 0.01, traps: [TRAP(Math.log(a) / Math.log(x), "Tu as inversé le quotient : c'est " + M("\\frac{\\ln " + x + "}{\\ln " + a + "}") + "."), TRAP(Math.log(x / a), "Attention : " + M("\\frac{\\ln " + x + "}{\\ln " + a + "}") + " n'est pas " + M("\\ln \\frac{" + x + "}{" + a + "}") + ".")], guide: [GS("Changement de base : " + M("\\ln " + x) + " ≈ ?", Math.log(x), M(dec(Math.log(x).toFixed(2))) + ".", 0.01), GS(M("\\ln " + a) + " ≈ ?", Math.log(a), M(dec(Math.log(a).toFixed(2))) + ".", 0.01), GS("Quotient (au centième) ?", v, M(dec(v.toFixed(2))) + ".", 0.01)] }); },
() => { const [a, b] = pickN([2, 3, 5, 7], 2), n = R.int(2, a === 2 ? 6 : a === 3 ? 4 : 3); return QV("Calcule " + M("\\log_{" + a + "} " + b + " \\cdot \\log_{" + b + "} " + a ** n) + " (valeur exacte).", n, M("\\frac{\\ln " + b + "}{\\ln " + a + "} \\cdot \\frac{\\ln " + a ** n + "}{\\ln " + b + "} = \\frac{\\ln " + a + "^" + n + "}{\\ln " + a + "} = " + n) + ".", { guide: [GS("Changement de base : " + M("\\log_{" + a + "} " + b + " \\cdot \\log_{" + b + "} " + a ** n + " = \\frac{\\ln " + b + "}{\\ln " + a + "} \\cdot \\frac{\\ln " + a ** n + "}{\\ln " + b + "}") + ". Les " + M("\\ln " + b) + " se simplifient : il reste " + M("\\log_{" + a + "} " + a ** n) + " = ?", n, M(n) + ".")] }); },
] },
{ id: "triaire", theme: "es", label: "Triangle quelconque : aire et problèmes", ex: "A = \\frac{1}{2}\\,ab\\sin\\gamma", CH: [13], MP: [13, "S2"], codesMATU: "2\\.GE\\.02[de]",
hint: "Aire : la moitié du produit de deux côtés par le sinus de l'angle qu'ils forment. Distance : théorème du cosinus.",
lesson: ["Aire et distances", "Deux côtés et l'angle compris suffisent.", "Aire : \\(\\frac{1}{2} \\, a \\, b \\sin \\gamma\\). Troisième côté : \\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\).", ["\\(a = 6\\), \\(b = 8\\), \\(\\gamma = 30°\\) : aire \\(\\frac{1}{2} \\cdot 48 \\cdot \\frac{1}{2} = 12\\)", "\\(a = 3\\), \\(b = 8\\), \\(\\gamma = 60°\\) : \\(c^2 = 9 + 64 - 24 = 49\\), \\(c = 7\\)"], "L'angle doit être celui qui est compris entre les deux côtés utilisés."],
g: [
() => { const a = 2 * R.int(2, 8), b = 2 * R.int(2, 8), g2 = R.pick([30, 150]); return QV("Un triangle a deux côtés de " + M(a) + " cm et " + M(b) + " cm, qui forment un angle de " + M(degT(g2)) + ". Calcule son aire (en cm²).", a * b / 4, M("\\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + degT(g2) + " = \\frac{1}{2} \\cdot " + a * b + " \\cdot \\frac{1}{2} = " + a * b / 4) + " cm².", { fig: GF.sas(a, b, g2, { la: a + " cm", lb: b + " cm", lg: g2 + "°" }) }); },
() => { const a = R.int(4, 15), b = R.int(4, 15), g2 = R.int(20, 160), v = 0.5 * a * b * Math.sin(g2 * Math.PI / 180); return QV("Un terrain triangulaire a deux côtés de " + M(a) + " m et " + M(b) + " m, qui forment un angle de " + M(degT(g2)) + ". Calcule son aire (en m²). Arrondis au dixième.", v, M("\\frac{1}{2} \\cdot " + a + " \\cdot " + b + " \\cdot \\sin " + degT(g2) + " \\approx " + dec(v.toFixed(1))) + " m².", { fig: GF.sas(a, b, g2, { la: a + " m", lb: b + " m", lg: g2 + "°" }), round: 0.1 }); },
() => { const [a, b, c, g2] = R.pick([[3, 8, 7, 60], [5, 8, 7, 60], [7, 15, 13, 60], [8, 15, 13, 60], [5, 21, 19, 60], [3, 5, 7, 120], [7, 8, 13, 120], [5, 16, 19, 120]]); return QV("Deux bateaux quittent le même port en ligne droite, dans des directions qui forment un angle de " + M(degT(g2)) + ". Le premier a parcouru " + M(a) + " km, le second " + M(b) + " km. Quelle distance les sépare (en km) ?", c, M("d^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cdot \\cos " + degT(g2) + " = " + (a * a + b * b) + (g2 === 60 ? " - " : " + ") + a * b + " = " + c * c) + ", donc " + M("d = " + c) + " km.", { fig: GF.boats(a, b, g2, { a: a + " km", b: b + " km", d: "?", g: g2 + "°" }) }); },
] },
{ id: "droitesinter", theme: "es", label: "Intersection de droites, médiatrice, hauteur", ex: "y = 2x + 1 \\text{ et } y = -x + 4", CH: [13], MP: [13, "S1"], codesMATU: "2\\.GE\\.03[de]",
hint: "Intersection : égale les deux expressions de y. Médiatrice : passe par le milieu, pente opposée de l'inverse (m · m' = −1).",
lesson: ["Droites particulières", "Les équations de droites décrivent les figures.", "Intersection de deux droites : on résout le système. Deux droites sont perpendiculaires si \\(m \\cdot m' = -1\\). Médiatrice de \\([AB]\\) : perpendiculaire à \\((AB)\\) passant par le milieu. Hauteur issue de \\(C\\) : perpendiculaire à \\((AB)\\) passant par \\(C\\).", ["\\(2x + 1 = -x + 4 \\iff x = 1\\), \\(y = 3\\)", "\\((AB)\\) de pente \\(\\frac{1}{2}\\) : la médiatrice a pour pente \\(-2\\)"], "La médiatrice passe par le milieu du segment, la hauteur par le sommet opposé."],
g: [
() => { const x0 = R.int(-5, 5), y0 = R.int(-5, 5), a = R.nz(-4, 4); let c; do c = R.nz(-4, 4); while (c === a); return { q: "Détermine le point d'intersection des droites " + M("y = " + lin(a, y0 - a * x0)) + " et " + M("y = " + lin(c, y0 - c * x0)) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x0, y0] }, sol: M(lin(a, y0 - a * x0) + " = " + lin(c, y0 - c * x0)) + " donne " + M("x = " + x0) + ", puis " + M("y = " + y0) + "." }; },
() => { const x1 = R.int(-5, 3), y1 = R.int(-5, 3), p = R.nz(-3, 3), q = R.pick([-1, 1]), m = -p * q, mx = x1 + p, my = y1 + q, h = my - m * mx; return QX("Soit " + M("A(" + x1 + " \\, ; " + y1 + ")") + " et " + M("B(" + (x1 + 2 * p) + " \\, ; " + (y1 + 2 * q) + ")") + ". La médiatrice de " + M("[AB]") + " a une équation de la forme " + M("y = mx + h") + ". Écris l'expression " + M("mx + h") + ".", pex([m, h]), "Milieu : " + M("(" + mx + " \\, ; " + my + ")") + ". Pente de " + M("(AB)") + " : " + M(frac(q, p)) + ", donc pente de la médiatrice : " + M(m) + ". Équation : " + M("y = " + lin(m, h)) + ".", { fig: FIG.plot([], [[x1, y1, "A"], [x1 + 2 * p, y1 + 2 * q, "B"]], { numbers: true, step: 2, xr: [-9, 9], yr: [-9, 9] }) }); },
() => { const x1 = R.int(-5, 2), y1 = R.int(-4, 2), p = R.nz(-3, 3), q = R.pick([-1, 1]), m = -p * q, cx = R.int(-4, 5), cy = R.int(-5, 6), h = cy - m * cx; return QX("Dans le triangle " + M("ABC") + " avec " + M("A(" + x1 + " \\, ; " + y1 + ")") + ", " + M("B(" + (x1 + 2 * p) + " \\, ; " + (y1 + 2 * q) + ")") + " et " + M("C(" + cx + " \\, ; " + cy + ")") + ", la hauteur issue de " + M("C") + " a une équation de la forme " + M("y = mx + h") + ". Écris l'expression " + M("mx + h") + ".", pex([m, h]), "Pente de " + M("(AB)") + " : " + M(frac(q, p)) + ", donc pente de la hauteur : " + M(m) + ". Elle passe par " + M("C") + " : " + M("y = " + lin(m, h)) + ".", { fig: FIG.plot([], [[x1, y1, "A"], [x1 + 2 * p, y1 + 2 * q, "B"], [cx, cy, "C"]], { numbers: true, step: 2, xr: [-9, 9], yr: [-9, 9] }) }); },
] },
{ id: "cercletan", theme: "es", label: "Cercles : conditions et tangentes", ex: "x^2 + y^2 = 25 \\text{ en } (3 \\, ; 4)", CH: [13], MP: null, codesMATU: "2\\.GE\\.04c|2\\.GE\\.05[bc]",
hint: "Une droite est tangente si sa distance au centre vaut le rayon. La tangente en un point est perpendiculaire au rayon.",
lesson: ["Cercles et tangentes", "Trois réflexes pour les cercles dans un repère.", "Le cercle de centre \\(C(a \\, ; b)\\) et de rayon \\(r\\) a pour équation \\((x - a)^2 + (y - b)^2 = r^2\\). Une droite est tangente au cercle quand sa distance au centre est égale au rayon. La tangente en un point \\(T\\) est perpendiculaire au rayon \\([CT]\\) ; sa pente est l'inverse de celle du rayon, avec le signe opposé.", ["Diamètre \\([AB]\\) avec \\(A(0 \\, ; 0)\\) et \\(B(6 \\, ; 8)\\) : le centre est le milieu, \\(C(3 \\, ; 4)\\) ; le rayon vaut la moitié de \\(AB = 10\\), soit \\(5\\). Équation : \\((x - 3)^2 + (y - 4)^2 = 25\\).", "Tangente au cercle \\(x^2 + y^2 = 25\\) en \\(T(3 \\, ; 4)\\) : le rayon \\([OT]\\) a pour pente \\(\\frac{4}{3}\\), donc la tangente a pour pente \\(-\\frac{3}{4}\\). Vérification : \\(\\frac{4}{3} \\cdot \\left(-\\frac{3}{4}\\right) = -1\\).", "Distance de \\(C(1 \\, ; 2)\\) à la droite \\(3x + 4y - 1 = 0\\) : \\(\\frac{|3 \\cdot 1 + 4 \\cdot 2 - 1|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2\\). La droite est tangente au cercle de centre \\(C\\) et de rayon \\(2\\) (plus petite : elle le coupe ; plus grande : elle ne le touche pas)."], "Dans \\((x - 3)^2 + (y - 4)^2 = 25\\), le rayon est \\(5\\) et non \\(25\\) : le second membre est \\(r^2\\)."],
g: [
() => { const x1 = R.int(-5, 3), y1 = R.int(-5, 3), p = R.int(1, 4), q = R.int(1, 4); return QV("Le cercle de diamètre " + M("[AB]") + ", avec " + M("A(" + x1 + " \\, ; " + y1 + ")") + " et " + M("B(" + (x1 + 2 * p) + " \\, ; " + (y1 + 2 * q) + ")") + ", a pour équation " + M("(x - a)^2 + (y - b)^2 = r^2") + ". Que vaut " + M("r^2") + " ?", p * p + q * q, "Centre : " + M("(" + (x1 + p) + " \\, ; " + (y1 + q) + ")") + ". " + M("r^2 = " + p + "^2 + " + q + "^2 = " + (p * p + q * q)) + ".", { traps: [TRAP(4 * (p * p + q * q), "C'est le carré du diamètre AB. Le rayon est la moitié du diamètre."), TRAP(Math.sqrt(p * p + q * q), "C'est le rayon. On demande " + M("r^2") + ".")], guide: [GS("Centre = milieu de [AB] : abscisse ?", x1 + p, M(x1 + p) + "."), GS("Ordonnée du centre ?", y1 + q, M(y1 + q) + "."), GS(M("r^2") + " = (écart horizontal)² + (écart vertical)² entre le centre et A : ?", p * p + q * q, M(p + "^2 + " + q + "^2 = " + (p * p + q * q)) + ".")], fig: ((cx, cy, r) => { const lo = Math.floor(Math.min(cx - r, cy - r, 0)) - 1, hi = Math.ceil(Math.max(cx + r, cy + r, 0)) + 2;  return FIG.plot([], [[x1, y1, "A"], [x1 + 2 * p, y1 + 2 * q, "B"], [cx, cy, ""]], { numbers: true, step: hi - lo > 14 ? 2 : 1, xr: [lo, hi], yr: [lo, hi], circles: [[cx, cy, r]], segs: [[x1, y1, x1 + 2 * p, y1 + 2 * q, "f-accent"]], label: "cercle de diamètre [AB]" }); })(x1 + p, y1 + q, Math.hypot(p, q)) }); },
() => { const a = R.int(-4, 4), b = R.int(-4, 4), k = R.int(2, 6);  if (R.rand() < 0.5) { const y = b + R.pick([-1, 1]) * k; return QV("Pour quel rayon le cercle de centre " + M("(" + a + " \\, ; " + b + ")") + " est-il tangent à la droite " + M("y = " + y) + " ?", k, "La distance du centre à la droite est " + M("|" + b + " - " + par(y) + "| = " + k) + " : c'est le rayon.", { traps: [TRAP(y, "C'est l'ordonnée de la droite. Le rayon est la distance du centre à la droite.")], guide: [GS("Droite horizontale : distance du centre à la droite = écart des ordonnées " + M("|" + b + " - " + par(y) + "|") + " = ?", k, M(k) + " : c'est le rayon.")] }); } const c = R.pick([-1, 1]) * 5 * k - 3 * a - 4 * b; return QV("Pour quel rayon le cercle de centre " + M("(" + a + " \\, ; " + b + ")") + " est-il tangent à la droite " + M("3x + 4y" + sg(c) + " = 0") + " ?", k, "Distance du centre à la droite : " + M("\\frac{|3 \\cdot " + par(a) + " + 4 \\cdot " + par(b) + sg(c) + "|}{\\sqrt{3^2 + 4^2}} = \\frac{" + 5 * k + "}{5} = " + k) + ".", { traps: [TRAP(5 * k, "N'oublie pas de diviser par " + M("\\sqrt{3^2 + 4^2} = 5") + ".")], guide: [GS("Numérateur : " + M("|3 \\cdot " + par(a) + " + 4 \\cdot " + par(b) + sg(c) + "|") + " = ?", 5 * k, M(5 * k) + "."), GS("Dénominateur " + M("\\sqrt{3^2 + 4^2}") + " = ?", 5, "5."), GS("Distance = rayon ?", k, M(5 * k + " : 5 = " + k) + ".")] }); },
() => { const [p0, q0, r] = R.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]), p = p0 * R.pick([-1, 1]), q = q0 * R.pick([-1, 1]); return QV("Quelle est la pente de la tangente au cercle " + M("x^2 + y^2 = " + r * r) + " au point " + M("(" + p + " \\, ; " + q + ")") + " ? Donne la valeur exacte.", -p / q, "Le rayon a pour pente " + M(frac(q, p)) + " ; la tangente lui est perpendiculaire : pente " + M(frac(-p, q)) + ".", { traps: [TRAP(q / p, "C'est la pente du rayon. La tangente lui est perpendiculaire."), TRAP(p / q, "Attention au signe : deux droites perpendiculaires ont des pentes de produit " + M("-1") + ".")], guide: [GS("Pente du rayon OP : " + M("\\frac{" + q + "}{" + p + "}") + " = ?", q / p, M(frac(q, p)) + "."), GS("Tangente perpendiculaire : pente = −1 : pente du rayon ?", -p / q, M(frac(-p, q)) + ".")], fig: FIG.plot([{ f: (x) => q - (p / q) * (x - p), cls: "f-accent" }], [[0, 0, "O"], [p, q, "P"]], { grid: false, ticks: false, xr: [-r - 4, r + 4], yr: [-r - 4, r + 4], circles: [[0, 0, r]], segs: [[0, 0, p, q, "f-line"]], label: "cercle, rayon OP et tangente en P" }) }); },
] },
);


const LESSON_FIGS = {
cercletan: () => GEO().circle([0, 0], 3, "f-soft").pt("C", 0, 0).dot("C").pt("T", 3 * Math.cos(1), 3 * Math.sin(1)).seg("C", "T", { cls: "f-accent", w: 2 }).side("C", "T", "r")
.seg([3 * Math.cos(1) - 2.6 * Math.sin(1), 3 * Math.sin(1) + 2.6 * Math.cos(1)], [3 * Math.cos(1) + 2.6 * Math.sin(1), 3 * Math.sin(1) - 2.6 * Math.cos(1)], { w: 2 }).right("T", "C", [3 * Math.cos(1) + 2.6 * Math.sin(1), 3 * Math.sin(1) - 2.6 * Math.cos(1)])
.text([3 * Math.cos(1) + 2.6 * Math.sin(1), 3 * Math.sin(1) - 2.6 * Math.cos(1)], "tangente", 0, 16).svg("tangente perpendiculaire au rayon"),
euclide: () => GF.altitude(4, 9, { lp: "p", lq: "q", lh: "h", la: "a", lb: "b", lc: "c" }),
};


const symFig = (pts, o = {}) => FIG.plot([], pts, Object.assign({ xr: [-7, 7], yr: [-6, 6], squash: 0.85, label: "repère" }, o));
FINE.push(
{ id: "symetries", theme: "es", label: "Symétries et translations dans un repère", ex: "A(2 ; 3) \\to A'(-2 ; 3)", CH: [9], codes: "9ES5\\.01",
hint: "Symétrie d'axe vertical : seule l'abscisse change. Symétrie centrale de centre O : les deux coordonnées changent de signe. Translation : on ajoute le déplacement.",
lesson: ["Symétries et translations", "Une transformation déplace chaque point d'une figure ; la figure image a la même forme et les mêmes dimensions.", "Symétrie d'axe \\(Oy\\) : \\((x ; y) \\to (-x ; y)\\). Symétrie d'axe \\(Ox\\) : \\((x ; y) \\to (x ; -y)\\). Symétrie de centre \\(O\\) : \\((x ; y) \\to (-x ; -y)\\). Translation de « \\(a\\) à droite, \\(b\\) en haut » : \\((x ; y) \\to (x + a ; y + b)\\).",
["\\(A(2 ; 3)\\), symétrie d'axe \\(Oy\\) : \\(A'(-2 ; 3)\\)", "\\(A(2 ; 3)\\), symétrie de centre \\(O\\) : \\(A'(-2 ; -3)\\)", "\\(A(2 ; 3)\\), 4 à gauche et 1 en haut : \\(A'(-2 ; 4)\\)"],
"Le point et son image sont à la même distance de l'axe (ou du centre), de part et d'autre."],
g: [
() => { const a = R.nz(-5, 5), b = R.nz(-4, 4), ax = R.pick(["Oy", "Ox"]), img = ax === "Oy" ? [-a, b] : [a, -b];
return { q: "Quelles sont les coordonnées de l'image de " + M("A(" + a + " ; " + b + ")") + " par la symétrie d'axe " + M(ax === "Oy" ? "Oy" : "Ox") + " (l'axe " + (ax === "Oy" ? "vertical" : "horizontal") + ") ? Réponds « x ; y ».", guide: [GS(ax === "Oy" ? "Axe vertical : l'abscisse change de signe. Nouvelle abscisse ?" : "Axe horizontal : l'abscisse ne change pas. Abscisse de l'image ?", img[0], M(img[0]) + "."), GS(ax === "Oy" ? "L'ordonnée ne change pas. Ordonnée de l'image ?" : "L'ordonnée change de signe. Nouvelle ordonnée ?", img[1], M(img[1]) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: img }, sol: M("A'(" + img[0] + " ; " + img[1] + ")") + "." }], spec: { kind: "pair", values: img }, fig: symFig([[a, b, "A"]]),
sol: "Axe " + (ax === "Oy" ? "vertical : l'abscisse change de signe" : "horizontal : l'ordonnée change de signe") + ", " + M("A'(" + img[0] + " ; " + img[1] + ")") + "." }; },
() => { const a = R.nz(-5, 5), b = R.nz(-4, 4);
if (R.rand() < 0.5) return { q: "Quelles sont les coordonnées de l'image de " + M("A(" + a + " ; " + b + ")") + " par la symétrie de centre " + M("O(0 ; 0)") + " ? Réponds « x ; y ».", guide: [GS("Symétrie de centre O : les deux coordonnées changent de signe. Nouvelle abscisse ?", -a, M(-a) + "."), GS("Nouvelle ordonnée ?", -b, M(-b) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [-a, -b] }, sol: M("A'(" + -a + " ; " + -b + ")") + "." }], spec: { kind: "pair", values: [-a, -b] }, fig: symFig([[a, b, "A"], [0, 0, "O"]]),
sol: "Symétrie centrale de centre " + M("O") + " : les deux coordonnées changent de signe, " + M("A'(" + -a + " ; " + -b + ")") + "." };
const dx = R.nz(-4, 4), dy = R.nz(-3, 3), hz = (dx > 0 ? dx + " vers la droite" : -dx + " vers la gauche"), vt = (dy > 0 ? dy + " vers le haut" : -dy + " vers le bas");
return { q: "On déplace " + M("A(" + a + " ; " + b + ")") + " par une translation de " + hz + " et " + vt + ". Quelles sont les coordonnées de son image ? Réponds « x ; y ».", guide: [GS("Abscisse : " + M(a + sg(dx)) + " = ?", a + dx, M(a + dx) + "."), GS("Ordonnée : " + M(b + sg(dy)) + " = ?", b + dy, M(b + dy) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [a + dx, b + dy] }, sol: M("(" + (a + dx) + " ; " + (b + dy) + ")") + "." }], spec: { kind: "pair", values: [a + dx, b + dy] }, fig: symFig([[a, b, "A"]]),
sol: M("(" + a + sg(dx) + " ; " + b + sg(dy) + ") = (" + (a + dx) + " ; " + (b + dy) + ")") + "." }; },
() => { const a = R.int(-5, 5), b = R.nz(-4, 4);
if (R.rand() < 0.5) { const c = R.nz(-3, 3); if (c === a) return GEN.symetries(3);
return { q: "Quelles sont les coordonnées de l'image de " + M("A(" + a + " ; " + b + ")") + " par la symétrie d'axe vertical " + M("x = " + c) + " ? Réponds « x ; y ».", guide: [GS("Distance de A à l'axe " + M("x = " + c) + " ?", Math.abs(a - c), M(Math.abs(a - c)) + "."), GS("Même distance de l'autre côté : abscisse de l'image ?", 2 * c - a, M(c + sg(c - a) + " = " + (2 * c - a)) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [2 * c - a, b] }, sol: M("A'(" + (2 * c - a) + " ; " + b + ")") + " (l'ordonnée ne change pas)." }], spec: { kind: "pair", values: [2 * c - a, b] }, fig: symFig([[a, b, "A"]], { vlines: [c] }),
sol: M("A") + " est à " + M(Math.abs(a - c)) + " de l'axe ; son image est à la même distance de l'autre côté : abscisse " + M(c + sg(c - a) + " = " + (2 * c - a)) + ", " + M("A'(" + (2 * c - a) + " ; " + b + ")") + "." }; }
const c = R.nz(-3, 3), d = R.nz(-3, 3); if (c === a && d === b) return GEN.symetries(3);
return { q: "Quelles sont les coordonnées de l'image de " + M("A(" + a + " ; " + b + ")") + " par la symétrie de centre " + M("C(" + c + " ; " + d + ")") + " ? Réponds « x ; y ».", guide: [GS("C est le milieu de [AA']. Abscisse : " + M("2 \\cdot " + par(c) + " - " + par(a)) + " = ?", 2 * c - a, M(2 * c - a) + "."), GS("Ordonnée : " + M("2 \\cdot " + par(d) + " - " + par(b)) + " = ?", 2 * d - b, M(2 * d - b) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [2 * c - a, 2 * d - b] }, sol: M("A'(" + (2 * c - a) + " ; " + (2 * d - b) + ")") + "." }], spec: { kind: "pair", values: [2 * c - a, 2 * d - b] }, fig: symFig([[a, b, "A"], [c, d, "C"]]),
sol: M("C") + " est le milieu de " + M("[AA']") + " : " + M("A'(2 \\cdot " + par(c) + " - " + par(a) + " ; 2 \\cdot " + par(d) + " - " + par(b) + ") = (" + (2 * c - a) + " ; " + (2 * d - b) + ")") + "." }; },
] },
);




const ineqT = (k, c, op, v) => lin(k, c) + " " + OPT[op] + " " + v;
const flipOp = { ">": "<", "<": ">", ">=": "<=", "<=": ">=" };

const ivOf = (op, b) => (op === ">" ? [b, false, Infinity, false] : op === ">=" ? [b, true, Infinity, false] : op === "<" ? [-Infinity, false, b, false] : [-Infinity, false, b, true]);

function ivAnd(p, q) {
let a = p[0], ai = p[1], b = p[2], bi = p[3];
if (q[0] > a || (q[0] === a && !q[1])) { a = q[0]; ai = q[1] && (q[0] > p[0] || p[1]); }
if (q[2] < b || (q[2] === b && !q[3])) { b = q[2]; bi = q[3] && (q[2] < p[2] || p[3]); }
if (a > b || (a === b && !(ai && bi))) return null;
return [a, ai, b, bi];
}

function ineqLine(k, b, opSol) {
const c = R.nz(-9, 9), op = k < 0 ? flipOp[opSol] : opSol;
return ineqT(k, c, op, k * b + c);
}
const sysT = (l1, l2) => M("\\begin{cases} " + l1 + " \\\\ " + l2 + " \\end{cases}");
const setAns = " Donne l'ensemble des solutions (intervalle, ou « aucune »).";
FINE.push(
{ id: "sysineq", theme: "fa", label: "Systèmes d'inéquations du 1er degré", ex: "\\begin{cases} 2x - 1 > 3 \\\\ x + 4 \\le 9 \\end{cases}", CH: [12], MP: null, codesMATU: "2\\.AL\\.04a",
hint: "Résous chaque inéquation séparément, puis garde les x qui vérifient les deux : c'est l'intersection des deux intervalles.",
lesson: ["Systèmes d'inéquations", "Un système d'inéquations demande que toutes les conditions soient vraies en même temps.", "On résout chaque inéquation. On dessine les solutions sur une même droite graduée. L'ensemble des solutions est l'intersection (la partie commune). Si les deux parties ne se chevauchent pas, il n'y a aucune solution.",
["\\(x > 2\\) et \\(x \\le 5\\) : \\(S = \\,]2 ; 5]\\)", "\\(x < 1\\) et \\(x > 4\\) : \\(S = \\varnothing\\)", "\\(x \\ge -1\\) et \\(x > 3\\) : \\(S = \\,]3 ; +\\infty[\\)"],
"En divisant par un nombre négatif, on retourne le sens de l'inégalité, dans chaque ligne du système."],
g: [
() => { const a = R.int(-5, 3), b = a + R.int(2, 7), o1 = R.pick([">", ">="]), o2 = R.pick(["<", "<="]), iv = ivAnd(ivOf(o1, a), ivOf(o2, b));
return { q: "Résous le système " + sysT(ineqLine(1, a, o1), ineqLine(1, b, o2)) + "." + setAns, spec: solsetSpec([iv]), sol: "Première ligne : " + M("x " + OPT[o1] + " " + a) + " ; deuxième : " + M("x " + OPT[o2] + " " + b) + ". Partie commune : " + M("S = " + SolSet.show([iv])) + "." }; },
() => { const a = R.int(-5, 3), b = a + R.int(2, 7), o1 = R.pick([">", ">="]), o2 = R.pick(["<", "<="]), k1 = -R.int(2, 5), k2 = R.int(2, 5), iv = ivAnd(ivOf(o1, a), ivOf(o2, b));
const L = [ineqLine(k1, a, o1), ineqLine(k2, b, o2)]; if (R.rand() < 0.5) L.reverse();
return { q: "Résous le système " + sysT(L[0], L[1]) + "." + setAns, spec: solsetSpec([iv]), sol: "On divise par " + M(k1) + " (négatif : on retourne le signe) : " + M("x " + OPT[o1] + " " + a) + ". Dans l'autre ligne : " + M("x " + OPT[o2] + " " + b) + ". " + M("S = " + SolSet.show([iv])) + "." }; },
() => { const a = R.int(-4, 2), b = a + R.int(1, 5), k1 = R.pick([-1, 1]) * R.int(2, 4), k2 = R.pick([-1, 1]) * R.int(2, 4), kind = R.pick(["vide", "meme", "meme"]);
let o1, o2, x1, x2;
if (kind === "vide") { o1 = R.pick([">", ">="]); o2 = R.pick(["<", "<="]); x1 = b; x2 = a; }
else { const up = R.rand() < 0.5; o1 = up ? R.pick([">", ">="]) : R.pick(["<", "<="]); o2 = up ? R.pick([">", ">="]) : R.pick(["<", "<="]); x1 = a; x2 = b; }
const iv = ivAnd(ivOf(o1, x1), ivOf(o2, x2)), ivs = iv ? [iv] : [];
return { q: "Résous le système " + sysT(ineqLine(k1, x1, o1), ineqLine(k2, x2, o2)) + "." + setAns, spec: solsetSpec(ivs), sol: "Les deux lignes donnent " + M("x " + OPT[o1] + " " + x1) + " et " + M("x " + OPT[o2] + " " + x2) + (k1 < 0 || k2 < 0 ? " (signe retourné quand on divise par un négatif)" : "") + ". " + (ivs.length ? "Partie commune : " + M("S = " + SolSet.show(ivs)) : "Aucun nombre ne vérifie les deux : " + M("S = \\varnothing")) + "." }; },
] },
{ id: "ineqfrac", theme: "fa", label: "Inéquations fractionnaires", ex: "\\frac{x - 1}{x + 2} \\ge 0", CH: [12], MP: null, codesMATU: "2\\.AL\\.04d",
hint: "Tableau des signes : une ligne pour le numérateur, une pour le dénominateur. La valeur qui annule le dénominateur est toujours exclue.",
lesson: ["Inéquations fractionnaires", "Le signe d'un quotient dépend des signes du numérateur et du dénominateur.", "On ramène tout d'un côté pour comparer à 0. On cherche les zéros du numérateur et du dénominateur, on fait le tableau des signes, puis on lit l'ensemble des solutions. Le zéro du dénominateur est toujours exclu (crochet ouvert).",
["\\(\\frac{x - 1}{x + 2} \\ge 0\\) : \\(S = \\,]-\\infty ; -2[ \\cup [1 ; +\\infty[\\)", "\\(\\frac{x + 3}{x - 1} \\ge 1 \\iff \\frac{4}{x - 1} \\ge 0 \\iff x > 1\\)"],
"On ne multiplie pas par le dénominateur : son signe est inconnu. On soustrait et on met au même dénominateur."],
g: [
() => { const a = R.int(-5, 5); let b; do b = R.int(-5, 5); while (b === a); const op = R.pick([">", ">=", "<", "<="]), f = (x) => (x - a) / (x - b), ivs = signSet(f, [a], [b], op);
return { q: "Résous " + M("\\frac{" + xm(a) + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + setAns, spec: solsetSpec(ivs), sol: "Zéro du numérateur : " + M(a) + " ; zéro du dénominateur (exclu) : " + M(b) + ". Tableau des signes : " + M("S = " + SolSet.show(ivs)) + "." }; },
() => { const z = R.int(-4, 4); let p; do p = R.int(-4, 4); while (p === z); const k1 = R.pick([-1, 1]) * R.int(1, 3), k2 = R.pick([-1, 1]) * R.int(1, 3), op = R.pick([">", ">=", "<", "<="]);
const f = (x) => (k1 * (x - z)) / (k2 * (x - p)), ivs = signSet(f, [z], [p], op);
return { q: "Résous " + M("\\frac{" + lin(k1, -k1 * z) + "}{" + lin(k2, -k2 * p) + "} " + OPT[op] + " 0") + "." + setAns, spec: solsetSpec(ivs), sol: "Numérateur nul en " + M(z) + ", dénominateur nul en " + M(p) + " (exclu). Attention au signe des coefficients de " + M("x") + ". " + M("S = " + SolSet.show(ivs)) + "." }; },
() => { const b = R.int(-4, 4); let z; do z = R.int(-4, 4); while (z === b); const a = z + b, op = R.pick([">=", "<=", ">", "<"]), f = (x) => (x - z) / (x - b), ivs = signSet(f, [z], [b], op);
return { q: "Résous " + M("\\frac{" + lin(2, -a) + "}{" + xm(b) + "} " + OPT[op] + " 1") + "." + setAns, spec: solsetSpec(ivs), sol: "On soustrait 1 : " + M("\\frac{" + lin(2, -a) + " - (" + xm(b) + ")}{" + xm(b) + "} = \\frac{" + xm(z) + "}{" + xm(b) + "} " + OPT[op] + " 0") + ". Tableau des signes : " + M("S = " + SolSet.show(ivs)) + "." }; },
] },
{ id: "eqirr", theme: "fa", label: "Équations irrationnelles", ex: "\\sqrt{x + 7} = x + 1", CH: [12], MP: null,
hint: "Isole la racine, élève au carré, résous, puis vérifie chaque solution dans l'équation de départ : le carré peut créer des solutions parasites.",
lesson: ["Équations irrationnelles", "L'inconnue est sous une racine carrée.", "On isole la racine, on élève les deux membres au carré, on résout l'équation obtenue, puis on vérifie chaque solution dans l'équation de départ. Une racine carrée n'est jamais négative : si \\(\\sqrt{A} = B\\), il faut \\(B \\ge 0\\).",
["\\(\\sqrt{x + 3} = 4 \\Rightarrow x + 3 = 16 \\Rightarrow x = 13\\)", "\\(\\sqrt{x + 7} = x + 1 \\Rightarrow x^2 + x - 6 = 0 \\Rightarrow x = 2\\) ou \\(x = -3\\) ; \\(-3\\) est à rejeter (\\(x + 1 < 0\\))"],
"\\(\\sqrt{x + 1} = -2\\) n'a aucune solution : une racine n'est jamais négative."],
g: [
() => { const b = R.int(2, 7), a = R.nz(-9, 9);
if (R.rand() < 0.2) return { q: "Résous " + M("\\sqrt{" + xm(-a) + "} = -" + b) + ". (Réponds « aucune » s'il n'y a pas de solution.)", spec: { kind: "set", values: [] }, sol: "Une racine carrée n'est jamais négative : aucune solution." };
return { q: "Résous " + M("\\sqrt{" + xm(-a) + "} = " + b) + ".", spec: { kind: "set", values: [b * b - a] }, sol: "On élève au carré : " + M(xm(-a) + " = " + b * b) + ", donc " + M("x = " + (b * b - a)) + ". Vérification : " + M("\\sqrt{" + (b * b) + "} = " + b) + "." }; },
() => { const m = R.int(1, 4), s = R.int(-3, 5), c = m - s, t = 1 - 2 * c - s, a = c * c - s * t, sols = [s].concat(t + c >= 0 ? [t] : []);
if (t === s) return GEN.eqirr(2);
return { q: "Résous " + M("\\sqrt{" + xm(-a) + "} = " + xm(-c)) + ". (Plusieurs solutions : sépare-les par « ; ».)", spec: { kind: "set", values: [...new Set(sols)] },
sol: "Au carré : " + M(xm(-a) + " = (" + xm(-c) + ")^2") + ", soit " + M(poly([1, 2 * c - 1, c * c - a]) + " = 0") + " : " + M("x = " + s) + " ou " + M("x = " + t) + ". " + (t + c >= 0 ? "Les deux conviennent." : M("x = " + t) + " est à rejeter, car " + M(xm(-c) + " = " + (t + c)) + " est négatif.") }; },
() => { if (R.rand() < 0.25) { const b = R.int(1, 6), a = R.nz(-9, 9); return { q: "Résous " + M("\\sqrt{" + xm(-a) + "} + " + b + " = 0") + ". (Réponds « aucune » s'il n'y a pas de solution.)", spec: { kind: "set", values: [] }, sol: M("\\sqrt{" + xm(-a) + "} = -" + b) + " : une racine n'est jamais négative, aucune solution." }; }
const m = R.int(1, 5), s = R.int(-2, 6), c = m - s, t = 2 - 2 * c - s, b = c * c - s * t, sols = [s].concat(t + c >= 0 ? [t] : []);
if (t === s) return GEN.eqirr(3);
return { q: "Résous " + M("\\sqrt{" + lin(2, b) + "} = " + xm(-c)) + ". (Plusieurs solutions : sépare-les par « ; ».)", spec: { kind: "set", values: [...new Set(sols)] },
sol: "Au carré : " + M(lin(2, b) + " = (" + xm(-c) + ")^2") + ", soit " + M(poly([1, 2 * c - 2, c * c - b]) + " = 0") + " : " + M("x = " + s) + " ou " + M("x = " + t) + ". " + (t + c >= 0 ? "Les deux conviennent." : M("x = " + t) + " est à rejeter (" + M(xm(-c)) + " serait négatif).") }; },
] },
);

const pieceT = (a, b, c, e) => M("f(x) = \\begin{cases} " + lin(a, b) + " & \\text{si } x < " + c + " \\\\ " + poly([1, 0, e]) + " & \\text{si } x \\ge " + c + " \\end{cases}");
FINE.push(
{ id: "morceaux", theme: "fa", label: "Fonctions définies par morceaux", ex: "f(x) = \\begin{cases} x + 1 & x < 2 \\\\ x^2 & x \\ge 2 \\end{cases}", CH: [12], MP: null, codesMATU: "2\\.FO\\.05c",
hint: "Regarde d'abord dans quel morceau se trouve x (compare-le à la frontière), puis utilise la formule de ce morceau seulement.",
lesson: ["Fonctions définies par morceaux", "La formule change selon l'intervalle où se trouve \\(x\\).", "Pour calculer \\(f(a)\\) : on cherche le morceau qui contient \\(a\\) (attention à la frontière : « \\(<\\) » ou « \\(\\ge\\) »), puis on applique sa formule. Pour résoudre \\(f(x) = k\\) : on résout dans chaque morceau et on garde seulement les solutions qui sont dans le bon intervalle.",
["\\(f(x) = x + 1\\) si \\(x < 2\\), \\(x^2\\) si \\(x \\ge 2\\) : \\(f(2) = 4\\), \\(f(0) = 1\\)", "La valeur absolue est une fonction par morceaux : \\(|x| = -x\\) si \\(x < 0\\), \\(x\\) sinon."],
"À la frontière, une seule formule s'applique : lis bien « \\(<\\) » et « \\(\\ge\\) »."],
g: [
() => { const a = R.nz(-3, 3), b = R.nz(-4, 4), c = R.int(-1, 2), e = R.nz(-4, 3), k = R.pick([c - R.int(1, 3), c, c + R.int(1, 2)]), v = k < c ? a * k + b : k * k + e;
return { q: "On donne " + pieceT(a, b, c, e) + ". Calcule " + M("f(" + k + ")") + ".", spec: { kind: "value", value: v }, fig: FIG.plot([{ f: (x) => a * x + b, to: c - 0.001 }, { f: (x) => x * x + e, from: c }], [], { xr: [-5, 5], yr: [-6, 8], squash: 0.6, label: "fonction par morceaux" }),
sol: M(k) + (k < c ? " est plus petit que " + M(c) + " : premier morceau, " + M("f(" + k + ") = " + a + " \\cdot " + par(k) + sg(b) + " = " + v) : " n'est pas plus petit que " + M(c) + " : second morceau, " + M("f(" + k + ") = " + par(k) + "^2" + sg(e) + " = " + v)) + "." }; },
() => { const c = R.int(0, 2), a = R.nz(-3, 3), b = R.int(-4, 4), x1 = R.int(c - 4, c + 2), y = a * x1 + b, r = R.int(1, 4), e = y - r * r;
const sols = [...new Set([...(x1 < c ? [x1] : []), ...[r, -r].filter((x) => x >= c)])];
return { q: "On donne " + pieceT(a, b, c, e) + ". Résous " + M("f(x) = " + y) + ". (Plusieurs solutions : sépare-les par « ; » ; « aucune » s'il n'y en a pas.)", spec: { kind: "set", values: sols },
sol: "Premier morceau : " + M(lin(a, b) + " = " + y + " \\Rightarrow x = " + x1) + (x1 < c ? " (convient, " + M(x1 + " < " + c) + ")" : " (rejeté, " + M(x1 + " \\ge " + c) + ")") + ". Second : " + M("x^2 = " + r * r + " \\Rightarrow x = \\pm " + r) + ", on garde " + (sols.filter((x) => x >= c).length ? M(sols.filter((x) => x >= c).join(" ; ")) : "aucune") + " (il faut " + M("x \\ge " + c) + ")." }; },
() => { const a = R.nz(-3, 3), c = R.int(-2, 3), e = R.int(-4, 4), m = c * c + e - a * c;
return { q: "On donne " + M("f(x) = \\begin{cases} " + (a === 1 ? "" : a === -1 ? "-" : a) + "x + m & \\text{si } x < " + c + " \\\\ " + poly([1, 0, e]) + " & \\text{si } x \\ge " + c + " \\end{cases}") + ". Quelle valeur de " + M("m") + " rend le graphe de " + M("f") + " continu (sans saut) ?", spec: { kind: "value", value: m },
sol: "Les deux morceaux doivent donner la même valeur en " + M("x = " + c) + " : " + M(a + " \\cdot " + par(c) + " + m = " + par(c) + "^2" + sg(e)) + ", donc " + M("m = " + m) + "." }; },
] },
{ id: "transf", theme: "fa", label: "Transformer un graphe : f(x − a) + b", ex: "g(x) = (x - 2)^2 + 3", CH: [12], MP: null,
hint: "f(x − a) décale le graphe de a vers la droite ; + b le monte de b ; k·f(x) étire verticalement (et retourne si k < 0).",
lesson: ["Transformations de graphes", "À partir du graphe de \\(f\\), on obtient celui de \\(g\\) par des déplacements.", "\\(g(x) = f(x - a) + b\\) : translation de \\(a\\) horizontalement et de \\(b\\) verticalement. Le point \\((p ; q)\\) devient \\((p + a ; q + b)\\). \\(g(x) = k \\cdot f(x)\\) : les ordonnées sont multipliées par \\(k\\) ; \\(k < 0\\) retourne le graphe.",
["\\(f(x) = x^2\\), \\(g(x) = (x - 2)^2 + 3\\) : sommet \\((2 ; 3)\\)", "\\(P(1 ; 4)\\) sur \\(f\\), \\(g(x) = f(x + 3) - 1\\) : \\(P'(-2 ; 3)\\)"],
"\\(f(x - 2)\\) décale vers la droite (et non vers la gauche) : le signe est inversé."],
g: [
() => { const a = R.nz(-5, 5), b = R.nz(-5, 5);
return { q: "Le graphe de " + M("g(x) = " + xmT(a) + "^2" + sg(b)) + " est obtenu en déplaçant celui de " + M("f(x) = x^2") + ". Quel est le sommet de la parabole de " + M("g") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [a, b] },
sol: M(xmT(a) + "^2") + " décale de " + M(a) + " horizontalement et " + M(sg(b).trim()) + " décale de " + M(b) + " verticalement : le sommet " + M("(0 ; 0)") + " devient " + M("(" + a + " ; " + b + ")") + "." }; },
() => { const p = R.int(-4, 4), q = R.int(-4, 4), a = R.nz(-4, 4), b = R.nz(-4, 4);
return { q: "Le point " + M("P(" + p + " ; " + q + ")") + " est sur le graphe de " + M("f") + ". On pose " + M("g(x) = f" + xmT(a) + sg(b)) + ". Quel point du graphe de " + M("g") + " correspond à " + M("P") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [p + a, q + b] },
sol: "Translation de " + M(a) + " horizontalement et " + M(b) + " verticalement : " + M("(" + p + sg(a) + " ; " + q + sg(b) + ") = (" + (p + a) + " ; " + (q + b) + ")") + "." }; },
() => { const p = R.int(-3, 3), q = R.nz(-4, 4), a = R.nz(-3, 3), b = R.nz(-4, 4), k = R.pick([-1, 2, -2, 3]);
return { q: "Le point " + M("P(" + p + " ; " + q + ")") + " est sur le graphe de " + M("f") + ". On pose " + M("g(x) = " + (k === -1 ? "-" : k) + "f" + xmT(a) + sg(b)) + ". Quel point du graphe de " + M("g") + " correspond à " + M("P") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: [p + a, k * q + b] },
sol: "Abscisse : " + M(p + sg(a) + " = " + (p + a)) + ". Ordonnée : " + M(k + " \\cdot " + par(q) + sg(b) + " = " + (k * q + b)) + ". Point " + M("(" + (p + a) + " ; " + (k * q + b) + ")") + "." }; },
] },
{ id: "trigrel", theme: "es", label: "Relations trigonométriques", ex: "\\sin^2\\alpha + \\cos^2\\alpha = 1", CH: [12], MP: null, codesMATU: "2\\.FO\\.07e",
hint: "sin²α + cos²α = 1 et tan α = sin α / cos α. Pour un angle aigu, sin, cos et tan sont positifs.",
lesson: ["Relations trigonométriques", "Le sinus, le cosinus et la tangente d'un même angle sont liés.", "Pour tout angle \\(\\alpha\\) : \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\) (Pythagore dans le triangle rectangle) et \\(\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}\\). Connaissant l'un des trois, on calcule les deux autres.",
["\\(\\sin\\alpha = \\frac{3}{5}\\), \\(\\alpha\\) aigu : \\(\\cos\\alpha = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}\\), \\(\\tan\\alpha = \\frac{3}{4}\\)"],
"\\(\\sin^2\\alpha\\) signifie \\((\\sin\\alpha)^2\\), pas \\(\\sin(\\alpha^2)\\)."],
g: [
() => { const [a, b, c] = R.pick(TRIPLES), sw = R.rand() < 0.5, [p, q] = sw ? [b, a] : [a, b];
return QV("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + frac(p, c)) + ". Calcule " + M("\\cos\\alpha") + " (fraction).", q / c, M("\\cos^2\\alpha = 1 - " + frac(p * p, c * c) + " = " + frac(q * q, c * c)) + ", donc " + M("\\cos\\alpha = " + frac(q, c)) + " (positif, car " + M("\\alpha") + " est aigu)."); },
() => { const [a, b, c] = R.pick(TRIPLES), sw = R.rand() < 0.5, [p, q] = sw ? [b, a] : [a, b];
return QV("L'angle " + M("\\alpha") + " est aigu et " + M("\\cos\\alpha = " + frac(q, c)) + ". Calcule " + M("\\tan\\alpha") + " (fraction).", p / q, M("\\sin\\alpha = \\sqrt{1 - " + frac(q * q, c * c) + "} = " + frac(p, c)) + ", puis " + M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = " + frac(p, q)) + "."); },
() => { let p, q; do { q = R.int(3, 7); p = R.int(1, q - 1); } while (gcd(p, q) !== 1 || Number.isInteger(Math.sqrt(q * q - p * p)));
const r = q * q - p * p; let k = 1, m = r; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; }
const ex = (k === 1 ? "" : k) + "\\sqrt{" + m + "}";
return QV("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + frac(p, q)) + ". Calcule la valeur exacte de " + M("\\cos\\alpha") + ".", Math.sqrt(r) / q, M("\\cos^2\\alpha = 1 - " + frac(p * p, q * q) + " = " + frac(r, q * q)) + ", donc " + M("\\cos\\alpha = \\frac{" + ex + "}{" + q + "}") + "."); },
] },
);

const rtn = (n, a) => (n === 2 ? "\\sqrt{" + a + "}" : "\\sqrt[" + n + "]{" + a + "}");
const FRP = [[4, 2], [8, 3], [9, 2], [16, 2], [16, 4], [25, 2], [27, 3], [32, 5], [36, 2], [49, 2], [64, 2], [64, 3], [64, 6], [81, 2], [81, 4], [100, 2], [125, 3]];
FINE.push(
{ id: "expfrac", theme: "no", label: "Exposants fractionnaires", ex: "8^{\\frac{2}{3}} = 4", CH: [13], MP: null, codesMATU: "2\\.FO\\.10a",
hint: "\\(a^{1/n}\\) est la racine n-ième de a ; \\(a^{p/n} = (\\sqrt[n]{a})^p\\) ; un exposant négatif donne l'inverse.",
lesson: ["Exposants fractionnaires", "Les puissances s'étendent aux exposants fractionnaires.", "\\(a^{\\frac{1}{n}} = \\sqrt[n]{a}\\) et \\(a^{\\frac{p}{n}} = \\left(\\sqrt[n]{a}\\right)^p = \\sqrt[n]{a^p}\\) (pour \\(a > 0\\)). Les règles restent vraies : \\(a^r \\cdot a^s = a^{r + s}\\), \\((a^r)^s = a^{r s}\\), \\(a^{-r} = \\frac{1}{a^r}\\).",
["\\(8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 4\\)", "\\(16^{-\\frac{3}{4}} = \\frac{1}{(\\sqrt[4]{16})^3} = \\frac{1}{8}\\)", "\\(\\sqrt[3]{x^2} \\cdot \\sqrt{x} = x^{\\frac{2}{3} + \\frac{1}{2}} = x^{\\frac{7}{6}}\\)"],
"Calcule d'abord la racine, puis la puissance : les nombres restent petits."],
g: [
() => { const [a, n] = R.pick(FRP), r = Math.round(a ** (1 / n)), ps = [1, 2, 3, 4, 5].filter((k) => gcd(k, n) === 1 && r ** k <= 1000 && !(k === 1 && R.rand() < 0.3)), p = R.pick(ps.length ? ps : [1]), e = frac(p, n);
return QV("Calcule " + M(a + "^{" + e + "}") + ".", r ** p, M(a + "^{" + e + "} = " + (p === 1 ? rtn(n, a) : "\\left(" + rtn(n, a) + "\\right)^{" + p + "} = " + r + "^{" + p + "}") + " = " + r ** p) + ".", { traps: [TRAP(a * p / n, "On ne multiplie pas la base par l'exposant : " + M(a + "^{" + e + "}") + " est la racine " + (n === 2 ? "carrée" : n + "e") + " de " + M(a) + (p === 1 ? "" : ", à la puissance " + p) + ".")], guide: [GS("Racine " + n + "-ième de " + a + " ?", r, M(rtn(n, a) + " = " + r) + "."), GS("Puissance " + p + " : " + M(r + "^{" + p + "}") + " = ?", r ** p, M(r ** p) + ".")] }); },
() => { const [a, n] = R.pick(FRP), r = Math.round(a ** (1 / n)), ps = [1, 2, 3].filter((k) => gcd(k, n) === 1 && r ** k <= 400), p = R.pick(ps.length ? ps : [1]), e = frac(p, n);
return QV("Calcule " + M(a + "^{-" + e + "}") + " (fraction).", 1 / r ** p, M(a + "^{-" + e + "} = \\frac{1}{" + (p === 1 ? rtn(n, a) : "\\left(" + rtn(n, a) + "\\right)^{" + p + "}") + "} = " + frac(1, r ** p)) + ".", { traps: [TRAP(-(r ** p), "Un exposant négatif ne rend pas le nombre négatif : il donne l'inverse."), TRAP(r ** p, "L'exposant négatif donne l'inverse : " + M("\\frac{1}{" + r ** p + "}") + ".")], guide: [GS("Racine " + n + "-ième de " + a + " ?", r, M(r) + "."), GS("Puissance " + p + " ?", r ** p, M(r ** p) + "."), GS("Exposant négatif : l'inverse ?", 1 / r ** p, M(frac(1, r ** p)) + ".")] }); },
() => { const n1 = R.int(2, 5), p1 = R.int(1, n1 + 2), n2 = R.pick([2, 3]), p2 = R.int(1, 3), sgn = R.pick([1, 1, -1]), num = p1 * n2 + sgn * p2 * n1, den = n1 * n2;
if (gcd(p1, n1) !== 1 || gcd(p2, n2) !== 1 || num === 0) return GEN.expfrac(3);
const xp = (k) => (k === 1 ? "x" : "x^{" + k + "}"), r1 = rtn(n1, xp(p1)), r2 = rtn(n2, xp(p2));
return QV("Écris " + M(sgn > 0 ? r1 + " \\cdot " + r2 : "\\frac{" + r1 + "}{" + r2 + "}") + " sous la forme " + M("x^r") + " (avec " + M("x > 0") + "). Donne " + M("r") + ".", num / den,
M(sgn > 0 ? "x^{" + frac(p1, n1) + "} \\cdot x^{" + frac(p2, n2) + "}" : "\\frac{x^{" + frac(p1, n1) + "}}{x^{" + frac(p2, n2) + "}}") + " : " + M("r = " + frac(p1, n1) + (sgn > 0 ? " + " : " - ") + frac(p2, n2) + " = " + frac(num, den)) + ".", { traps: sgn > 0 ? [TRAP((p1 * p2) / (n1 * n2), "Pour un produit de puissances, on additionne les exposants (on ne les multiplie pas).")] : [TRAP((p1 * n2 + p2 * n1) / den, "Pour un quotient de puissances, on soustrait les exposants.")], guide: [GS("Premier exposant (racine " + n1 + "-ième de " + M(xp(p1)) + ") ?", p1 / n1, M(frac(p1, n1)) + "."), GS("Second exposant ?", p2 / n2, M(frac(p2, n2)) + "."), GS((sgn > 0 ? "Produit : on additionne" : "Quotient : on soustrait") + " les exposants. r = ?", num / den, M(frac(num, den)) + ".")] }); },
] },
{ id: "vecteurs", theme: "es", label: "Vecteurs : composantes, norme, produit scalaire", ex: "\\vec{AB} = \\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}", CH: [13], MP: null,
hint: "Composantes de AB : arrivée moins départ. Norme : √(x² + y²). Produit scalaire : x·x' + y·y' ; il est nul si les vecteurs sont perpendiculaires.",
lesson: ["Vecteurs dans le plan", "Un vecteur est un déplacement : une direction, un sens, une longueur.", "\\(\\vec{AB} = \\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}\\). On additionne et on multiplie par un nombre composante par composante. Norme : \\(\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}\\). Produit scalaire : \\(\\vec{u} \\cdot \\vec{v} = x x' + y y'\\) ; \\(\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0\\).",
["\\(A(1 ; 2)\\), \\(B(4 ; 6)\\) : \\(\\vec{AB} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}\\), \\(\\|\\vec{AB}\\| = 5\\)", "\\(\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix} = 6 - 6 = 0\\) : perpendiculaires"],
"Pour \\(\\vec{AB}\\), c'est l'arrivée moins le départ, pas l'inverse."],
g: [
() => { const A = [R.int(-5, 5), R.int(-5, 5)], B = [R.int(-5, 5), R.int(-5, 5)]; if (A[0] === B[0] && A[1] === B[1]) return GEN.vecteurs(1);
return { q: "On donne " + M("A(" + A[0] + " ; " + A[1] + ")") + " et " + M("B(" + B[0] + " ; " + B[1] + ")") + ". Quelles sont les composantes de " + M("\\vec{AB}") + " ? Réponds « x ; y ».", guide: [GS("Arrivée moins départ : " + M(B[0] + " - " + par(A[0])) + " = ?", B[0] - A[0], M(B[0] - A[0]) + "."), GS(M(B[1] + " - " + par(A[1])) + " = ?", B[1] - A[1], M(B[1] - A[1]) + "."), { ask: "Composantes ? Réponds « x ; y ».", spec: { kind: "pair", values: [B[0] - A[0], B[1] - A[1]] }, sol: M("\\vec{AB} = \\begin{pmatrix} " + (B[0] - A[0]) + " \\\\ " + (B[1] - A[1]) + " \\end{pmatrix}") + "." }], spec: { kind: "pair", values: [B[0] - A[0], B[1] - A[1]] },
sol: "Arrivée moins départ : " + M("\\vec{AB} = \\begin{pmatrix} " + B[0] + " - " + par(A[0]) + " \\\\ " + B[1] + " - " + par(A[1]) + " \\end{pmatrix} = \\begin{pmatrix} " + (B[0] - A[0]) + " \\\\ " + (B[1] - A[1]) + " \\end{pmatrix}") + "." }; },
() => { if (R.rand() < 0.5) { const [a, b, c] = R.pick(TRIPLES.filter((t) => t[2] <= 15)), A = [R.int(-4, 4), R.int(-4, 4)], sx = R.sign(), sy = R.sign(), B = [A[0] + sx * a, A[1] + sy * b];
return QV("On donne " + M("A(" + A[0] + " ; " + A[1] + ")") + " et " + M("B(" + B[0] + " ; " + B[1] + ")") + ". Calcule la norme " + M("\\|\\vec{AB}\\|") + ".", c, M("\\vec{AB} = \\begin{pmatrix} " + sx * a + " \\\\ " + sy * b + " \\end{pmatrix}") + ", " + M("\\|\\vec{AB}\\| = \\sqrt{" + a * a + " + " + b * b + "} = " + c) + ".", { traps: [TRAP(a + b, "La norme n'est pas la somme des composantes : " + M("\\sqrt{x^2 + y^2}") + "."), TRAP(c * c, "C'est le carré de la norme : prends la racine.")], guide: [GS("Composantes de " + M("\\vec{AB}") + " : " + M("x_B - x_A") + " = ?", sx * a, M(sx * a) + "."), GS(M("y_B - y_A") + " = ?", sy * b, M(sy * b) + "."), GS("Norme " + M("\\sqrt{" + a * a + " + " + b * b + "}") + " = ?", c, M(c) + ".")] }); }
const u = [R.nz(-5, 5), R.nz(-5, 5)], v = [R.nz(-5, 5), R.nz(-5, 5)], k = R.pick([2, 3, -2]), m = R.pick([1, 2, -1, -3]), w = [k * u[0] + m * v[0], k * u[1] + m * v[1]];
const cm = (c) => (c === 1 ? " + " : c === -1 ? " - " : c < 0 ? " - " + -c : " + " + c);
return { q: "On donne " + M("\\vec{u} = \\begin{pmatrix} " + u[0] + " \\\\ " + u[1] + " \\end{pmatrix}") + " et " + M("\\vec{v} = \\begin{pmatrix} " + v[0] + " \\\\ " + v[1] + " \\end{pmatrix}") + ". Calcule les composantes de " + M(k + "\\vec{u}" + cm(m) + "\\vec{v}") + ". Réponds « x ; y ».", guide: [GS("Première composante : " + M(k + " \\cdot " + par(u[0]) + cm(m) + (Math.abs(m) === 1 ? "" : "\\cdot ") + par(v[0])) + " = ?", w[0], M(w[0]) + "."), GS("Seconde composante ?", w[1], M(w[1]) + "."), { ask: "Composantes ? Réponds « x ; y ».", spec: { kind: "pair", values: w }, sol: M("(" + w[0] + " ; " + w[1] + ")") + "." }], spec: { kind: "pair", values: w },
sol: "Composante par composante : " + M(k + " \\cdot " + par(u[0]) + cm(m) + (Math.abs(m) === 1 ? "" : "\\cdot ") + par(v[0]) + " = " + w[0]) + " et " + M(k + " \\cdot " + par(u[1]) + cm(m) + (Math.abs(m) === 1 ? "" : "\\cdot ") + par(v[1]) + " = " + w[1]) + "." }; },
() => { if (R.rand() < 0.5) { const u = [R.nz(-6, 6), R.nz(-6, 6)], v = [R.nz(-6, 6), R.nz(-6, 6)], p = u[0] * v[0] + u[1] * v[1];
return QV("Calcule le produit scalaire " + M("\\begin{pmatrix} " + u[0] + " \\\\ " + u[1] + " \\end{pmatrix} \\cdot \\begin{pmatrix} " + v[0] + " \\\\ " + v[1] + " \\end{pmatrix}") + ".", p, M(par(u[0]) + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + par(v[1]) + " = " + p) + ".", { traps: [TRAP(u[0] * v[0] - u[1] * v[1], "Le produit scalaire additionne les deux produits : " + M("x_1 x_2 + y_1 y_2") + "."), TRAP(u[0] * v[1] + u[1] * v[0], "On multiplie les composantes correspondantes : x avec x, y avec y.")], guide: [GS("Produit des premières composantes ?", u[0] * v[0], M(par(u[0]) + " \\cdot " + par(v[0]) + " = " + u[0] * v[0]) + "."), GS("Produit des secondes ?", u[1] * v[1], M(u[1] * v[1]) + "."), GS("Somme ?", p, M(p) + ".")] }); }
const a = R.nz(-4, 4), b = R.nz(-4, 4), k = R.nz(-5, 5), d = (-a * k) / b; if (!Number.isInteger(d) || d === 0) return GEN.vecteurs(3);
return QV("Pour quelle valeur de " + M("k") + " les vecteurs " + M("\\begin{pmatrix} " + a + " \\\\ " + b + " \\end{pmatrix}") + " et " + M("\\begin{pmatrix} k \\\\ " + d + " \\end{pmatrix}") + " sont-ils perpendiculaires ?", k,
"Produit scalaire nul : " + M(a + "k + " + par(b) + " \\cdot " + par(d) + " = 0") + ", donc " + M(a + "k = " + -b * d) + " et " + M("k = " + k) + ".", { traps: [TRAP(-k, "Attention au signe en isolant k : " + M(a + "k = " + -b * d) + ".")], guide: [GS("Perpendiculaires : produit scalaire nul, " + M(a + "k + " + par(b) + " \\cdot " + par(d) + " = 0") + ". Combien vaut " + M(par(b) + " \\cdot " + par(d)) + " ?", b * d, M(b * d) + "."), GS("Donc " + M(a + "k = " + -b * d) + " : k = ?", k, M("k = " + k) + ".")] }); },
] },
);



const FINE_REMOVED = ["decim", "unites", "aires"];

const FINE_PATCH = {
arith: { label: "PGDC et PPMC" },
rel: { label: "Nombres relatifs : multiplier, diviser, priorités", CH: [10], again: [11] },
fracadd: { label: "Fractions : additionner, soustraire" },
prop: { label: "Quatrième proportionnelle, règle de trois" },
valnum: { label: "Substituer dans une expression littérale" },
angtri: { label: "Angles des triangles et quadrilatères" },
diagr: { label: "Diagrammes et moyennes" },
vol: { label: "Volumes : prisme droit et cylindre", CH: [10], again: [11] },
droites: { MP: [13, "S1"] },
};
(function registerFine() {
for (const id of FINE_REMOVED) {
const i = NOTIONS.findIndex((n) => n.id === id);
if (i >= 0) NOTIONS.splice(i, 1);
delete GEN[id]; delete HINTS_EXTRA[id]; delete LESSONS_EXTRA[id];
if (typeof PROB !== "undefined") delete PROB[id];
if (typeof PROB_EXTRA !== "undefined") delete PROB_EXTRA[id];
}
for (const [id, ch] of Object.entries(FINE_PATCH)) { const n = NOTIONS.find((x) => x.id === id); if (n) Object.assign(n, ch); }
for (const f of FINE) {
const n = { id: f.id, theme: f.theme, label: f.label, ex: f.ex, CH: f.CH, FR: null };
if (f.again) n.again = f.again;
if (f.MP !== undefined) n.MP = f.MP;

let at = -1; NOTIONS.forEach((x, i) => { if (x.CH && f.CH && x.CH[0] <= f.CH[0]) at = i; });
if (f.CH) NOTIONS.splice(at + 1, 0, n); else NOTIONS.push(n);
GEN[f.id] = (d) => f.g[Math.min(d, f.g.length) - 1]();
HINTS_EXTRA[f.id] = f.hint;
LESSONS_EXTRA[f.id] = f.lesson;
}
})();





const VAR = {};
const V = (id, lv, ...fns) => { (VAR[id] = VAR[id] || {})[lv] = fns; };
const V34 = (id, ...fns) => { V(id, 3, ...fns); V(id, 4, ...fns); };
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const chf = (v) => (+v).toFixed(2).replace(".", "{,}");
const dT = (v) => decTxt(r6(v));
const d1 = (a, b) => R.int(Math.round(a * 10), Math.round(b * 10)) / 10;
const d2 = (a, b) => R.int(Math.round(a * 100), Math.round(b * 100)) / 100;
const nonInt = (f) => { let v; do v = f(); while (Number.isInteger(v)); return v; };
const mille = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

const clean = (f) => { let q; for (let i = 0; i < 20; i++) { q = f(); if (!trivialQ(q, 0)) break; } return q; };
const NTH = ["", "", "demi", "tiers", "quart", "cinquième", "sixième", "septième", "huitième"];
const MULT = ["", "", "le double", "le triple", "le quadruple", "le quintuple"];


const irr = (lo, hi) => { let a, b; do { b = R.int(lo, hi); a = R.int(2, b - 1); } while (gcd(a, b) !== 1); return [a, b]; };
const QE = (q, value, sol, round = 0.01, traps) => Object.assign({ q, spec: { kind: "value", value, round, exactOk: true }, sol }, traps ? { traps: QVtraps(value, traps) } : {});
const QRad = (q, value, sol) => ({ q, spec: { kind: "value", value, radical: true }, sol });
const QS = (q, value, sol) => ({ q, spec: { kind: "value", value, sci: true }, sol });
const QSet = (q, values, sol) => ({ q, spec: { kind: "set", values }, sol });
const QPair = (q, values, sol) => ({ q, spec: { kind: "pair", values }, sol });
const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41]];
const DEG = Math.PI / 180;
const PYT = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];


const VARX = {};
const PROBX = {};


