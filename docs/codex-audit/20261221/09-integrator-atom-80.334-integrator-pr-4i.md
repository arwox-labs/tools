Атом 80.334 опубликован через GitHub API. [PR #645](https://github.com/arwoxbx24/kint-b24/pull/645) открыт и ожидает слияния. CI прошёл на SHA головы PR.

| Проверка | Результат |
|---|---|
| `MAIN`, локальный `HEAD` и база PR | `868b157adc789c4c975f7d9794419bd8ee099b15` |
| Голова `codex/80.4i-payment-reconcile2` | `b2ee730ad462912abe9f541304cd989ad53ab3b1` |
| Git blob до → после | `4492343e9e7403fa94a19940e22135d537aa1ed0` → `fbadc5a5dbed3fbfa2a180a4a67e4a6d3009eb77` |
| SHA-256 локального и опубликованного файла | `31fdebaa55b34311e6ca815610b8b3e39b11621bd23f7696f4cc30c5e7056b21` |
| `gh pr diff 645` | 1 файл `src/SyncEngine.php`, `+71/-5`, SHA-256 `6a57a2f4f9c4e7459a614be9a30697fca34ddf49c2327027d7f24609eb19e06b` |

[Полный diff PR](https://github.com/arwoxbx24/kint-b24/pull/645.diff) совпал с локальным после нормализации подписей в заголовках блоков diff. [Артефакт 80.333](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.333-builder-4i.md) содержит вердикт `PASS` и тот же blob.

`gh pr checks 645 --watch --interval 10` завершился с кодом `0`:

```text
test	pass	27s	https://github.com/arwoxbx24/kint-b24/actions/runs/50850810867/job/156947031646
```

GitHub API `check-runs` вернул `head_sha`, совпадающий с головой PR:

```json
{"conclusion":"success","head_sha":"b2ee730ad462912abe9f541304cd989ad53ab3b1","html_url":"https://github.com/arwoxbx24/kint-b24/actions/runs/50850810867/job/156947031646","id":156947031646,"name":"test","status":"completed"}
```

PASS
