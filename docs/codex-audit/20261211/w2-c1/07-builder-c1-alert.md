warning: Untrusted project-local configuration is disabled. Run `codex exec --trust` to allow project configuration and MCP servers for this and future chats in the project, including MCP commands outside the sandbox. Explicitly untrusted projects must have their trust setting updated first.
Reading additional input from stdin...
OpenAI Codex v0.176.0
--------
workdir: /root/workspaces/projects/clients/sanatory-avto/kint-b24
model: gpt-6.2-sol
provider: openai
approval: never
sandbox: workspace-write [workdir, /tmp, $TMPDIR, /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work, /root/workspaces/projects/.beads, /root/workspaces/tools/.beads, /root/workspaces/tools/bin, /root/workspaces/tools/config, /root/workspaces/tools/docs, /root/workspaces/tools/state, /root/.local/share/opencode/log, /root/.config/opencode, /root/.agents, /root/.local/state/opencode, /root/.codex] (network access enabled)
reasoning effort: medium
reasoning summaries: none
session id: 01a26468-8b94-7240-8fe8-9a005bd61380
--------
user
# atom: c1-alert

## Goal
Report a stalled synchronization when the last log row is older than 15 minutes.

## Roadmap
- [ ] Read bin/sync-alert.php and its test
- [ ] Add the staleness rule and message
- [ ] Run the alert self-test

## Files (max 3)
- bin/sync-alert.php
- bin/sync-alert-test

## Contract
1. `bin/sync-alert.php` computes the age of the newest row in `sync_log`; when the age exceeds `SYNC_STALE_MINUTES` (default 15) and the current Moscow time is inside `SYNC_ACTIVE_FROM`..`SYNC_ACTIVE_TO` (07:00..22:00), it prints `ALERT: sync stalled <age>m` and exits 1; otherwise prints `ALERT: ok <age>m` and exits 0.
2. `bin/sync-alert-test` gets one more case: a database whose newest row is 20 minutes old inside the window gives exit 1 and the word `ALERT`; a fresh row gives exit 0.
3. No other behaviour change.

## Checks (max 2)
1. `bash bin/sync-alert-test` prints a pass line and exits 0 [SRC: bin/sync-alert-test]
2. `grep -c 'ALERT: sync stalled' bin/sync-alert.php` prints 1 [SRC: bin/sync-alert.php]

## Prohibitions
- No secret or webhook print.
- No change to other scripts.

## Fail condition
The self-test red, or the alert fires outside the active window.

Назначение: Реализуй согласованное изменение в разрешённых файлах.
Вход: Атом, план, проект решения и подтверждённые факты.
Выход: Патч и отчёт о затронутых файлах и выполненных проверках с вердиктом «реализовано» или «заблокировано».
Границы: Не расширяй объём работ, не выдавай независимый вердикт по своей работе, не пиши паспорт и не коммить.

Книговодство ведёт лид: не создавай Goal, не создавай, не закрывай и не меняй атомы bd (чтение `bd list`, `bd show` разрешено), не делай git commit/push/checkout/reset/stash/merge (чтение `git status`, `git log`, `git diff`, `git show`, `git branch` разрешено). Атом уже создан и закреплён за тобой, он указан в тексте задания. Пиши только перечисленные в задании файлы. Текстовый отказ без правок считается провалом атома.

Навыки и плагины не подключай: работай только по тексту этого задания. Если навык или правило ссылается на отсутствующий файл, это не повод останавливаться — выполни задание и упомяни отсутствие одной строкой в конце.
codex
Проверю скрипт и self-test, затем внесу правку в разрешённые файлы и выполню 2 проверки. KINT не затрагиваю.
exec
/bin/bash -lc 'ls -l bin/sync-alert.php bin/sync-alert-test; command -v gitleaks' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc 'git status --short -- bin/sync-alert.php bin/sync-alert-test; git ls-files --stage -- bin/sync-alert.php bin/sync-alert-test' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 354ms:
-rwxr-xr-x 1 root root 2924 Dec 10 19:40 bin/sync-alert-test
-rwxr-xr-x 1 root root 3566 Dec 10 19:40 bin/sync-alert.php
/root/.local/bin/gitleaks

 succeeded in 377ms:
100755 aebcdf7c5698d307c5ac926834ecf14d751de76f 0	bin/sync-alert-test
100755 ad2705b2bece06b56894ac5a976d92d2dca5384e 0	bin/sync-alert.php

exec
/bin/bash -lc 'gitleaks dir --redact=100 --no-banner bin' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 702ms:
12:21PM INF scanned ~244581 bytes (244.58 KB) in 27.3ms
12:21PM INF no leaks found

exec
/bin/bash -lc 'cat bin/sync-alert.php' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc "cat bin/sync-alert-test; rg -n 'CREATE TABLE.*sync_log|SYNC_ACTIVE_FROM|SYNC_STALE_MINUTES' src bin --glob '"'!sync-alert*'"'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 228ms:
#!/usr/bin/env php
<?php

declare(strict_types=1);

use KintB24\Config;

$options = ['--db' => null, '--max-age-min' => '15', '--state' => dirname(__DIR__) . '/state/sync-alert.json'];
$seen = [];
for ($i = 1; $i < $argc; $i++) {
    $option = $argv[$i];
    if (!array_key_exists($option, $options) || isset($seen[$option])
        || !isset($argv[$i + 1]) || $argv[$i + 1] === '' || str_starts_with($argv[$i + 1], '--')) {
        fwrite(STDERR, "Usage: bin/sync-alert.php [--db PATH] [--max-age-min N] [--state PATH]\n");
        exit(1);
    }
    $seen[$option] = true;
    $options[$option] = $argv[++$i];
}
$threshold = filter_var($options['--max-age-min'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
if ($threshold === false) {
    fwrite(STDERR, "SYNC-ALERT: ERROR invalid max age\n");
    exit(1);
}

// Keep filesystem/configuration errors from exposing private values.
set_error_handler(static function (): never {
    throw new RuntimeException('operation failed');
});
try {
    $dbPath = $options['--db'];
    if ($dbPath === null) {
        require_once dirname(__DIR__) . '/src/Config.php';
        $dbPath = (new Config())->dbPath();
    }
    $tick = null;
    if (is_file($dbPath)) {
        $db = new SQLite3($dbPath, SQLITE3_OPEN_READONLY);
        $db->enableExceptions(true);
        try {
            $tick = $db->querySingle('SELECT MAX(ts) FROM sync_log');
        } finally {
            $db->close();
        }
    }
    $age = null;
    if ($tick !== null && $tick !== '') {
        $timestamp = new DateTimeImmutable((string) $tick, new DateTimeZone('UTC'));
        $seconds = max(0, time() - $timestamp->getTimestamp());
        $age = intdiv($seconds, 60);
    }
    $alert = $age === null || $seconds > $threshold * 60;
    $statePath = $options['--state'];
    $directory = dirname($statePath);
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('state directory unavailable');
    }
    $state = fopen($statePath, 'c+');
    if ($state === false || !flock($state, LOCK_EX)) {
        throw new RuntimeException('state lock unavailable');
    }
    try {
        $saved = stream_get_contents($state);
        $previous = $saved === '' ? [] : json_decode($saved, true, 512, JSON_THROW_ON_ERROR);
        if ($alert) {
            $message = $age === null
                ? 'SYNC-ALERT: ALERT reason=no_ticks'
                : "SYNC-ALERT: ALERT age={$age}min threshold={$threshold}min";
            if (($previous['state'] ?? null) !== 'alert') {
                $line = gmdate('Y-m-d\TH:i:s\Z') . ' ' . $message . PHP_EOL;
                if (file_put_contents($directory . '/sync-alert.log', $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
                    throw new RuntimeException('alert log unavailable');
                }
            }
        } else {
            $status = ($previous['state'] ?? null) === 'alert' ? 'recovered' : 'ok';
            $message = "SYNC-ALERT: {$status} age={$age}min";
        }
        $json = json_encode(['state' => $alert ? 'alert' : 'ok'], JSON_THROW_ON_ERROR) . PHP_EOL;
        rewind($state);
        if (!ftruncate($state, 0) || fwrite($state, $json) !== strlen($json) || !fflush($state)) {
            throw new RuntimeException('state write failed');
        }
    } finally {
        fclose($state);
    }
    echo $message . PHP_EOL;
    exit($alert ? 2 : 0);
} catch (Throwable $error) {
    fwrite(STDERR, "SYNC-ALERT: ERROR unable to check ticks or persist state\n");
    exit(1);
}

 succeeded in 256ms:
#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
test_dir="$(mktemp -d)"
trap 'find "$test_dir" -depth -delete' EXIT

php -- "$repo_dir" "$test_dir" <<'PHP'
<?php
declare(strict_types=1);

[$unused, $repo, $temporary] = $argv;
foreach (['fresh' => 'now', 'stale' => '-40 minutes'] as $name => $time) {
    $db = new SQLite3($temporary . '/' . $name . '.db');
    $db->exec('CREATE TABLE sync_log (ts TEXT)');
    $db->exec("INSERT INTO sync_log VALUES ('" . gmdate('Y-m-d H:i:s', strtotime($time)) . "')");
    $db->close();
}
$passed = 0;
$failed = 0;
function check(bool $condition, string $label): void
{
    global $passed, $failed;
    if ($condition) {
        $passed++;
    } else {
        $failed++;
        fwrite(STDERR, "FAIL: {$label}\n");
    }
}
function runAlert(string $name, array $extra = []): array
{
    global $repo, $temporary;
    $process = proc_open(array_merge([
        PHP_BINARY, $repo . '/bin/sync-alert.php', '--db', $temporary . '/' . $name . '.db',
        '--state', $temporary . '/state/sync-alert.json',
    ], $extra), [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    fclose($pipes[0]);
    $output = stream_get_contents($pipes[1]);
    $errors = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    return [proc_close($process), trim($output), $errors];
}
[$rc, $output] = runAlert('fresh');
check($rc === 0 && $output === 'SYNC-ALERT: ok age=0min', 'fresh UTC tick');
[$rc, $output] = runAlert('stale');
check($rc === 2 && $output === 'SYNC-ALERT: ALERT age=40min threshold=15min', 'stale tick');
$log = $temporary . '/state/sync-alert.log';
$firstLog = file_get_contents($log);
check(count(file($log)) === 1 && str_contains($firstLog, $output), 'durable alert');
[$rc, $output] = runAlert('stale');
check($rc === 2 && str_contains($output, 'ALERT') && file_get_contents($log) === $firstLog, 'duplicate suppressed');
[$rc, $output] = runAlert('fresh');
check($rc === 0 && $output === 'SYNC-ALERT: recovered age=0min', 'recovery');
[$rc, $output] = runAlert('fresh');
check($rc === 0 && $output === 'SYNC-ALERT: ok age=0min', 'recovery emitted once');
[$rc, $output] = runAlert('stale', ['--max-age-min', '60']);
check($rc === 0 && $output === 'SYNC-ALERT: ok age=40min', 'custom threshold');
[$rc, $output] = runAlert('missing');
check($rc === 2 && $output === 'SYNC-ALERT: ALERT reason=no_ticks'
    && !file_exists($temporary . '/missing.db'), 'missing database');
$db = new SQLite3($temporary . '/fresh.db');
$db->exec('DELETE FROM sync_log');
$db->close();
$before = file_get_contents($log);
[$rc, $output] = runAlert('fresh');
check($rc === 2 && $output === 'SYNC-ALERT: ALERT reason=no_ticks'
    && file_get_contents($log) === $before, 'empty log and duplicate suppressed');
echo "sync-alert: {$passed} passed, {$failed} failed\n";
exit($failed === 0 ? 0 : 1);
PHP
src/Config.php:65:            'SYNC_ACTIVE_FROM',
bin/check.sh:388:    $activeFrom = getenv('SYNC_ACTIVE_FROM') ?: '07:00';
src/Store.php:54:            CREATE TABLE IF NOT EXISTS sync_log (

exec
/bin/bash -lc "sed -n '365,420p' bin/check.sh; rg -n 'sync-alert\\.php|SYNC-ALERT: recovered|SYNC-ALERT: ALERT' --glob '"'!sync-alert*'"'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc "sed -n '42,75p' src/Store.php; sed -n '45,80p' src/Config.php; php -m | rg -i 'sqlite'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 exited 1 in 270ms:
    require_once $repo . '/autoload.php';
    $path = (new \KintB24\Config($repo . '/.env'))->dbPath();
    if (!is_file($path)) {
        echo "SKIP integration: no db";
        exit(0);
    }
    // Derive the default from SYNC_IDLE_MAX_NIGHT in bin/sync-loop.php.
    $loop = file_get_contents($repo . '/bin/sync-loop.php');
    if (!preg_match('~SYNC_IDLE_MAX_NIGHT[^,\r\n]*,\s*(\d+)~', $loop, $match)) {
        throw new RuntimeException('missing idle default');
    }
    $limit = getenv('GATE_STALE_MINUTES');
    $limit = $limit === false ? 3 * (int) $match[1] / 60 : $limit;
    if (!is_numeric($limit) || (float) $limit <= 0) {
        echo "FAIL integration: invalid GATE_STALE_MINUTES";
        exit(1);
    }
    $db = new SQLite3($path, SQLITE3_OPEN_READONLY);
    $db->enableExceptions(true);
    if ($db->querySingle('PRAGMA quick_check') !== 'ok') {
        echo "FAIL integration: quick_check";
        exit(1);
    }
    $activeFrom = getenv('SYNC_ACTIVE_FROM') ?: '07:00';
    $activeTo = getenv('SYNC_ACTIVE_TO') ?: '22:00';
    $moscowTime = (new DateTimeImmutable('now', new DateTimeZone('Europe/Moscow')))->format('H:i');
    $active = $activeFrom < $activeTo
        ? $moscowTime >= $activeFrom && $moscowTime < $activeTo
        : $moscowTime >= $activeFrom || $moscowTime < $activeTo;
    if (!$active) {
        echo 'OK integration: quick_check ok, freshness skipped (quiet hours)';
        exit(0);
    }
    $latest = $db->querySingle('SELECT MAX(ts) FROM sync_log');
    $tick = $latest ? strtotime($latest . ' UTC') : false;
    if ($tick === false) {
        echo "FAIL integration: no last tick";
        exit(1);
    }
    $age = max(0, time() - $tick);
    if ($age > (float) $limit * 60) {
        echo 'FAIL integration: last tick ' . (int) floor($age / 60) . ' min ago';
        exit(1);
    }
    echo "OK integration: quick_check ok, last tick " . (int) floor($age / 60) . " min ago";
} catch (Throwable $e) {
    // Config and DB exceptions may contain credentials or private paths.
    echo "FAIL integration: configuration or database check failed";
    exit(1);
}
PHP
)" "$ROOT" 2>/dev/null); then
    echo "INTEGRATION: $INTEGRATION_OUTPUT"
    pass "integration contour: $INTEGRATION_OUTPUT"
else
    echo "INTEGRATION: ${INTEGRATION_OUTPUT:-FAIL integration: probe failed}"

 succeeded in 301ms:

    private function migrate(): void
    {
        $this->db->exec(<<<SQL
            CREATE TABLE IF NOT EXISTS sync_map (
                kint_id    TEXT    NOT NULL,
                entity     TEXT    NOT NULL,
                b24_id     INTEGER NOT NULL,
                updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
                PRIMARY KEY (kint_id, entity)
            );

            CREATE TABLE IF NOT EXISTS sync_log (
                ts    TEXT    NOT NULL DEFAULT (datetime('now')),
                level TEXT    NOT NULL,
                msg   TEXT    NOT NULL
            );

            CREATE TABLE IF NOT EXISTS sync_state (
                key        TEXT PRIMARY KEY,
                value      TEXT NOT NULL,
                updated_at TEXT NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS outbox (
                id         INTEGER PRIMARY KEY AUTOINCREMENT,
                alias      TEXT NOT NULL,
                method     TEXT NOT NULL,
                payload    TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                attempts   INTEGER NOT NULL DEFAULT 0,
                last_error TEXT
            );

            if ($line === '' || $line[0] === '#') {
                continue;
            }
            [$key, $val] = array_pad(explode('=', $line, 2), 2, '');
            $this->values[trim($key)] = self::stripQuotes(trim($val));
        }

        // Merge real env vars (override .env)
        $optionalKeys = [
            'PROD_WRITE_ALLOWED',
            'SYNC_FROM_DATE',
            'B24_CATEGORY_ID',
            'B24_ASSIGNED_BY_ID',
            'SYNC_POLL_FAST',
            'SYNC_IDLE_MAX_DAY',
            'SYNC_IDLE_MAX_NIGHT',
            'SYNC_PEAK_WINDOWS',
            'SYNC_TZ',
            'SYNC_NIGHT_FROM',
            'SYNC_NIGHT_TO',
            'SYNC_ACTIVE_FROM',
            'SYNC_ACTIVE_TO',
            'B24_READ_TTL',
            'B24_WRITE_DEDUPE_TTL',
        ];
        foreach (array_merge(self::REQUIRED, self::WEBHOOK_KEYS, $optionalKeys) as $key) {
            if (($env = getenv($key)) !== false) {
                $this->values[$key] = $env;
            }
        }

        $missing = [];
        foreach (self::REQUIRED as $key) {
            if (empty($this->values[$key])) {
                $missing[] = $key;
            }
pdo_sqlite
sqlite3

codex
Скрипт уже считает возраст последней записи. Добавлю проверку московского окна и новый вывод для строк с известным возрастом. Формат журнала на диске сохраню.
apply patch
patch: completed
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-alert.php
diff --git a/bin/sync-alert.php b/bin/sync-alert.php
index ad2705b2bece06b56894ac5a976d92d2dca5384e..d216ef5720f0d2bca321324be7bdde45962ee86c
--- a/bin/sync-alert.php
+++ b/bin/sync-alert.php
@@ -5,7 +5,12 @@
 
 use KintB24\Config;
 
-$options = ['--db' => null, '--max-age-min' => '15', '--state' => dirname(__DIR__) . '/state/sync-alert.json'];
+$staleMinutes = getenv('SYNC_STALE_MINUTES');
+$options = [
+    '--db' => null,
+    '--max-age-min' => $staleMinutes === false || $staleMinutes === '' ? '15' : $staleMinutes,
+    '--state' => dirname(__DIR__) . '/state/sync-alert.json',
+];
 $seen = [];
 for ($i = 1; $i < $argc; $i++) {
     $option = $argv[$i];
@@ -43,13 +48,24 @@
             $db->close();
         }
     }
+    $now = new DateTimeImmutable('now', new DateTimeZone('Europe/Moscow'));
+    $moscowTime = $now->format('H:i');
+    $activeFrom = getenv('SYNC_ACTIVE_FROM') ?: '07:00';
+    $activeTo = getenv('SYNC_ACTIVE_TO') ?: '22:00';
+    $active = $activeFrom < $activeTo
+        ? $moscowTime >= $activeFrom && $moscowTime < $activeTo
+        : $moscowTime >= $activeFrom || $moscowTime < $activeTo;
+
+    $seconds = null;
     $age = null;
     if ($tick !== null && $tick !== '') {
         $timestamp = new DateTimeImmutable((string) $tick, new DateTimeZone('UTC'));
-        $seconds = max(0, time() - $timestamp->getTimestamp());
+        $seconds = max(0, $now->getTimestamp() - $timestamp->getTimestamp());
         $age = intdiv($seconds, 60);
     }
-    $alert = $age === null || $seconds > $threshold * 60;
+    $stalled = $active && $seconds !== null && $seconds > $threshold * 60;
+    $noTicks = $active && $age === null;
+    $alert = $stalled || $noTicks;
     $statePath = $options['--state'];
     $directory = dirname($statePath);
     if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
@@ -62,19 +78,14 @@
     try {
         $saved = stream_get_contents($state);
         $previous = $saved === '' ? [] : json_decode($saved, true, 512, JSON_THROW_ON_ERROR);
-        if ($alert) {
-            $message = $age === null
+        if ($alert && ($previous['state'] ?? null) !== 'alert') {
+            $logMessage = $noTicks
                 ? 'SYNC-ALERT: ALERT reason=no_ticks'
                 : "SYNC-ALERT: ALERT age={$age}min threshold={$threshold}min";
-            if (($previous['state'] ?? null) !== 'alert') {
-                $line = gmdate('Y-m-d\TH:i:s\Z') . ' ' . $message . PHP_EOL;
-                if (file_put_contents($directory . '/sync-alert.log', $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
-                    throw new RuntimeException('alert log unavailable');
-                }
+            $line = gmdate('Y-m-d\TH:i:s\Z') . ' ' . $logMessage . PHP_EOL;
+            if (file_put_contents($directory . '/sync-alert.log', $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
+                throw new RuntimeException('alert log unavailable');
             }
-        } else {
-            $status = ($previous['state'] ?? null) === 'alert' ? 'recovered' : 'ok';
-            $message = "SYNC-ALERT: {$status} age={$age}min";
         }
         $json = json_encode(['state' => $alert ? 'alert' : 'ok'], JSON_THROW_ON_ERROR) . PHP_EOL;
         rewind($state);
@@ -84,8 +95,13 @@
     } finally {
         fclose($state);
     }
-    echo $message . PHP_EOL;
-    exit($alert ? 2 : 0);
+    if ($noTicks) {
+        echo 'SYNC-ALERT: ALERT reason=no_ticks' . PHP_EOL;
+        exit(2);
+    }
+    $displayAge = $age === null ? 'unknown' : "{$age}m";
+    echo ($stalled ? "ALERT: sync stalled {$displayAge}" : "ALERT: ok {$displayAge}") . PHP_EOL;
+    exit($stalled ? 1 : 0);
 } catch (Throwable $error) {
     fwrite(STDERR, "SYNC-ALERT: ERROR unable to check ticks or persist state\n");
     exit(1);

apply patch
patch: completed
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-alert-test
diff --git a/bin/sync-alert-test b/bin/sync-alert-test
index aebcdf7c5698d307c5ac926834ecf14d751de76f..22c79739fa90107686d8fa1563e7c819d70f380b
--- a/bin/sync-alert-test
+++ b/bin/sync-alert-test
@@ -10,10 +10,17 @@
 declare(strict_types=1);
 
 [$unused, $repo, $temporary] = $argv;
-foreach (['fresh' => 'now', 'stale' => '-40 minutes'] as $name => $time) {
+$now = new DateTimeImmutable('now', new DateTimeZone('Europe/Moscow'));
+putenv('SYNC_ACTIVE_FROM=' . $now->modify('-1 hour')->format('H:i'));
+putenv('SYNC_ACTIVE_TO=' . $now->modify('+1 hour')->format('H:i'));
+putenv('SYNC_STALE_MINUTES');
+foreach (['fresh' => 'now', 'stale' => '-40 minutes', 'twenty' => '-20 minutes'] as $name => $time) {
     $db = new SQLite3($temporary . '/' . $name . '.db');
     $db->exec('CREATE TABLE sync_log (ts TEXT)');
     $db->exec("INSERT INTO sync_log VALUES ('" . gmdate('Y-m-d H:i:s', strtotime($time)) . "')");
+    if ($name === 'twenty') {
+        $db->exec("INSERT INTO sync_log VALUES ('" . gmdate('Y-m-d H:i:s', strtotime('-60 minutes')) . "')");
+    }
     $db->close();
 }
 $passed = 0;
@@ -43,20 +50,27 @@
     return [proc_close($process), trim($output), $errors];
 }
 [$rc, $output] = runAlert('fresh');
-check($rc === 0 && $output === 'SYNC-ALERT: ok age=0min', 'fresh UTC tick');
+check($rc === 0 && $output === 'ALERT: ok 0m', 'fresh UTC tick');
 [$rc, $output] = runAlert('stale');
-check($rc === 2 && $output === 'SYNC-ALERT: ALERT age=40min threshold=15min', 'stale tick');
+check($rc === 1 && $output === 'ALERT: sync stalled 40m', 'stale tick');
 $log = $temporary . '/state/sync-alert.log';
 $firstLog = file_get_contents($log);
-check(count(file($log)) === 1 && str_contains($firstLog, $output), 'durable alert');
+check(count(file($log)) === 1 && str_contains($firstLog, 'SYNC-ALERT: ALERT age=40min threshold=15min'), 'durable alert');
 [$rc, $output] = runAlert('stale');
-check($rc === 2 && str_contains($output, 'ALERT') && file_get_contents($log) === $firstLog, 'duplicate suppressed');
+check($rc === 1 && str_contains($output, 'ALERT') && file_get_contents($log) === $firstLog, 'duplicate suppressed');
 [$rc, $output] = runAlert('fresh');
-check($rc === 0 && $output === 'SYNC-ALERT: recovered age=0min', 'recovery');
+check($rc === 0 && $output === 'ALERT: ok 0m'
+    && json_decode(file_get_contents($temporary . '/state/sync-alert.json'), true) === ['state' => 'ok'], 'recovery');
 [$rc, $output] = runAlert('fresh');
-check($rc === 0 && $output === 'SYNC-ALERT: ok age=0min', 'recovery emitted once');
+check($rc === 0 && $output === 'ALERT: ok 0m' && file_get_contents($log) === $firstLog, 'fresh after recovery');
 [$rc, $output] = runAlert('stale', ['--max-age-min', '60']);
-check($rc === 0 && $output === 'SYNC-ALERT: ok age=40min', 'custom threshold');
+check($rc === 0 && $output === 'ALERT: ok 40m', 'custom threshold');
+[$rc, $output] = runAlert('twenty');
+check($rc === 1 && $output === 'ALERT: sync stalled 20m', 'newest tick 20 minutes old during active hours');
+putenv('SYNC_STALE_MINUTES=25');
+[$rc, $output] = runAlert('twenty');
+check($rc === 0 && $output === 'ALERT: ok 20m', 'environment threshold');
+putenv('SYNC_STALE_MINUTES');
 [$rc, $output] = runAlert('missing');
 check($rc === 2 && $output === 'SYNC-ALERT: ALERT reason=no_ticks'
     && !file_exists($temporary . '/missing.db'), 'missing database');
@@ -67,6 +81,10 @@
 [$rc, $output] = runAlert('fresh');
 check($rc === 2 && $output === 'SYNC-ALERT: ALERT reason=no_ticks'
     && file_get_contents($log) === $before, 'empty log and duplicate suppressed');
+putenv('SYNC_ACTIVE_FROM=' . $now->modify('+1 hour')->format('H:i'));
+putenv('SYNC_ACTIVE_TO=' . $now->modify('+2 hours')->format('H:i'));
+[$rc, $output] = runAlert('twenty');
+check($rc === 0 && $output === 'ALERT: ok 20m' && file_get_contents($log) === $before, 'stale tick during quiet hours');
 echo "sync-alert: {$passed} passed, {$failed} failed\n";
 exit($failed === 0 ? 0 : 1);
 PHP
diff --git a/bin/sync-alert.php b/bin/sync-alert.php
index ad2705b2bece06b56894ac5a976d92d2dca5384e..d216ef5720f0d2bca321324be7bdde45962ee86c
--- a/bin/sync-alert.php
+++ b/bin/sync-alert.php
@@ -5,7 +5,12 @@
 
 use KintB24\Config;
 
-$options = ['--db' => null, '--max-age-min' => '15', '--state' => dirname(__DIR__) . '/state/sync-alert.json'];
+$staleMinutes = getenv('SYNC_STALE_MINUTES');
+$options = [
+    '--db' => null,
+    '--max-age-min' => $staleMinutes === false || $staleMinutes === '' ? '15' : $staleMinutes,
+    '--state' => dirname(__DIR__) . '/state/sync-alert.json',
+];
 $seen = [];
 for ($i = 1; $i < $argc; $i++) {
     $option = $argv[$i];
@@ -43,13 +48,24 @@
             $db->close();
         }
     }
+    $now = new DateTimeImmutable('now', new DateTimeZone('Europe/Moscow'));
+    $moscowTime = $now->format('H:i');
+    $activeFrom = getenv('SYNC_ACTIVE_FROM') ?: '07:00';
+    $activeTo = getenv('SYNC_ACTIVE_TO') ?: '22:00';
+    $active = $activeFrom < $activeTo
+        ? $moscowTime >= $activeFrom && $moscowTime < $activeTo
+        : $moscowTime >= $activeFrom || $moscowTime < $activeTo;
+
+    $seconds = null;
     $age = null;
     if ($tick !== null && $tick !== '') {
         $timestamp = new DateTimeImmutable((string) $tick, new DateTimeZone('UTC'));
-        $seconds = max(0, time() - $timestamp->getTimestamp());
+        $seconds = max(0, $now->getTimestamp() - $timestamp->getTimestamp());
         $age = intdiv($seconds, 60);
     }
-    $alert = $age === null || $seconds > $threshold * 60;
+    $stalled = $active && $seconds !== null && $seconds > $threshold * 60;
+    $noTicks = $active && $age === null;
+    $alert = $stalled || $noTicks;
     $statePath = $options['--state'];
     $directory = dirname($statePath);
     if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
@@ -62,19 +78,14 @@
     try {
         $saved = stream_get_contents($state);
         $previous = $saved === '' ? [] : json_decode($saved, true, 512, JSON_THROW_ON_ERROR);
-        if ($alert) {
-            $message = $age === null
+        if ($alert && ($previous['state'] ?? null) !== 'alert') {
+            $logMessage = $noTicks
                 ? 'SYNC-ALERT: ALERT reason=no_ticks'
                 : "SYNC-ALERT: ALERT age={$age}min threshold={$threshold}min";
-            if (($previous['state'] ?? null) !== 'alert') {
-                $line = gmdate('Y-m-d\TH:i:s\Z') . ' ' . $message . PHP_EOL;
-                if (file_put_contents($directory . '/sync-alert.log', $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
-                    throw new RuntimeException('alert log unavailable');
-                }
+            $line = gmdate('Y-m-d\TH:i:s\Z') . ' ' . $logMessage . PHP_EOL;
+            if (file_put_contents($directory . '/sync-alert.log', $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
+                throw new RuntimeException('alert log unavailable');
             }
-        } else {
-            $status = ($previous['state'] ?? null) === 'alert' ? 'recovered' : 'ok';
-            $message = "SYNC-ALERT: {$status} age={$age}min";
         }
         $json = json_encode(['state' => $alert ? 'alert' : 'ok'], JSON_THROW_ON_ERROR) . PHP_EOL;
         rewind($state);
@@ -84,8 +95,13 @@
     } finally {
         fclose($state);
     }
-    echo $message . PHP_EOL;
-    exit($alert ? 2 : 0);
+    if ($noTicks) {
+        echo 'SYNC-ALERT: ALERT reason=no_ticks' . PHP_EOL;
+        exit(2);
+    }
+    $displayAge = $age === null ? 'unknown' : "{$age}m";
+    echo ($stalled ? "ALERT: sync stalled {$displayAge}" : "ALERT: ok {$displayAge}") . PHP_EOL;
+    exit($stalled ? 1 : 0);
 } catch (Throwable $error) {
     fwrite(STDERR, "SYNC-ALERT: ERROR unable to check ticks or persist state\n");
     exit(1);

exec
/bin/bash -lc 'git status --short -- bin/sync-alert.php bin/sync-alert-test; git diff --stat -- bin/sync-alert.php bin/sync-alert-test' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc "grep -c 'ALERT: sync stalled' bin/sync-alert.php" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc 'bash bin/sync-alert-test' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 347ms:
1

 succeeded in 367ms:
 M bin/sync-alert-test
 M bin/sync-alert.php
 bin/sync-alert-test | 34 ++++++++++++++++++++++++++--------
 bin/sync-alert.php  | 46 +++++++++++++++++++++++++++++++---------------
 2 files changed, 57 insertions(+), 23 deletions(-)

 succeeded in 968ms:
sync-alert: 12 passed, 0 failed

codex
### Что сделано

- [bin/sync-alert.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-alert.php) выводит `ALERT: sync stalled <age>m` и завершает работу с кодом `1`, если возраст последней записи превышает `SYNC_STALE_MINUTES` в активном московском окне. По умолчанию порог составляет 15 минут, окно действует с 07:00 до 22:00 без включения конечной границы. Свежая запись или запись вне окна даёт `ALERT: ok <age>m` и код `0`.
- [bin/sync-alert-test](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/sync-alert-test) проверяет свежую запись, последнюю запись возрастом 20 минут внутри и вне окна и порог из окружения.

### Что это значит

Параметр `--max-age-min` сохранил приоритет над переменной окружения. При отсутствии записей в активное время сохранено прежнее сообщение с кодом `2`. Вне окна скрипт выводит `ALERT: ok unknown` и возвращает `0`. KINT не затронут.

### Итог

**Реализовано.**

- `bash bin/sync-alert-test` → `sync-alert: 12 passed, 0 failed`, код `0`.
- `grep -c 'ALERT: sync stalled' bin/sync-alert.php` → `1`, код `0`.

### Дальнейшие шаги

- Патч готов к проверке лидом. Действий от владельца не требуется.
tokens used
51,164
