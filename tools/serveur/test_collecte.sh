#!/usr/bin/env bash
# Test de bout en bout du point de collecte (tools/serveur/collecte.php, 11.12) : serveur PHP local, envois au format de l'app
# (mêmes champs que src/app.js), relecture par les requêtes des outils (suivi.py, stats du point), quotas anti-abus.
# Usage : tools/serveur/test_collecte.sh   → « collecte : N vérifications, aucun échec » ou la liste des échecs.
set -u
D=$(mktemp -d); trap 'kill $PID 2>/dev/null; rm -rf "$D"' EXIT
printf 'cle_lecture = "cle-test"\nbase = "%s/c.sqlite"\nsel = "sel-test"\n' "$D" > "$D/c.ini"
PORT=$((20000 + RANDOM % 20000))
PEPITE_COLLECTE_INI="$D/c.ini" php -S 127.0.0.1:$PORT "$(dirname "$0")/collecte.php" >"$D/log" 2>&1 & PID=$!
sleep 0.6
U="http://127.0.0.1:$PORT/"
P() { curl -s -X POST -H 'Content-Type: text/plain' --data-binary "$1" "$U"; }
G() { curl -s "$U?$1"; }
ok=0; ko=0
chk() { if echo "$2" | grep -q -- "$3"; then ok=$((ok+1)); else ko=$((ko+1)); echo "ÉCHEC $1 : attendu « $3 », reçu : ${2:0:300}"; fi; }

chk "vote" "$(P '{"code":"pyth-2-ab","vote":"down","date":"2027-01-11","dev":"abcd1234"}')" '"ok":true'
chk "vote invalide" "$(P '{"code":"pyth-2-ab","vote":"bof","dev":"abcd1234"}')" '"ok":false'
chk "ouverture" "$(P '{"ev":"open","date":"2027-01-11","dev":"abcd1234"}')" '"ok":true'
chk "début" "$(P '{"ev":"start","date":"2027-01-11","dev":"abcd1234","niveau":"CH-11","fmt":"5"}')" '"ok":true'
chk "séance" "$(P '{"ev":"session","date":"2027-01-11","dev":"abcd1234","niveau":"CH-11","fmt":"5","n":6,"score":4,"min":5.5}')" '"ok":true'
chk "question" "$(P '{"ev":"q","uid":"u1","dev":"abcd1234","date":"2027-01-11","niveau":"CH-11","fmt":"5","code":"idrem-1-zz","d":1,"kind":"drill","issue":"ok","essais":1,"illis":0,"sec":42.5,"aide":"","rep1":"=SOMME(A1)","diag":0,"redo":0}')" '"ok":true'
chk "commentaire" "$(P '{"ev":"comment","code":"idrem-1-zz","niveau":"11e","text":"trop dur\nvraiment","dev":"abcd1234"}')" '"ok":true'
chk "erreur JS" "$(P '{"ev":"err","dev":"abcd1234","msg":"TypeError: x","src":"s12.js","ligne":10,"col":3,"pile":"a@b","version":"abc","ecran":"home","niveau":"CH-11","date":"2027-01-11"}')" '"ok":true'
chk "chapitre" "$(P '{"ev":"now","niveau":"CH-11","mois":"2027-01","ids":"idrem,factor"}')" '"ok":true'
chk "corps illisible" "$(P 'pas du json')" '"ok":false'

chk "grade 1" "$(G 'grade=Penseur&app=abcd1234')" '"n":1'
chk "grade 2" "$(G 'grade=Penseur&app=wxyz9876')" '"n":2'
chk "grade stable" "$(G 'grade=Penseur&app=abcd1234')" '"n":1'
chk "grade invalide" "$(G 'grade=Roi&app=abcd1234')" 'invalide'

chk "clé exigée" "$(G 'commentaires=mauvaise')" 'clé absente ou incorrecte'
chk "commentaires" "$(G 'commentaires=cle-test')" '"commentaire":"trop dur vraiment"'
chk "date ISO" "$(G 'commentaires=cle-test')" '"recu":"20[0-9][0-9]-[0-9][0-9]-[0-9][0-9]T[0-9:]*\.[0-9]*Z"'
chk "questions" "$(G 'questions=cle-test&jours=60')" '"idrem-1-zz","idrem",1'
chk "pas de formule" "$(G 'questions=cle-test')" "\"'=SOMME(A1)\""
chk "erreurs" "$(G 'erreurs=cle-test&jours=7')" 'TypeError: x'
chk "visites" "$(G 'visites=cle-test')" '\["abcd1234","2027-01-11"\]'
chk "chapitres" "$(G 'chapitres=cle-test')" '"notions":"idrem,factor"'
chk "activité" "$(G 'activite=cle-test')" '"seances_terminees":1'
chk "activité réussite" "$(G 'activite=cle-test')" '"reussite_moy":0.67'
chk "comptes de grades" "$(G 'gradescomptes=cle-test')" '\["Penseur",2\]'
chk "testeurs" "$(G 'testeurs=1')" '"testeurs_total":1'
chk "bilan des votes" "$(G '')" '"pyth · niveau 2":{"up":0,"down":1,"facile":0}'
chk "CORS" "$(curl -s -i "$U?grade=Pousse&app=abcd1234" | tr -d '\r')" 'Access-Control-Allow-Origin: \*'

# anti-abus : 21e commentaire du jour refusé (20 au plus par appareil)
for i in $(seq 1 20); do P '{"ev":"comment","code":"x-1-a","text":"c'$i'","dev":"spam0001"}' >/dev/null; done
chk "commentaire 21 refusé" "$(P '{"ev":"comment","code":"x-1-a","text":"c20b","dev":"spam0001"}')" '"ok":false'
chk "pas de code d'erreur serveur" "$(cat "$D/log")" '^\|.'
if grep -qi "fatal\|warning\|deprecated" "$D/log"; then ko=$((ko+1)); echo "ÉCHEC journal PHP :"; grep -i "fatal\|warning\|deprecated" "$D/log" | head -5; fi
echo "collecte : $((ok+ko)) vérifications, $( [ $ko -eq 0 ] && echo 'aucun échec' || echo "$ko échec(s)")"
[ $ko -eq 0 ]
