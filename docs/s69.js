
(function () {
globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
repere: { label: "Points et courbes d'une fonction", hint: "Un point (a ; b) est sur la courbe de f quand f(a) = b : calcule l'image de son abscisse.",
lesson: { regle: "On représente \\(f\\) en plaçant les points \\((x \\,;\\, f(x))\\) d'un tableau de valeurs. Un point \\((a \\,;\\, b)\\) est sur la courbe si et seulement si \\(f(a) = b\\). Sur l'axe des abscisses, \\(y = 0\\) ; sur l'axe des ordonnées, \\(x = 0\\).",
exemple: ["\\(f(x) = 2x - 3\\) : \\(f(4) = 5\\), donc \\((4 \\,;\\, 5)\\) est sur la droite, \\((4 \\,;\\, 6)\\) non.", "Intersection de \\(f(x) = 2x - 3\\) et \\(g(x) = -x + 6\\) : \\(2x - 3 = -x + 6\\), \\(x = 3\\), \\(y = 3\\) : point \\((3 \\,;\\, 3)\\)."],
piege: "Un point s'écrit (abscisse ; ordonnée). Le carré d'un nombre négatif est positif : \\((-3)^2 = 9\\)." } },
tabval: { hint: "Image : remplace x et calcule. Pré-image (antécédent) : résous f(x) = y.",
lesson: { regle: "Pour calculer une image, on remplace \\(x\\) par la valeur donnée. Pour trouver une pré-image (un antécédent) de \\(y\\), on résout l'équation \\(f(x) = y\\).",
exemple: ["\\(f(x) = 2x - 3\\) : \\(f(-2) = -7\\) ; \\(f(x) = 5\\) donne \\(x = 4\\).", "\\(f(x) = x^2 - 2x - 3\\) : \\(f(-1) = 1 + 2 - 3 = 0\\) et \\(f(3) = 0\\) : deux pré-images de 0.", "Hausse de 30 % puis baisse de 20 % : \\(k(x) = 1{,}3 \\cdot 0{,}8x = 1{,}04x\\)."],
piege: "Parenthèses autour d'un nombre négatif : \\((-2)^2 = 4\\), mais \\(-2^2 = -4\\). Les pourcentages successifs se multiplient, ils ne s'additionnent pas." } },
affine: { hint: "f(x) = ax + b : a = (différence des images) ÷ (différence des x) ; b = f(0).",
lesson: { regle: "Linéaire : \\(f(x) = ax\\) (droite par l'origine). Affine : \\(f(x) = ax + b\\). La pente \\(a\\) dit de combien \\(f(x)\\) varie quand \\(x\\) augmente de 1 ; \\(b = f(0)\\) est l'ordonnée à l'origine. Par deux points : \\(a = \\frac{y_B - y_A}{x_B - x_A}\\), puis \\(b\\) avec un des points.",
exemple: ["\\(A(1 \\,;\\, 3)\\), \\(B(4 \\,;\\, 9)\\) : \\(a = \\frac{6}{3} = 2\\), \\(2 \\cdot 1 + b = 3\\), \\(b = 1\\) : \\(f(x) = 2x + 1\\).", "\\(g(-1) = 7\\), \\(g(4) = 5\\) : \\(a = -\\frac{2}{5}\\), \\(b = \\frac{33}{5}\\)."],
piege: "La pente est vertical ÷ horizontal, dans le même ordre en haut et en bas. \\(f(x) = 5\\) est constante, \\(f(x) = -4x\\) linéaire." } },
fctlec: { hint: "Image : pars de l'axe horizontal. Pré-images, solutions de f(x) = k : pars de l'axe vertical.",
lesson: { regle: "Lire \\(f(a)\\) : on part de \\(a\\) sur l'axe horizontal, on va jusqu'à la courbe, puis on lit la hauteur. Résoudre graphiquement \\(f(x) = k\\) : on trace \\(y = k\\) et on lit les abscisses des points d'intersection ; \\(f(x) = g(x)\\) : abscisses des points communs des deux courbes.",
exemple: ["Droite : linéaire si elle passe par l'origine, affine sinon, constante si horizontale ; parabole : quadratique.", "\\(-x + 2 = \\frac{1}{2}x - 2\\) : lu vers \\(2{,}7\\) ; par le calcul \\(x = \\frac{8}{3}\\)."],
piege: "La solution de \\(f(x) = g(x)\\) est une abscisse, pas la hauteur du point commun." } },
});
})();
















