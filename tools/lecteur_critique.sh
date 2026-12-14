#!/bin/bash
# LECTEUR CRITIQUE quotidien (05.12, décision de l'enseignant du 04.12 : « mettre des agents lecteurs très critiques en place »).
# Remplace la revue libre des élèves Claude (tools/eleves_claude_quotidien.sh, gardé pour mémoire) dans le cron de 6 h 40.
# Chaque matin : un chapitre de la classe (rotation, fichier suivi/relecture/lecteur_<classe>.txt = prochain chapitre),
# 1–2 jours AVANT la fiche de relecture de l'enseignant (suivi/relecture/<classe>.html, tools/fiche_relecture.py).
#  1. tests/_lecture.html construit le DOSSIER du chapitre : pour chaque notion, la leçon (Devine faux et son retour,
#     Visualise, Manipule, Retiens), et 2 questions par niveau + 1 défi (même sélection que la fiche) avec tout ce que voit
#     un élève qui se trompe : énoncé, figure, indice, message de chaque piège, réponse quelconque, pas à pas, corrigé.
#  2. Claude lit le dossier avec une GRILLE FERMÉE (tirée des commentaires de l'enseignant du 04.12) et écrit au plus
#     10 remarques classées : suivi/lectures/AAAA-MM-JJ.md. Rien n'est modifié dans l'app ; rien n'est publié.
# Usage manuel : tools/lecteur_critique.sh [classe] [chapitre] [dossier_source]  (dossier_source : autre worktree, calibrage)
set -u
R=/home/jj/Projets/5min2maths
G=${1:-11}
ST="$R/suivi/relecture/lecteur_$G.txt"
CH=${2:-$(cat "$ST" 2>/dev/null || echo 1)}
SRC=${3:-$R/../5min2maths-wt/quotidien}
D=${LECT_NOM:-$(date +%F)}   # LECT_NOM : autre nom de sortie (calibrage)
OUT="$R/suivi/lectures"; mkdir -p "$OUT" "$R/suivi/relecture"
# 10.12 : la machine démarre souvent après 6 h 40 (rien depuis le 07.12) → rattrapage horaire 7 h–20 h (ligne de cron à ajouter) ;
# en lancement automatique (sans argument), un seul essai par jour : le journal du jour existe → rien à faire.
[ -z "${1:-}" ] && [ -e "$OUT/$D.log" ] && exit 0
# 05.12 : jeton durable pour les tâches automatiques (claude setup-token), gardé hors du dépôt
[ -r /home/jj/.config/pepite/claude_token ] && export CLAUDE_CODE_OAUTH_TOKEN=$(cat /home/jj/.config/pepite/claude_token)
C=$(ls -d /home/jj/.vscode/extensions/anthropic.claude-code-*/resources/native-binary/claude 2>/dev/null | sort -V | tail -1)
[ -x "$C" ] || { echo "$D : binaire claude introuvable" >> "$OUT/erreurs.log"; exit 1; }
if [ -z "${3:-}" ]; then   # copie jetable remise sur master (comme les élèves Claude)
  cd "$R" || exit 1
  [ -d "$SRC" ] || git worktree add -q "$SRC" -B quotidien master
  cd "$SRC" && git reset -q --hard master && git clean -qfd >/dev/null 2>&1
fi
cd "$SRC" || exit 1
git -C "$R" show master:tests/_lecture.html > tests/_lecture.html 2>/dev/null || cp "$R/tests/_lecture.html" tests/_lecture.html
DOS="$OUT/dossier_${G}_ch${CH}.txt"
# 13.12 (enseignant : partage France du 11.01 = Terminale) : classe « Tle » = Terminale France (profil FR dans tests/_lecture.html).
if [ "$G" = "Tle" ]; then CLASSE_TXT="ici Terminale, lycée en France, spécialité mathématiques, élèves de 17–18 ans ; programme officiel français, notation française, aucun terme ni contexte suisse"
# 14.12 (synthèse des lectures de nuit : fr6…fr11 lus comme une 11e genevoise, « niveau trop bas » faux) : classes France.
elif [[ "$G" =~ ^fr([0-9]+)$ ]]; then FN=${BASH_REMATCH[1]}; CLASSE_TXT="ici $(case $FN in 6) echo 6e;; 7) echo 5e;; 8) echo 4e;; 9) echo 3e;; 10) echo Seconde;; 11) echo Première;; esac), $([ $FN -ge 10 ] && echo lycée || echo collège) en France, élèves de $((FN + 5))–$((FN + 6)) ans ; programme officiel français, notation française, aucun terme ni contexte suisse"
elif [ "$G" -ge 12 ] 2>/dev/null; then CLASSE_TXT="ici classe $G = $([ "$G" = 12 ] && echo 1re || echo $((G - 11))e) année du Collège de Genève (gymnase), élèves de 15–18 ans"
else CLASSE_TXT="ici classe $G du CO genevois, 11e = dernière année du secondaire I, élèves de 14–15 ans"; fi
nice timeout 600 chromium --headless --disable-gpu --no-sandbox --virtual-time-budget=300000 --dump-dom "file://$SRC/tests/_lecture.html#classe=$G&chap=$CH" 2>/dev/null \
  | python3 -c "import sys,re,html;m=re.search(r'<pre id=\"out\">(.*?)</pre>',sys.stdin.read(),re.S);print(html.unescape(m.group(1)) if m else 'ÉCHEC : pas de dossier')" > "$DOS"
TITRE=$(head -1 "$DOS")
grep -q "^# Dossier" "$DOS" || { echo "$D : dossier vide (classe $G, chapitre $CH)" >> "$OUT/erreurs.log"; exit 1; }
PREV=$(ls -1 "$OUT"/20*.md 2>/dev/null | tail -5 | tr '\n' ' ')
PROMPT="Tu es LECTEUR CRITIQUE de Pépite², une app de maths pour élèves ($CLASSE_TXT). Lis le dossier $DOS : pour chaque notion du chapitre, ce que voit un élève qui SE TROMPE (leçon : Devine faux puis la suite ; questions : énoncé, figure, indice, message de chaque piège, réponse quelconque, pas à pas, corrigé).
Tu lis avec DEUX regards : un enseignant de maths très exigeant, et un élève perdu qui vient de se tromper. Sois très critique, mais ne signale QUE ce qui relève de cette grille (tirée des vrais commentaires de l'enseignant) :
G1 message de piège qui donne la réponse (ou rend le 2e essai gratuit) ; G2 message de piège qui ne correspond pas à l'erreur faite ; G3 indice qui parle d'autre chose que la question posée, ou trop générique pour aider ; G4 pas à pas : étape qui répète la question, étape qui ne dit pas quoi calculer, nombre qui « tombe du ciel » (l'élève ne peut pas savoir d'où il vient) ; G5 rappel de cours / Retiens pas clair, ou sans rapport avec les questions du chapitre ; G6 leçon : Devine, Visualise ou Manipule déconnectés de ce que demandent les questions (ex. leçon sur un calcul, questions sur l'encadrement) — pour CHAQUE leçon, compare explicitement ses défis aux formes des questions de niveaux 2–3 et au défi de la notion, et dis quelle forme de question la leçon ne prépare pas ; G7 figure qui donne la propriété à trouver (ex. angle droit marqué alors qu'il faut le démontrer) ou incohérente avec l'énoncé ; G8 formulation ambiguë ou fausse (ex. « quel point » au lieu de « quel couple de valeurs »), texte cassé (formule collée au texte, « : » disparu, TeX brut visible) ; G9 question en dessous du niveau de la classe (niveau 9e servi en 11e) ou sans intérêt ; G10 corrigé faux (refais les calculs). G11 niveau qui ne respecte pas la grille de difficulté (validée par l'enseignant, tools/grille_difficulte.md) : un niveau 1 qui n'est pas une application directe aux données « mâchées » (en géométrie, tout est sur la figure), un niveau 3 qui n'est pas un vrai problème (situation à modéliser, problème inverse, plusieurs étapes à organiser ; ni QCM ni figure en géométrie), ou un niveau 2 aussi difficile ou plus difficile que le niveau 3 de la même notion (compare les questions des niveaux entre elles).
Choix voulus, à NE PAS signaler : le signe ÷ ; « ⏎ » = retour à la ligne voulu (l'app remplace « : » par un retour à la ligne) ; « Réponse quelconque → aucun message particulier » (normal) ; les marques TeX du dossier lui-même (\\sqrt, ^, \\cdot sont rendus en formules dans l'app : ne signale du TeX que s'il est visiblement cassé, collé ou mal fermé) ; les problèmes marqués FAUX SIGNAL dans $SRC/tools/ETAT.md.
Lis aussi les lectures récentes ($PREV) : ne répète pas un problème déjà signalé, sauf s'il est encore là (dis-le).
Ta RÉPONSE est le fichier de lecture lui-même (le script l'enregistre dans $OUT/$D.md) : réponds UNIQUEMENT par son contenu, en français, court, sans phrase d'introduction ni de conclusion : 1re ligne « Lecture critique du $D · $TITRE · N remarque(s) dont X grave(s) » ; puis AU PLUS 10 remarques, les plus coûteuses pour un élève d'abord, chacune : gravité (grave = l'élève apprend faux ou décroche ; moyen = l'élève est dérouté ; faible), critère (G1–G10), code q-… ou notion, texte exact du dossier entre guillemets, pourquoi ça coûte à l'élève (une phrase), correction proposée (une ligne, resserrer plutôt qu'enrichir). Termine par une ligne « Rien à signaler pour : » (notions lues sans remarque). Tu ne peux écrire aucun fichier : n'essaie pas."
flock /tmp/bot5m2m.lock nice -n 10 timeout 2400 "$C" -p "$PROMPT" --max-turns 30 --permission-mode acceptEdits \
  --allowedTools "Read" "Bash(ls:*)" "Bash(grep:*)" > "$OUT/$D.brut" 2> "$OUT/$D.log"
# la réponse commence à la ligne « Lecture critique du … » (avertissements éventuels avant : au journal)
sed -n '/^Lecture critique du/,$p' "$OUT/$D.brut" > "$OUT/$D.md"; cat "$OUT/$D.brut" >> "$OUT/$D.log"; rm -f "$OUT/$D.brut"
if [ -s "$OUT/$D.md" ]; then
  mkdir -p /home/jj/Dropbox/Projets/5min2maths/suivi/lectures && cp "$OUT/$D.md" /home/jj/Dropbox/Projets/5min2maths/suivi/lectures/
  [ -z "${2:-}" ] && { N=$(grep -c "^[0-9]*\. " <(nice timeout 300 chromium --headless --disable-gpu --no-sandbox --virtual-time-budget=60000 --dump-dom "file://$SRC/tests/_lecture.html#classe=$G" 2>/dev/null | python3 -c "import sys,re,html;m=re.search(r'<pre id=\"out\">(.*?)</pre>',sys.stdin.read(),re.S);print(html.unescape(m.group(1)) if m else '')")); [ "${N:-0}" -gt 0 ] || N=12; echo $(( CH % N + 1 )) > "$ST"; }
else echo "$D : pas de lecture produite (voir $D.log)" >> "$OUT/erreurs.log"; fi
