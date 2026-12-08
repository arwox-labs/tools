## Что сделано

Выполнены шаги 1–9. Реальный `ytDownloader` запускался только с `--dry-run`; вывод статуса до и после совпал. Созданные артефакты пилота находятся в `/tmp/opencode/pilot`, артефакты real-project dry-run — в runner state dir.

## Проверки

1. `mkdir -p /tmp/opencode/pilot/existing && cd /tmp/opencode/pilot/existing && git init -q . && printf 'x\n' > app.py && printf '# readme\n' > README.md && git add -A && git -c user.email=a@b -c user.name=a commit -qm init` — **rc 0**. stdout: `"10:04PM INF 0 commits scanned.\n10:04PM INF scanned ~11 bytes (11 bytes) in 207ms\n10:04PM INF no leaks found\nutf8-guard: OK 2 files\nATOM-GATE: skip outside\nWARN: lead over budget (write=0 shell=30 codex=8) — delegate next atom\nGATE: pass\nGATE: pass open=7"`

2. `find /tmp/opencode/pilot/existing -printf '%P %s\n' | sort | sha1sum` — **rc 0**. S1 stdout: `"dc9613e6b704863d7ced14ac85f472443e69af2f  -"`

3. `PROJECT_INIT_STATE_ROOT=/tmp/opencode/pilot/state /root/workspaces/tools/bin/project-init-run --dry-run --root /tmp/opencode/pilot/existing` — **rc 0**. stdout: `"PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING artifacts=/tmp/opencode/pilot/state/7da151677016b46673ec4b6112246685e0849328/dryrun-20261208T190437Z\nREUSED from=-\nPASSPORT: PASS"`

4. Проверка `report.md`, `proposal.json`, JSON, `class` и `reused_from` — **rc 0**. stdout: `"artifacts=EXISTING report=present proposal=valid reused_from=null"`; `python3 -m json.tool` завершился успешно.

5. `PROJECT_INIT_STATE_ROOT=/tmp/opencode/pilot/state /root/workspaces/tools/bin/project-init-run --root /tmp/opencode/pilot/existing` — **rc 0**. stdout: `"PROJECT-INIT mode=FULL verdict=NEEDS class=EXISTING artifacts=/tmp/opencode/pilot/state/7da151677016b46673ec4b6112246685e0849328/draft-20261208T190445Z\nREUSED from=dryrun-20261208T190437Z\nPASSPORT: PASS"` — повторное использование первого dry-run подтверждено.

6. `cd /tmp/opencode/pilot/existing && printf 'y\n' >> app.py && PROJECT_INIT_STATE_ROOT=/tmp/opencode/pilot/state /root/workspaces/tools/bin/project-init-run --root /tmp/opencode/pilot/existing` — **rc 0**, но критерий шага не выполнен. stdout: `"PROJECT-INIT mode=FULL verdict=NEEDS class=EXISTING artifacts=/tmp/opencode/pilot/state/7da151677016b46673ec4b6112246685e0849328/draft-20261208T190448Z\nREUSED from=-\nPASSPORT: PASS"`. Ожидалось `REUSED from=none`; отчёт не упоминает изменившийся input.

7. Snapshot после шага 6 и `git status --porcelain` — **rc 0**. stdout: `"7d3ca820e4fe63cafe36317fa5c7c950d252a75a  -\n M app.py"` — S1 и S2 различаются; в fixture изменён только `app.py`.

8. `mkdir -p /tmp/opencode/pilot/empty && PROJECT_INIT_STATE_ROOT=/tmp/opencode/pilot/state /root/workspaces/tools/bin/project-init-run --root /tmp/opencode/pilot/empty` — **rc 0**. stdout: `"PROJECT-INIT mode=FULL verdict=NEEDS class=EMPTY artifacts=/tmp/opencode/pilot/state/d50c80b5a20157a8cc951c34033f36b357e72783/draft-20261208T190457Z\nREUSED from=-\nPASSPORT: PASS"`. Проверка артефактов — **rc 1**: `proposal.json` с `class=EMPTY` есть, каталог проекта остался пустым, но `scaffold-plan.md` отсутствует.

9. Dry-run `/root/workspaces/projects/ytDownloader` — **rc 0**, stdout: `"PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING artifacts=/root/workspaces/tools/state/project-init/0f24e1f4e06fabf812ff5815f30a47f1ec3371f6/dryrun-20261208T190514Z\nREUSED from=-\nPASSPORT: PASS"`. Сравнение `before.txt` и `after.txt` — **rc 0**, stdout: `"real_project_status=identical\nreal_project_artifacts=present"`.

## Что это значит

**Заблокировано:** пилот выявил несоответствия в шагах 6 и 8. Runner не выдал ожидаемое `REUSED from=none` и не создал `scaffold-plan.md` для empty case.

## Итог

Дальнейшие шаги

- Исправить reuse-индикацию и отчёт при изменении input.
- Обеспечить создание `scaffold-plan.md` для empty case.
- Повторить пилот после изменений.

PILOT: FAIL: step6
