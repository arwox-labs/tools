`bash bin/check.sh 2>&1 | grep -E 'FAIL|GATE' | head -20`:

```text
GATE: PASS
```

Выборки для `FAIL sync` и `FAIL cli` обе пусты: в этом прогоне эти группы не упали.

`grep -n '/var/lib\|sys_get_temp_dir\|tempnam\|mkdir' tests/test_sync.php tests/test_cli.php | head -10`:

```text
tests/test_sync.php:84:        mkdir($dir, 0777, true);
tests/test_cli.php:4:$lockBase = tempnam('/tmp/opencode', 'cli-check-');
tests/test_cli.php:33:$reportDbPath = tempnam('/tmp/opencode', 'skipped-report-');
tests/test_cli.php:88:    mkdir($envDir, 0777, true);
tests/test_cli.php:214:$loopBase = tempnam('/tmp/opencode', 'cli-loop-');
```

CAUSE: not reproduced, GATE: PASS
