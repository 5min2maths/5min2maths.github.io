#!/bin/bash
# 09.12 (/entretien, chapitres à la demande France) : découpage des morceaux fr12, fr11, fr10, fr3 de src/fr_act.js à partir de master 6025080
# (lignes du fichier d origine ; du bas vers le haut). Trace des coupes ; à refaire seulement si les sources d avant sont reprises.
set -e
cd ~/Projets/5min2maths-wt/entretien
git show 6025080:src/fr_act.js > src/fr_act.js
python3 tools/decoupe_fr.py src/fr_act.js 5166 5937 FRCH12 12 5868 5202 s5370 5388 5514 s5534 5547 5631 s5737 5738 5777
python3 tools/decoupe_fr.py src/fr_act.js 4367 5151 FRCH11 11 5076 4404 4474 4545 4601 4687 s4718 4728 s4792 5005
python3 tools/decoupe_fr.py src/fr_act.js 3532 4354 FRCH10 10 4269 3577 s3608 3621 3798 3915 4005 4046 s4122 4139
python3 tools/decoupe_fr.py src/fr_act.js 2931 3463 FRCH3 3 3430 3014 3102 3180 3277 s3320 3331 s3394
