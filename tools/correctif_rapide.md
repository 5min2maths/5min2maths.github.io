# Correctif rapide (MUST 16, 11.12.2026)

But : après l'ouverture du 11.01.2027, un corrigé faux ou un énoncé absurde est corrigé **dans la journée**, et une
publication ratée est annulée **en une commande**. Le code est gelé le 02.01 : après cette date, seules les corrections
passent (pas de nouveauté).

## 1. Repérer
- Commentaire ou vote 👎 d'un élève : `python3 tools/suivi.py` (onglet Commentaires), routine quotidienne de 10 min.
- Erreur JavaScript : onglet Erreurs du suivi (journal envoyé par l'app).
- Robot de la nuit et tests de la nuit : `suivi/robot/resume.txt`, `suivi/tests_nuit/dernier.txt` (aussi dans `tools/must.py`).
- Classer : **urgent** (réponse juste refusée, corrigé faux, écran bloqué, progression perdue) ou **peut attendre**
  (formulation, figure perfectible, difficulté discutable).

## 2. Corriger (urgent seulement, le jour même)
1. Retrouver la question : le code `notion-niveau-graine` du commentaire → `Engine.fromCode("…")` dans la console,
   ou `tests/_trace.html`.
2. Corriger dans `~/Projets/5min2maths` (master), le plus petit changement possible.
3. **Codes figés** : si les tirages suisses ou français changent, régénérer l'empreinte avec une raison :
   `python3 tools/suisse_ref.py --gel-ok "corrigé faux q-xxx"` (ou `tools/france_ref.py`) ; c'est journalisé dans
   `tools/codes_gel.log`. Ne jamais déplacer une forme d'un niveau à l'autre après le 11.01 (le carnet « À polir »
   retrouverait une autre question).
4. Ajouter le cas à la page de test du THÈME (jamais une nouvelle page datée).
5. Publier : `tools/publier.sh "Correctif : …"` (suite rapide, 2–4 min ; `--complet` si le moteur ou le chargement
   sont touchés). Exception à « une publication par jour » : bug bloquant, avec l'accord de l'enseignant.
6. Les élèves reçoivent la version au retour dans l'app (service worker : « Nouvelle version prête », rechargement à
   l'accueil ; MUST 22).

## 3. Revenir à la version précédente (publication ratée)
Chaque publication réussie reçoit une étiquette locale `pub-AAAA-MM-JJ-HHMM` (`git tag` pour la liste).

    git revert --no-edit <dernier_commit_publié>..HEAD   # ou : git revert -m 1 <fusion>
    tools/publier.sh "Retour à la version du <date>"

On ne réécrit jamais l'historique publié (pas de `push --force`) : un retour est un nouveau commit, que le service
worker distribue comme une mise à jour normale. Pour voir l'écart : `git diff pub-AAAA-MM-JJ-HHMM HEAD --stat -- src/`.

## 4. Après
- Une ligne `horodatage | ce qui a été fait` dans `tools/commentaires_traites.txt`, relancer `tools/suivi.py`.
- Si le même genre d'erreur peut exister ailleurs : relevé par sonde (même générateur, autres classes), lot du lendemain.
