# Паспорт независимой проверки архитектурных артефактов 12.12.2026

Атом `verify-architect-artifacts`. Проверка Git выполнена до записи паспорта. Факты о ролях и маршрутизации сверены чтением исходника и инструкции.

| Артефакт или источник | Проверяемое утверждение | Наблюдение | Вердикт |
|---|---|---|---|
| Git, R1 | В `HEAD` есть как минимум 8 файлов аудита и все 3 целевых документа | `git ls-tree -r --name-only HEAD docs/codex-audit/20261212-w7` перечислил 10 файлов. `git show HEAD:<путь>` и `cmp` подтвердили побайтное совпадение всех 3 целевых документов с рабочими файлами. `git log --oneline -1` показал `66221f6 docs(architecture): teamlead-architect verdict, ideation, intake and skills audits (20261212) (#929)`. | PASS |
| `04-designer.md`, R2–R3 | Файл присутствует и фиксирует проверенные версии инструментов | 6 секций `## `, 29751 байт. Свежие префиксы SHA-256 совпали с отчётом: `codex-role` — `0eba35489f72`, `codex-swarm` — `597be396a496`, `delegation-audit` — `9a76ee69e063`. | PASS |
| `05-architect-verdict.md`, R2–R3 | Файл присутствует. Сейчас 13 ролей, `analyst` на Astra, в раннере Sol 6.2, инструкция указывает Sol 6.1 и переход Luna → Astra | 7 секций `## `, 24054 байта. В `role_spec` 13 ролей, `analyst` использует `gpt-6.2-astra high read-only`, `builder` и `tester` — `gpt-6.2-sol medium workspace-write`. В инструкции на строке 45 указаны `gpt-6.1-sol` для исполнения и переход на Astra после 2 неудач на Luna. | PASS |
| `08-ideation-role-escalation.md`, R2–R3 | Файл присутствует. Таблица соответствует раннеру. Ролей `architect` и `teamlead-architect` и автоматического переключения модели нет | 5 секций `## `, 11455 байт. Все 13 строк таблицы совпали со спецификацией. Обе роли отсутствуют. Поиск `escalat` дал 0 строк. Запуск на строке 286 передаёт модель роли через `codex exec -m "$model"`. | PASS |
| Этот паспорт, R4–R5 | Каждая строка таблицы содержит наблюдение, приведён вывод команд R3, последняя строка содержит итог | 5 строк с наблюдениями, 13 ролей в дословной цитате, 3 блока вывода команд R3 и итоговая строка `PASSPORT: PASS: 5 checks, 0 failed`. | PASS |

## Наличие файлов в рабочем дереве

`ls -la docs/codex-audit/20261212-w7/*.md` показал 11 файлов Markdown. В их числе `09-verifier-verify-architect-artifacts.md` размером 0 байт. `git status --short` показал этот файл как `??`, а список `git ls-tree` содержал 10 файлов.

## Вывод команд R3

`sed -n '24,40p' /root/workspaces/tools/bin/codex-role`

```bash
role_spec() {
    case "$1" in
        plan)       echo "gpt-6.2-astra high read-only 2" ;;
        critic)     echo "gpt-6.2-astra high read-only 3" ;;
        designer)   echo "gpt-6.2-astra high read-only 4" ;;
        explorer)   echo "gpt-6-luna low read-only 5" ;;
        analyst)    echo "gpt-6.2-astra high read-only 6" ;;
        builder)    echo "gpt-6.2-sol medium workspace-write 7" ;;
        tester)     echo "gpt-6.2-sol medium workspace-write 8" ;;
        verifier)   echo "gpt-6.2-sol medium read-only 9" ;;
        reviewer)   echo "gpt-6.2-sol high read-only 10" ;;
        integrator) echo "gpt-6.2-sol medium workspace-write 11" ;;
        reporter)   echo "gpt-6-luna low read-only 12" ;;
        guard)      echo "gpt-6.2-sol high read-only 13" ;;
        log-auditor) echo "gpt-6-luna low read-only 14" ;;
        *) return 1 ;;
    esac
```

`grep -c 'escalat' /root/workspaces/tools/bin/codex-role`

```text
0
```

`grep -n 'astra' /root/.config/opencode/AGENTS.md | head -2`

```text
45:4a. Model routing (owner 25.11): `gpt-6.2-astra` only for ARCHITECTURE atoms (design, decomposition, contracts, reviews). Implementation, test, config and docs atoms run `gpt-6.1-sol` with `-c model_reasoning_effort="medium"`; `astra` for implementation burns the weekly quota and is a defect. Escalate to `astra` only after two failures on `luna`, and say so.
```

PASSPORT: PASS: 5 checks, 0 failed
