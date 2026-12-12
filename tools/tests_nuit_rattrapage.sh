#!/bin/bash
# Rattrapage de la suite de nuit (28.11, demande de l'enseignant : « lancer les tests au démarrage si pas fait la nuit »).
# cron : au démarrage (5 min après) et chaque heure de 6 h à 20 h (couvre aussi une sortie de veille) :
#   @reboot sleep 300; /home/jj/Projets/5min2maths/tools/tests_nuit_rattrapage.sh
#   50 6-20 * * * /home/jj/Projets/5min2maths/tools/tests_nuit_rattrapage.sh
# Lance tools/tests_nuit.sh seulement si la suite n'a pas abouti aujourd'hui (dernier.txt sans la date du jour, ou
# « NON LANCÉE »), et pas avant 5 h (la suite de 5 h s'en charge).
set -u
F=/home/jj/Projets/5min2maths/suivi/tests_nuit/dernier.txt
J=$(date +%d.%m)
[ "$(date +%H)" -lt 5 ] && exit 0
if [ -f "$F" ] && grep -q "($J," "$F" && ! grep -q "NON LANCÉE" "$F"; then exit 0; fi
exec /home/jj/Projets/5min2maths/tools/tests_nuit.sh
