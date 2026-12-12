<?php
/**
 * Pépite² — point de collecte des statistiques et des commentaires, hébergé en Suisse (Infomaniak), remplaçant de
 * tools/votes.gs (Google Apps Script). MUST 7 (enseignant, 10.12 : « plus rien chez Google ») ; 11.12 : écrit et testé
 * localement (tools/serveur/test_collecte.sh).
 *
 * MÊME CONTRAT que votes.gs, pour ne changer que l'adresse dans l'app (VOTE_ENDPOINT) et dans les outils de lecture :
 *   POST (corps JSON, envoyé en no-cors) : ev = comment | q | lecon | err | now | open | session | start, sinon vote.
 *   GET  ?grade=…&app=…  → {grade, n} (rang de l'appareil parmi ceux qui ont atteint ce grade)
 *        ?gradescomptes | commentaires | questions[&jours] | erreurs[&jours] | visites[&jours] | chapitres | activite = CLÉ
 *        ?testeurs=1 ; sans paramètre : bilan des votes par notion et niveau.
 *   Les dates « reçu le » sont en ISO 8601 UTC (comme la sérialisation JSON des dates de Google : 2026-12-09T17:42:29.481Z).
 *
 * Données : base SQLite HORS du dossier public (chemin dans la configuration). Aucune donnée personnelle : identifiant
 * d'appareil tiré au hasard, classe déclarée, issues des questions ; commentaires libres (≤ 500 caractères) relus à la main.
 * Anti-abus (11.12) : au plus LIM_JOUR envois par appareil et par jour, LIM_COMMENT commentaires par appareil et par jour,
 * LIM_IP envois par adresse IP et par minute (l'IP n'est jamais enregistrée : seulement son empreinte du jour, salée).
 * Jamais bloquant pour l'élève : l'app envoie en no-cors et ignore la réponse.
 *
 * Installation (Infomaniak, hébergement web PHP) :
 *   1. Déposer ce fichier dans le dossier public (ex. /web/collecte/index.php) ;
 *   2. Créer, HORS du dossier public, le fichier de configuration pepite_collecte.ini :
 *        cle_lecture = "une suite de lettres au hasard"      (ne jamais la mettre dans le dépôt)
 *        base = "/home/clients/…/pepite/collecte.sqlite"
 *        sel = "une autre suite au hasard"
 *   3. Indiquer son chemin ci-dessous (CONFIG) ou dans la variable d'environnement PEPITE_COLLECTE_INI.
 */
declare(strict_types=1);

const CONFIG_DEFAUT = __DIR__ . '/../../pepite_collecte.ini';
const LIM_JOUR = 3000, LIM_COMMENT = 20, LIM_IP = 120;
const GRADE_NAMES = ["Pousse", "Apprenti", "Arpenteur", "Calculateur", "Bâtisseur", "Explorateur", "Enquêteur", "Chercheur", "Stratège", "Penseur",
  "Expert", "Érudit", "Savant", "Maître", "Inventeur", "Virtuose", "Astronome", "Génie", "Prodige", "Visionnaire", "Légende"];
const QUESTIONS = ["reçu le", "type", "uid", "appareil", "date élève", "classe", "format", "code", "notion", "niveau", "genre",
  "issue", "essais", "illisibles", "secondes", "aide", "1re réponse fausse", "erreur typique", "refaite"];
const ERREURS = ["reçu le", "appareil", "date élève", "classe", "version", "écran", "message", "fichier", "ligne", "colonne", "pile"];

function conf(): array {
  static $c = null;
  if ($c === null) {
    $f = getenv('PEPITE_COLLECTE_INI') ?: CONFIG_DEFAUT;
    $c = is_readable($f) ? (parse_ini_file($f) ?: []) : [];
  }
  return $c;
}
function db(): PDO {
  static $db = null;
  if ($db) return $db;
  $db = new PDO('sqlite:' . (conf()['base'] ?? (__DIR__ . '/collecte.sqlite')));
  $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  $db->exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
  $db->exec('CREATE TABLE IF NOT EXISTS votes (recu TEXT, code TEXT, notion TEXT, diff TEXT, vote TEXT, date_eleve TEXT, dev TEXT);
    CREATE TABLE IF NOT EXISTS visites (recu TEXT, ev TEXT, dev TEXT, date_eleve TEXT, classe TEXT, fmt TEXT, n REAL, score REAL, min REAL);
    CREATE TABLE IF NOT EXISTS commentaires (recu TEXT, code TEXT, notion TEXT, classe TEXT, texte TEXT, dev TEXT);
    CREATE TABLE IF NOT EXISTS questions (recu TEXT, type TEXT, uid TEXT, dev TEXT, date_eleve TEXT, classe TEXT, fmt TEXT, code TEXT, notion TEXT,
      niveau REAL, genre TEXT, issue TEXT, essais REAL, illis REAL, sec REAL, aide TEXT, rep1 TEXT, diag REAL, redo REAL);
    CREATE TABLE IF NOT EXISTS erreurs (recu TEXT, dev TEXT, date_eleve TEXT, classe TEXT, version TEXT, ecran TEXT, msg TEXT, src TEXT, ligne REAL, col REAL, pile TEXT);
    CREATE TABLE IF NOT EXISTS chapitres (recu TEXT, classe TEXT, mois TEXT, notions TEXT);
    CREATE TABLE IF NOT EXISTS grades (recu TEXT, grade TEXT, dev TEXT, UNIQUE(grade, dev));
    CREATE TABLE IF NOT EXISTS quota (cle TEXT PRIMARY KEY, n INTEGER);
    CREATE INDEX IF NOT EXISTS iq ON questions(recu); CREATE INDEX IF NOT EXISTS iv ON visites(recu); CREATE INDEX IF NOT EXISTS ie ON erreurs(recu);');
  return $db;
}
function maintenant(): string { $t = microtime(true); return gmdate('Y-m-d\TH:i:s', (int)$t) . sprintf('.%03dZ', (int)(($t - floor($t)) * 1000)); }
function s($x, int $n): string { // n caractères (pas octets) ; sans mbstring : expression régulière UTF-8
  $t = is_scalar($x) ? (string)$x : '';
  if (function_exists('mb_substr')) return mb_substr($t, 0, $n);
  return preg_match('/^.{0,' . $n . '}/su', $t, $m) ? $m[0] : '';
}
/* Texte libre : jamais de formule (héritage de la feuille Google, gardé pour les exports en tableur). */
function texte($x, int $n): string { $t = preg_replace('/[\r\n]+/', ' ', s($x, $n)); return preg_match('/^[=+\-@]/', $t) ? "'" . $t : $t; }
function num($x) { return (is_int($x) || is_float($x)) && is_finite((float)$x) ? round((float)$x, 2) : null; }
function sortie($o, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  header('Access-Control-Allow-Origin: *');
  echo json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION);
}
/* Quota : vrai si la clé a encore droit à un envoi (compteur par jour ou par minute). */
function quota(string $cle, int $max): bool {
  $db = db();
  $db->prepare('INSERT INTO quota(cle, n) VALUES(?, 1) ON CONFLICT(cle) DO UPDATE SET n = n + 1')->execute([$cle]);
  $st = $db->prepare('SELECT n FROM quota WHERE cle = ?'); $st->execute([$cle]);
  return (int)$st->fetchColumn() <= $max;
}
function ins(string $table, array $vals): void {
  db()->prepare("INSERT INTO $table VALUES (" . implode(',', array_fill(0, count($vals), '?')) . ')')->execute($vals);
}

function post(): void {
  $d = json_decode((string)stream_get_contents(fopen('php://input', 'r'), 20000), true);
  if (!is_array($d)) { sortie(['ok' => false]); return; }
  $jour = gmdate('Y-m-d'); $dev = s($d['dev'] ?? '', 20);
  $ip = hash('sha256', (conf()['sel'] ?? 'pepite') . $jour . ($_SERVER['REMOTE_ADDR'] ?? ''));
  if (!quota('ip|' . substr($ip, 0, 16) . '|' . gmdate('Y-m-d\TH:i'), LIM_IP) || ($dev !== '' && !quota("dev|$dev|$jour", LIM_JOUR))) {
    sortie(['ok' => false, 'erreur' => 'trop d\'envois'], 429); return;
  }
  $r = maintenant(); $ev = $d['ev'] ?? '';
  if ($ev === 'comment') {
    $txt = texte($d['text'] ?? '', 500); $code = s($d['code'] ?? '', 40);
    if ($txt === '' || !quota("com|$dev|$ip|$jour", LIM_COMMENT)) { sortie(['ok' => false]); return; }
    ins('commentaires', [$r, $code, preg_split('/[·-]/u', $code)[0], s($d['niveau'] ?? '', 30), $txt, $dev]);
  } elseif ($ev === 'q' || $ev === 'lecon') {
    $code = preg_replace('/[^a-z0-9:-]/i', '', s($d['code'] ?? '', 40));
    if ($code === '') { sortie(['ok' => false]); return; }
    ins('questions', [$r, $ev, s($d['uid'] ?? '', 12), $dev, s($d['date'] ?? '', 10), s($d['niveau'] ?? '', 30), s($d['fmt'] ?? '', 16), $code,
      explode('-', preg_replace('/^lecon-/', '', $code))[0], num($d['d'] ?? null), s($d['kind'] ?? '', 12), s($d['issue'] ?? '', 10),
      num($d['essais'] ?? null), num($d['illis'] ?? null), num(min((float)($d['sec'] ?? 0), 3600.0)), s($d['aide'] ?? '', 30),
      texte($d['rep1'] ?? '', 30), num($d['diag'] ?? null), num($d['redo'] ?? null)]);
  } elseif ($ev === 'err') {
    $msg = texte($d['msg'] ?? '', 200);
    if ($msg === '') { sortie(['ok' => false]); return; }
    ins('erreurs', [$r, $dev, texte($d['date'] ?? '', 10), texte($d['niveau'] ?? '', 30), texte($d['version'] ?? '', 12), texte($d['ecran'] ?? '', 40), $msg,
      texte($d['src'] ?? '', 40), num($d['ligne'] ?? null), num($d['col'] ?? null), texte($d['pile'] ?? '', 400)]);
  } elseif ($ev === 'now') { // chapitre du moment : anonyme
    $ids = preg_replace('/[^a-z0-9,]/i', '', s($d['ids'] ?? '', 80));
    if ($ids === '') { sortie(['ok' => false]); return; }
    ins('chapitres', [$r, s($d['niveau'] ?? '', 30), s($d['mois'] ?? '', 7), $ids]);
  } elseif ($ev === 'open' || $ev === 'session' || $ev === 'start') {
    ins('visites', $ev === 'open' ? [$r, $ev, $dev, s($d['date'] ?? '', 10), null, (($d['via'] ?? '') === 'partage' ? 'partage' : null), null, null, null] /* 12.12 : arrivée par un lien partagé (?p=1), colonne fmt */
      : [$r, $ev, $dev, s($d['date'] ?? '', 10), s($d['niveau'] ?? '', 30), s($d['fmt'] ?? '', 12), num($d['n'] ?? null), num($d['score'] ?? null), num($d['min'] ?? null)]);
  } else {
    $code = s($d['code'] ?? '', 40); $vote = in_array($d['vote'] ?? '', ['up', 'down', 'facile'], true) ? $d['vote'] : '';
    if ($code === '' || $vote === '') { sortie(['ok' => false]); return; }
    $p = preg_split('/[·-]/u', $code);
    ins('votes', [$r, $code, $p[0] ?? '', $p[1] ?? '', $vote, s($d['date'] ?? '', 10), $dev]);
  }
  sortie(['ok' => true]);
}

function cle_ok(string $param): bool { $c = conf()['cle_lecture'] ?? ''; return $c !== '' && hash_equals($c, (string)($_GET[$param] ?? '')); }
function depuis(int $jours): string { return gmdate('Y-m-d\TH:i:s', time() - $jours * 86400); }
function lignes(string $sql, array $p = []): array { $st = db()->prepare($sql); $st->execute($p); return $st->fetchAll(PDO::FETCH_NUM); }
function jour_de(array $r): string { return substr((string)($r[3] ?: substr((string)$r[0], 0, 10)), 0, 10); } // date élève, sinon date de réception

function get(): void {
  $g = $_GET;
  if (isset($g['grade'])) {
    $gr = (string)$g['grade']; $app = (string)($g['app'] ?? '');
    if (!in_array($gr, GRADE_NAMES, true) || !preg_match('/^[a-z0-9]{4,20}$/', $app)) { sortie(['erreur' => 'grade ou appareil invalide']); return; }
    $db = db(); $db->beginTransaction();
    $db->prepare('INSERT OR IGNORE INTO grades VALUES (?, ?, ?)')->execute([maintenant(), $gr, $app]);
    $st = $db->prepare('SELECT COUNT(*) FROM grades WHERE grade = ? AND rowid <= (SELECT rowid FROM grades WHERE grade = ? AND dev = ?)');
    $st->execute([$gr, $gr, $app]); $n = (int)$st->fetchColumn(); $db->commit();
    sortie(['grade' => $gr, 'n' => $n]); return;
  }
  foreach (['gradescomptes', 'commentaires', 'questions', 'erreurs', 'visites', 'chapitres', 'activite'] as $k) {
    if (isset($g[$k]) && !cle_ok($k)) { sortie(['erreur' => 'clé absente ou incorrecte']); return; }
  }
  if (isset($g['gradescomptes'])) {
    $n = []; foreach (lignes('SELECT grade, COUNT(*) FROM grades GROUP BY grade') as [$gr, $c]) $n[$gr] = (int)$c;
    sortie(['grades' => array_map(fn($gr) => [$gr, $n[$gr] ?? 0], GRADE_NAMES)]); return;
  }
  if (isset($g['commentaires'])) {
    $r = array_reverse(lignes('SELECT recu, code, notion, classe, texte FROM commentaires ORDER BY rowid DESC LIMIT 300'));
    sortie(array_map(fn($x) => ['recu' => $x[0], 'code' => $x[1], 'notion' => $x[2], 'classe' => $x[3], 'commentaire' => $x[4]], $r)); return;
  }
  if (isset($g['questions'])) {
    sortie(['colonnes' => QUESTIONS, 'lignes' => lignes('SELECT * FROM questions WHERE recu >= ? ORDER BY rowid', [depuis((int)($g['jours'] ?? 60) ?: 60)])]); return;
  }
  if (isset($g['erreurs'])) {
    sortie(['colonnes' => ERREURS, 'lignes' => lignes('SELECT * FROM erreurs WHERE recu >= ? ORDER BY rowid', [depuis((int)($g['jours'] ?? 7) ?: 7)])]); return;
  }
  if (isset($g['visites'])) {
    $r = lignes("SELECT recu, ev, dev, date_eleve FROM visites WHERE ev = 'open' AND dev != '' AND recu >= ? ORDER BY rowid", [depuis((int)($g['jours'] ?? 120) ?: 120)]);
    sortie(['colonnes' => ['appareil', 'jour'], 'lignes' => array_map(fn($x) => [$x[2], jour_de($x)], $r)]); return;
  }
  if (isset($g['chapitres'])) {
    sortie(array_map(fn($x) => ['recu' => $x[0], 'classe' => $x[1], 'mois' => $x[2], 'notions' => $x[3]], lignes('SELECT * FROM chapitres ORDER BY rowid'))); return;
  }
  if (isset($g['activite'])) {
    $jours = []; $parApp = [];
    foreach (lignes('SELECT * FROM visites ORDER BY rowid') as $r) {
      if (!$r[2]) continue;
      $j = jour_de($r);
      $jours[$j] ??= ['app' => [], 'debut' => 0, 'fin' => 0, 'min' => [], 'reussite' => [], 'classes' => []];
      $x = &$jours[$j]; $x['app'][$r[2]] = 1; $parApp[$r[2]][$j] = 1;
      if ($r[1] === 'start') $x['debut']++;
      if ($r[1] === 'session') {
        $x['fin']++;
        if ($r[8] !== null) $x['min'][] = (float)$r[8];
        if ($r[6] !== null && $r[6] > 0 && $r[7] !== null) $x['reussite'][] = $r[7] / $r[6];
        if ($r[4]) $x['classes'][$r[4]] = ($x['classes'][$r[4]] ?? 0) + 1;
      }
      unset($x);
    }
    $moy = fn($a) => $a ? round(array_sum($a) / count($a), 2) : null;
    $nb = array_map('count', $parApp); $n = max(count($nb), 1); ksort($jours);
    $out = [];
    foreach ($jours as $j => $x) $out[] = ['jour' => $j, 'appareils' => count($x['app']), 'seances_commencees' => $x['debut'], 'seances_terminees' => $x['fin'],
      'minutes_moy' => $moy($x['min']), 'reussite_moy' => $moy($x['reussite']), 'classes' => (object)$x['classes']];
    sortie(['retention' => ['testeurs' => count($nb), '2_jours_ou_plus' => round(100 * count(array_filter($nb, fn($k) => $k >= 2)) / $n) . ' %',
      '5_jours_ou_plus' => round(100 * count(array_filter($nb, fn($k) => $k >= 5)) / $n) . ' %'],
      'jours' => $out, 'trop_facile' => (int)lignes("SELECT COUNT(*) FROM votes WHERE vote = 'facile'")[0][0]]); return;
  }
  if (isset($g['testeurs'])) {
    $all = []; $w = []; $today = []; $seances = 0; $lim = depuis(7); $j = (new DateTime('now', new DateTimeZone('Europe/Zurich')))->format('Y-m-d');
    foreach (lignes('SELECT * FROM visites') as $r) {
      if (!$r[2]) continue;
      $all[$r[2]] = 1; if ($r[0] >= $lim) $w[$r[2]] = 1; if (substr((string)$r[3], 0, 10) === $j) $today[$r[2]] = 1; if ($r[1] === 'session') $seances++;
    }
    sortie(['testeurs_total' => count($all), 'actifs_7_jours' => count($w), 'actifs_aujourdhui' => count($today), 'seances_terminees' => $seances]); return;
  }
  $agg = [];
  foreach (lignes('SELECT notion, diff, vote FROM votes') as [$no, $di, $vo]) {
    $k = "$no · niveau $di"; $agg[$k] ??= ['up' => 0, 'down' => 0, 'facile' => 0]; $agg[$k][$vo]++;
  }
  sortie((object)$agg);
}

try {
  if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') post();
  elseif (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { header('Access-Control-Allow-Origin: *'); header('Access-Control-Allow-Methods: GET, POST'); http_response_code(204); }
  else get();
} catch (Throwable $e) {
  sortie(['ok' => false], 500);
}
