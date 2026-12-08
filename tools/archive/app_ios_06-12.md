# /app 06.12 soir — stockage durable sur iPhone (roadmap) (branche agent/app-ios)

## Déjà en place (26.11, tools/stockage.md)
- `navigator.storage.persist()` après la 1re séance terminée, une fois, sans message (Firefox hors iOS : pas de demande).
- Carte iPhone / iPad dans le navigateur, dès la 2e séance terminée, sous la séance : « Comment installer », « Mon code de
  sauvegarde », « Plus tard » (masquée 2 semaines ; au plus toutes les 2 semaines ; code récent : pas de carte) ; une seule
  carte de stockage à la fois ; jamais dans l'app installée ni hors iOS. FR et CH identiques.

## Fait le 06.12
- Une demande de plus **à l'installation** (`appinstalled`, ou premier lancement installé, 6 s après le premier écran), si le
  stockage n'est pas déjà accordé, une seule fois (`UI.persistInst`), même avant la 1re séance ; sans message.
- Réglages → Statistiques d'usage (auteur) : carte « Cet appareil » (stockage accordé / refusé / sans objet / pas encore
  demandé, dates, réponse actuelle de `persisted()`, app installée).
- Statistiques : sans clé de lecture, les cartes vides ne s'affichent plus.
- Aucune clé m2m-* nouvelle (le drapeau va dans `m2m-ui`), ni identifiant d'appareil, ni adresse changés.
- Tests : tests/stockage.html, section 1 bis (installation, refus antérieur, déjà accordé, pas de message, Statistiques).

## Captures
`5min2maths-presentation/controle/ios_06-12/index.html` (iPhone simulé, 360 px, CH et FR).

## Tests et poids
- tests/stockage.html vert. Suite rapide du 06.12 à 19 h 45 (base 91005f6) : tout vert sauf tests/poids.html, chaque profil
  1 Ko au-dessus de son plafond (10 : 1334 > 1333 Ko ; 12 : 1550 > 1549 ; nouveau : 723 > 722 ; 13mp : 1482 > 1481 ; fr11…).
  Ajout de la branche : environ +0,5 Ko gzip (app.js). Plafonds non relevés. Rebasée ensuite sur 938e3cd (conflit ETAT résolu)
  sans retester (pause des tests demandée pour la publication).
