# /app · logo R6 (référence ref6 validée) · 30.11

Branche `agent/app` (non fusionnée, non publiée). Planche de contrôle :
`~/Projets/5min2maths-presentation/controle/logo_ref6/index.html` (captures dans `shots/`).

## Fait
- `tools/logo/gen_logos.py R6` (nouvelle variante, appliquée) : pépite de ref6 (7 facettes, dégradés orange #F59E0B →
  jaune #FFD84D, reflets, 3 étincelles en étoile), sans copie de l'image 123RF.
  - **φ vrai** : la hauteur est recalée DANS les points (affinité verticale 200,243 / 182 autour de y = 259) ; boîte de la
    pépite = 324 × 324/φ = 324 × 200,243, coin (96 ; 158,878) dans le cadre 512.
  - **Spirale vraie, non déformée** : c'est la spirale d'or de CE rectangle (carrés retirés successivement, tournée d'un
    demi-tour), dont on montre la fin (4e carré et suivants, rayon 47,3) ; son œil (185,6 ; 214,2) est au départ du grand
    reflet, qui semble sortir de la spirale. Vérification visuelle : `tools/logo/logo_R6_phi.svg`.
  - Reflets plus francs (blanc chaud, opacité 0,95 / 0,85 / 0,7 / 0,85 au lieu de 0,85 / 0,7 / 0,55 / 0,7).
- Icônes : `icon-512`, `icon-192` (disque crème cerclé d'or, comme ref6 et l'écran d'ouverture), maskable 512 / 192 et
  apple-touch 180 (fond crème plein, cercle r = 196 et pépite à 95 % : tout dans la zone sûre de rayon 204,8),
  favicon SVG + 32 px simplifiés (5 facettes en aplats, un reflet, contour brun, sans étincelles ni spirale).
- App : LOGO_MARK (en-tête : pépite seule sans étincelles ni spirale), LOGO_NUGGET (écran d'ouverture, question
  curieuse ; ids préfixés pgn), NUG_IC (mini-pépite simplifiée, sans id) ; LOGO_PHI = { x: 96, y: 158,878, w: 324,
  h: 200,243 } ; écran d'ouverture recadré (viewBox 86 128 344 270, boîte 126 × 99) ; `.nug-ic` 1,42 em.
- Question curieuse « logo » : cadre de la figure calculé depuis LOGO_PHI, étincelles retirées de la figure (elles
  dépassaient du rectangle), ids renommés (pgq) ; fin du « reveal » : « la spirale d'or de ce rectangle… elle s'y enroule ».
- Poids : SVG en ligne 8,9 Ko au lieu de 15,1 Ko (LOGO_MARK 2,8, LOGO_NUGGET 5,1, NUG_IC 1,0) ; icon-512 91 Ko (avant 135).

## À décider (enseignant)
1. Fond des icônes : crème cerclé d'or (appliqué, = ref6 et écran d'ouverture) ou bleu de l'app (ref6_bleu, sur la planche).
2. Plus de ² dans l'icône (ref6 n'en a pas) : le nom « Pépite² » reste dans l'en-tête et à l'ouverture. OK ?
3. Écran d'ouverture en thème sombre : reste clair (inchangé, choix du 28.11).

## Remarques
- Le chevauchement « Pépite » / cercle sur la capture de fin d'ouverture vient de la page de capture figée
  (`tests/_probe_anim.html`), identique sur master.
- Worktree remis à jour : anciennes sorties docs/ du 29.11 mises de côté (`git stash` « app 30.11 : docs/ régénérés… »
  + `~/Projets/5min2maths-wt/_stash_app_30-11/` pour docs/s36–s43.js non suivis), branche avancée sur master (fast-forward).

## Suite du 30.11 : le ² (retour de l'enseignant)
- Fond crème cerclé d'or : validé (gardé). Écran d'ouverture en sombre : pas encore tranché, inchangé.
- ² remis dans l'icône : ² tracé (two()) en exposant en haut à droite, dans le disque ; pépite réduite à 88 % et
  décalée (φ et spirale intacts). Propositions sur la planche (section « ² : placements ») : A brun #6B3E00 (APPLIQUÉ,
  le plus lisible), B or cerné de brun, C bleu de l'app ; `gen_logos.py` : R6_SQ_DEFAUT, R6_SQ_STYLES.
- Maskable / apple-touch : tout le disque (² compris) réduit à 196/240, dans la zone sûre.
- Favicon : SANS ² (à 16 px, le ² ne mesure que 5 px environ : illisible ; essai `logo_R6_favicon_sq.svg`).
- LOGO_MARK : pépite seule, comme sur master (pas de ² dessiné, le texte « Pépite² » suit) ; NUG_IC sans ².
- Tests : poids, interface, entete_360, ecrans : aucun échec.
