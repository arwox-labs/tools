Проверки выполнены в текущем worktree. **Он находится на ветке `codex/tst`, а не `dev`**, поэтому результаты относятся к `codex/tst` и не подтверждают состояние ветки `dev`. Файлы не менял.

### Проверки

1. `bash bin/check.sh` — код возврата `0`; вывод заканчивается `GATE: PASS`. Гейт сообщает: `test suite size 8996 lines (budget 9000)`.
2. `wc -l tests/*.php | tail -1` → `8996 total`.
3. `php tests/test_sync.php` → `=== Results: 330 passed, 0 failed ===`; `ALL GREEN`.
4. `php tests/test_demo.php` → подсчёт маркеров: `passed=498 failed=0`; `ALL GREEN`.
5. `php tests/test_cli.php` → подсчёт маркеров: `passed=6 failed=0`.

### Последние пять коммитов и UF-поля

`git log --oneline -5`:

```text
f463162 Merge pull request #90 from arwoxbx24/codex/a-inn
0ed8fae opencode-deepseek-v4.1-flash-1017: fix(sync): INN/KPP tolko v kompaniyu, sdelka poluchaet COMPANY_ID (dcfg-inn)
e703e0b Merge pull request #89 from arwoxbx24/codex/b-report
4d5342c opencode-deepseek-v4.1-flash-1017: feat(cli): otchet po propushchennym kontaktam KINT (dcfg-report)
d4b78d6 Merge pull request #88 from arwoxbx24/codex/dev-path-fix
```

В diff последних пяти коммитов **нашёл новую запись UF-полей без проверки существования пользовательских полей**:

- `src/FieldMapper.php:325-326` — формируются `UF_CRM_KINT_INN` и `UF_CRM_KINT_KPP`.
- `src/SyncEngine.php:854` — поиск компании фильтруется по `UF_CRM_KINT_INN`.
- `src/SyncEngine.php:859`, `src/SyncEngine.php:861` — UF-поля передаются в `crm.company.update` / `crm.company.add`.

### Регрессии

- **P1 — риск отказа синхронизации компании:** если UF-поля `UF_CRM_KINT_INN` или `UF_CRM_KINT_KPP` не созданы на портале, новый поиск/запись компании может завершиться ошибкой REST. В проверенном diff нет проверки существования этих UF-полей. Фактический отказ на живом портале не проверялся, поэтому это риск по коду, а не подтверждённое воспроизведение.

**Критерий запуска именно на `dev` не выполнен:** текущий worktree сообщает ветку `codex/tst`.
