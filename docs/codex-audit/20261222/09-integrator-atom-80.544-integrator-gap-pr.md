Опубликовал [PR #664](https://github.com/arwoxbx24/kint-b24/pull/664) в `main`. PR открыт.

- CI `test` завершился с `success` на указанном ниже HEAD.
- Diff содержит ровно 2 файла. Деревья обоих экспортов совпали с GitHub, рабочие каталоги чистые. `SyncEngine.php` содержит 1484 строки, `BookingSyncFlow.php` — 351.
- `bin/check.sh --policy` завершился с кодом `0`. `tree-guard` сообщил `TREE: no state (skipped)`.
- Тест с фикстурой завершился с кодом `255`. Ошибка `Store::saveMapping()` совпала с ранее зафиксированным падением и по условиям атома не блокирует приёмку.

[Отчёт с последними 6 строками теста, JSON проверки CI, полным diff, SHA-256, numstat и полным выводом gate](/tmp/opencode/kint-b24-lego/.agent-work/atom-80.544-gap-report.md)

```text
GAP_PR=664 GAP_HEAD=5d10303896649ec674cd030c1a9505d818e2971b GAP_BASE=b1d5f473390d4529179ad1d2f5aaf7b51c06304a
```

PASS
